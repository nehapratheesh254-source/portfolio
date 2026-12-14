const express = require('express');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

// Lightweight .env loader (no external dependency required)
function loadEnvFile() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

app.use(express.json({ limit: '32kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Simple in-memory rate limit per IP (max 10 requests per 10 minutes)
const rateMap = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = rateMap.get(ip) || [];
  const recent = entry.filter((t) => now - t < windowMs);
  if (recent.length >= 10) {
    rateMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateMap.set(ip, recent);
  return false;
}

function saveMessageToDisk(record) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      existing = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function sendEmailNotification(record) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || SMTP_USER === 'your-email@gmail.com') {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: CONTACT_TO_EMAIL || SMTP_USER,
    replyTo: record.email,
    subject: `[Portfolio] ${record.subject}`,
    text: [
      `Name: ${record.fullName}`,
      `Email: ${record.email}`,
      `Subject: ${record.subject}`,
      `Received: ${record.receivedAt}`,
      '',
      'Message:',
      record.message
    ].join('\n')
  });

  return true;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'neha-pratheesh-portfolio' });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes before trying again.'
    });
  }

  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 100) {
    return res.status(400).json({ error: 'Full name must be between 2 and 100 characters.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 150) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (subject.length < 3 || subject.length > 150) {
    return res.status(400).json({ error: 'Subject must be between 3 and 150 characters.' });
  }

  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ error: 'Message must be between 10 and 2000 characters.' });
  }

  const record = {
    id: `msg_${Date.now()}`,
    fullName,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString()
  };

  try {
    saveMessageToDisk(record);
  } catch (err) {
    console.error('Failed to persist contact message:', err);
    return res.status(500).json({ error: 'Could not save your message. Please try again later.' });
  }

  let emailed = false;
  try {
    emailed = await sendEmailNotification(record);
  } catch (err) {
    console.warn('Email forwarding failed (message was still saved to disk):', err.message);
  }

  return res.status(201).json({
    ok: true,
    emailed,
    message: emailed
      ? 'Thank you! Your message has been sent and delivered.'
      : 'Thank you! Your message has been received and saved.'
  });
});

// Fallback to index.html for unknown routes
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});

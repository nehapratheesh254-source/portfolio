# Neha Pratheesh — Personal Developer Portfolio

A modern, responsive, dark-themed personal portfolio website built with pure black, navy, electric blue, and subtle cyan accents, glassmorphism cards, interactive animations, a downloadable resume, and a working Node.js/Express contact form backend.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open your browser to `http://localhost:3000`.

## Customizing Your Content

All portfolio content is centralized in `public/js/portfolio-config.js`:
- **Profile Photo**: Place your photo in `public/assets/` (e.g. `profile.jpg`) and set `profileImage: './assets/profile.jpg'`.
- **Social Links**: Update `socials.email`, `socials.github`, and `socials.linkedin`.
- **Skills**: Add or remove items in `skillCategories` to match what you have learned.
- **Projects**: Replace the placeholder entries in `projects` with your real project titles, screenshots, descriptions, tech stacks, GitHub links, and live demos.
- **Education & Certifications**: Fill in your academic year, CGPA, expected graduation year, and verified certifications/achievements.
- **Resume**: Replace `public/assets/Neha_Pratheesh_Resume.pdf` with your latest PDF resume.

## Contact Form Email Forwarding (Optional)

By default, contact form submissions are validated and saved to `data/messages.json`. To also forward submissions to your email:
1. Copy `.env.example` to `.env`.
2. Fill in your SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`).
3. Restart the server (`npm start`).

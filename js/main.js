/* =========================================================
   Neha Pratheesh — Portfolio Interactivity & Rendering
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  initAmbientCanvas();
  initNavbar();
  initTypingEffect(data.profile.typingTopics);
  initSocialLinks(data.profile);
  renderSkills(data.skills);
  renderProjects(data.featuredProject, data.projects);
  renderEducation(data.education);
  renderCertifications(data.certifications);
  initContactForm(data.profile.email);
  initScrollReveal();
  initBackToTop();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ---------------------------------------------------------
   1. Ambient Coding-Themed Particle Canvas
   --------------------------------------------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particleCount = Math.min(55, Math.floor((width * height) / 26000));
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.8 + 0.8,
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 135) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  draw();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* ---------------------------------------------------------
   2. Sticky Navbar, Active Link & Mobile Drawer
   --------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const sections = document.querySelectorAll('main section[id]');

  function closeDrawer() {
    if (!toggleBtn || !drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!isOpen));
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }

    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  });
}

/* ---------------------------------------------------------
   3. Hero Typing Animation
   --------------------------------------------------------- */
function initTypingEffect(topics) {
  const target = document.getElementById('typing-text');
  if (!target || !topics || !topics.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = topics[0];
    return;
  }

  let topicIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = topics[topicIdx];
    if (!deleting) {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 65);
    } else {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        topicIdx = (topicIdx + 1) % topics.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 35);
    }
  }

  tick();
}

/* ---------------------------------------------------------
   4. Social Links Hydration
   --------------------------------------------------------- */
function initSocialLinks(profile) {
  const applyLink = (elId, url, placeholderLabel) => {
    const el = document.getElementById(elId);
    if (!el) return;
    if (url && url.trim() !== '') {
      el.href = url;
      if (placeholderLabel) el.textContent = url.replace(/^https?:\/\//, '');
    } else {
      el.href = '#contact';
      el.removeAttribute('target');
      el.addEventListener('click', (e) => {
        if (!url) {
          e.preventDefault();
          const contactSection = document.getElementById('contact');
          if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  };

  applyLink('hero-github-link', profile.githubUrl);
  applyLink('footer-github-link', profile.githubUrl);
  applyLink('contact-github-link', profile.githubUrl, 'Add GitHub URL in js/data.js');

  applyLink('hero-linkedin-link', profile.linkedinUrl);
  applyLink('footer-linkedin-link', profile.linkedinUrl);
  applyLink('contact-linkedin-link', profile.linkedinUrl, 'Add LinkedIn URL in js/data.js');
}

/* ---------------------------------------------------------
   5. Skills Rendering & Category Filtering
   --------------------------------------------------------- */
const SKILL_ICONS = {
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
};

function renderSkills(skills) {
  const filterBar = document.getElementById('skills-filter-bar');
  const grid = document.getElementById('skills-grid');
  if (!filterBar || !grid) return;

  const categories = [{ id: 'all', category: 'All' }, ...skills];
  let activeFilter = 'all';

  function drawFilterButtons() {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-btn ${cat.id === activeFilter ? 'active' : ''}"
        role="tab"
        aria-selected="${cat.id === activeFilter}"
        data-filter="${cat.id}"
      >
        ${escapeHtml(cat.category)}
      </button>`
      )
      .join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        drawFilterButtons();
        drawGrid();
      });
    });
  }

  function drawGrid() {
    const visible =
      activeFilter === 'all' ? skills : skills.filter((s) => s.id === activeFilter);

    grid.innerHTML = visible
      .map(
        (group) => `
      <article class="skill-category-card glass-card reveal in-view">
        <div class="skill-category-card__header">
          <div class="skill-category-icon" aria-hidden="true">
            ${SKILL_ICONS[group.icon] || SKILL_ICONS.code}
          </div>
          <h3 class="skill-category-title">${escapeHtml(group.category)}</h3>
        </div>
        <ul class="skill-items">
          ${group.items
            .map(
              (item) => `
            <li class="skill-pill">
              <span class="skill-pill__dot" aria-hidden="true"></span>
              <span>${escapeHtml(item)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </article>`
      )
      .join('');
  }

  drawFilterButtons();
  drawGrid();
}

/* ---------------------------------------------------------
   6. Projects Rendering
   --------------------------------------------------------- */
function renderProjectButtons(githubUrl, liveUrl) {
  const ghBtn = githubUrl
    ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--sm">GitHub Repository</a>`
    : `<span class="btn btn--glass btn--sm btn--disabled" aria-disabled="true" title="Add GitHub URL in js/data.js">GitHub Repo (Add URL)</span>`;

  const demoBtn = liveUrl
    ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Live Demo</a>`
    : `<span class="btn btn--primary btn--sm btn--disabled" aria-disabled="true" title="Add Live Demo URL in js/data.js">Live Demo (Add URL)</span>`;

  return `${ghBtn}${demoBtn}`;
}

function renderProjects(featured, projects) {
  const featuredContainer = document.getElementById('featured-project-container');
  const grid = document.getElementById('projects-grid');

  if (featuredContainer && featured) {
    featuredContainer.innerHTML = `
      <article class="featured-project glass-card">
        <div class="featured-project__media">
          <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)} preview" loading="lazy" />
        </div>
        <div class="featured-project__body">
          <span class="project-badge">${escapeHtml(featured.badge)}</span>
          <h3 class="project-title">${escapeHtml(featured.title)}</h3>
          <p class="project-desc">${escapeHtml(featured.description)}</p>
          <ul class="tech-tags" aria-label="Technologies used">
            ${featured.technologies.map((t) => `<li class="tech-tag">${escapeHtml(t)}</li>`).join('')}
          </ul>
          <div class="project-links">
            ${renderProjectButtons(featured.githubUrl, featured.liveUrl)}
          </div>
        </div>
      </article>
    `;
  }

  if (grid && projects) {
    grid.innerHTML = projects
      .map(
        (proj) => `
      <article class="project-card glass-card reveal in-view">
        <div class="project-card__media">
          <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} preview" loading="lazy" />
        </div>
        <div class="project-card__body">
          <span class="project-badge">${escapeHtml(proj.badge)}</span>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
          <ul class="tech-tags" aria-label="Technologies used">
            ${proj.technologies.map((t) => `<li class="tech-tag">${escapeHtml(t)}</li>`).join('')}
          </ul>
          <div class="project-links">
            ${renderProjectButtons(proj.githubUrl, proj.liveUrl)}
          </div>
        </div>
      </article>`
      )
      .join('');
  }
}

/* ---------------------------------------------------------
   7. Education Timeline Rendering
   --------------------------------------------------------- */
function renderEducation(educationList) {
  const timeline = document.getElementById('education-timeline');
  if (!timeline || !educationList) return;

  timeline.innerHTML = educationList
    .map(
      (edu) => `
    <article class="timeline-item glass-card reveal in-view">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-meta">
        <span class="timeline-pill">${escapeHtml(edu.status)}</span>
      </div>
      <h3 class="timeline-title">${escapeHtml(edu.degree)}</h3>
      <p class="timeline-org">${escapeHtml(edu.institution)}</p>
      <p class="about__text">${escapeHtml(edu.highlights)}</p>
      <div class="timeline-placeholders">
        <div class="edu-stat">
          <span class="edu-stat__label">Academic Year</span>
          <span class="edu-stat__value">${escapeHtml(edu.academicYear)}</span>
        </div>
        <div class="edu-stat">
          <span class="edu-stat__label">CGPA</span>
          <span class="edu-stat__value">${escapeHtml(edu.cgpa)}</span>
        </div>
        <div class="edu-stat">
          <span class="edu-stat__label">Expected Graduation</span>
          <span class="edu-stat__value">${escapeHtml(edu.expectedGraduation)}</span>
        </div>
      </div>
    </article>`
    )
    .join('');
}

/* ---------------------------------------------------------
   8. Certifications & Achievements Rendering
   --------------------------------------------------------- */
function renderCertifications(certs) {
  const filterBar = document.getElementById('cert-filter-bar');
  const grid = document.getElementById('certs-grid');
  if (!filterBar || !grid || !certs) return;

  const categories = ['All', ...new Set(certs.map((c) => c.category))];
  let active = 'All';

  function drawFilters() {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-btn ${cat === active ? 'active' : ''}"
        role="tab"
        aria-selected="${cat === active}"
        data-cat="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat)}
      </button>`
      )
      .join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat;
        drawFilters();
        drawCards();
      });
    });
  }

  function drawCards() {
    const visible = active === 'All' ? certs : certs.filter((c) => c.category === active);
    grid.innerHTML = visible
      .map(
        (cert) => `
      <article class="cert-card glass-card reveal in-view">
        <div class="cert-card__top">
          <span class="cert-type">${escapeHtml(cert.type)}</span>
          <span class="cert-date">${escapeHtml(cert.date)}</span>
        </div>
        <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
        <p class="cert-desc">${escapeHtml(cert.description)}</p>
      </article>`
      )
      .join('');
  }

  drawFilters();
  drawCards();
}

/* ---------------------------------------------------------
   9. Contact Form Validation & Submission (FormSubmit.co)
   --------------------------------------------------------- */
function initContactForm(recipientEmail) {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-address');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submit-btn');
  const statusEl = document.getElementById('form-status');

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message'),
  };

  function setError(input, errorEl, msg) {
    if (msg) {
      input.classList.add('invalid');
      errorEl.textContent = msg;
      return false;
    }
    input.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  }

  function validate() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const v1 = setError(
      nameInput,
      errors.name,
      nameInput.value.trim().length < 2 ? 'Please enter your full name (at least 2 characters).' : ''
    );
    const v2 = setError(
      emailInput,
      errors.email,
      !emailRegex.test(emailInput.value.trim()) ? 'Please enter a valid email address.' : ''
    );
    const v3 = setError(
      subjectInput,
      errors.subject,
      subjectInput.value.trim().length < 3 ? 'Please enter a subject (at least 3 characters).' : ''
    );
    const v4 = setError(
      messageInput,
      errors.message,
      messageInput.value.trim().length < 10 ? 'Please write a message (at least 10 characters).' : ''
    );
    return v1 && v2 && v3 && v4;
  }

  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) validate();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    if (!validate()) return;

    const btnText = submitBtn.querySelector('.btn-text');
    const originalText = btnText ? btnText.textContent : 'Send Message';
    submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Sending...';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          subject: subjectInput.value.trim(),
          message: messageInput.value.trim(),
        }),
      });

      const result = await response.json();
      if (response.ok && (result.success === 'true' || result.success === true)) {
        statusEl.className = 'form-status success';
        statusEl.textContent =
          'Thank you! Your message has been sent successfully to Neha Pratheesh.';
        form.reset();
      } else {
        throw new Error(result.message || 'Unable to send message right now.');
      }
    } catch (_err) {
      statusEl.className = 'form-status error';
      statusEl.innerHTML = `Could not reach the email service right now. You can send your message directly via <a href="mailto:${escapeHtml(
        recipientEmail
      )}?subject=${encodeURIComponent(subjectInput.value.trim())}&body=${encodeURIComponent(
        messageInput.value.trim()
      )}" style="text-decoration:underline;color:#93c5fd;">your email client</a>.`;
    } finally {
      submitBtn.disabled = false;
      if (btnText) btnText.textContent = originalText;
    }
  });
}

/* ---------------------------------------------------------
   10. Scroll Reveal & Back to Top
   --------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 420);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

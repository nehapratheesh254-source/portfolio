import { PORTFOLIO_CONFIG } from './portfolio-config.js';

/* ============================================================================
   SVG Icon Helpers
   ============================================================================ */
const ICONS = {
  github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  email: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
  external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
  code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  layout: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
  server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
  database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
  wrench: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
  cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
  sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================================
   1. Profile Image & Socials
   ============================================================================ */
function renderProfileAndSocials() {
  const { profile, socials } = PORTFOLIO_CONFIG;
  const profileFrame = document.getElementById('profile-frame');
  if (profileFrame && profile.profileImage) {
    profileFrame.innerHTML = `<img src="${escapeHtml(profile.profileImage)}" alt="${escapeHtml(profile.name)} profile photo" loading="eager" />`;
  }

  const resumeBtn = document.getElementById('download-resume-btn');
  if (resumeBtn && profile.resumeUrl) {
    resumeBtn.href = profile.resumeUrl;
  }

  const socialItems = [
    {
      label: 'GitHub',
      href: socials.github || '#contact',
      icon: ICONS.github,
      isExternal: Boolean(socials.github),
      title: socials.github ? 'Visit GitHub Profile' : 'Add your GitHub URL in portfolio-config.js'
    },
    {
      label: 'LinkedIn',
      href: socials.linkedin || '#contact',
      icon: ICONS.linkedin,
      isExternal: Boolean(socials.linkedin),
      title: socials.linkedin ? 'Visit LinkedIn Profile' : 'Add your LinkedIn URL in portfolio-config.js'
    },
    {
      label: 'Email',
      href: socials.email ? `mailto:${socials.email}` : '#contact',
      icon: ICONS.email,
      isExternal: false,
      title: socials.email ? `Email ${socials.email}` : 'Contact via form'
    }
  ];

  const socialMarkup = socialItems
    .map(
      (item) => `
      <a
        href="${escapeHtml(item.href)}"
        class="social-icon-btn"
        aria-label="${escapeHtml(item.label)}"
        title="${escapeHtml(item.title)}"
        ${item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
      >
        ${item.icon}
      </a>`
    )
    .join('');

  const heroSocials = document.getElementById('hero-socials');
  const footerSocials = document.getElementById('footer-socials');
  if (heroSocials) heroSocials.innerHTML = socialMarkup;
  if (footerSocials) footerSocials.innerHTML = socialMarkup;

  // Contact Info Methods
  const contactMethods = document.getElementById('contact-methods');
  if (contactMethods) {
    const methods = [
      {
        label: 'Name',
        value: profile.name,
        href: null,
        icon: ICONS.user
      },
      {
        label: 'Email',
        value: socials.email || 'Add your email in portfolio-config.js',
        href: socials.email && socials.email !== 'your-email@example.com' ? `mailto:${socials.email}` : null,
        icon: ICONS.email
      },
      {
        label: 'LinkedIn',
        value: socials.linkedin || 'Add your LinkedIn profile URL',
        href: socials.linkedin || null,
        icon: ICONS.linkedin
      },
      {
        label: 'GitHub',
        value: socials.github || 'Add your GitHub profile URL',
        href: socials.github || null,
        icon: ICONS.github
      }
    ];

    contactMethods.innerHTML = methods
      .map((m) => {
        const inner = `
          <span class="contact-method-icon">${m.icon}</span>
          <div>
            <span class="contact-method-label">${escapeHtml(m.label)}</span>
            <span class="contact-method-value">${escapeHtml(m.value)}</span>
          </div>`;
        if (m.href) {
          const isHttp = m.href.startsWith('http');
          return `<a href="${escapeHtml(m.href)}" class="contact-method-item" ${
            isHttp ? 'target="_blank" rel="noopener noreferrer"' : ''
          }>${inner}</a>`;
        }
        return `<div class="contact-method-item">${inner}</div>`;
      })
      .join('');
  }
}

/* ============================================================================
   2. Typing Effect in Hero
   ============================================================================ */
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  const phrases = PORTFOLIO_CONFIG.profile.typingPhrases;
  if (!el || !phrases.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIdx === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* ============================================================================
   3. Abstract Coding-Themed Canvas Background
   ============================================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let animId = null;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(55, Math.max(22, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animId) {
      cancelAnimationFrame(animId);
      animId = null;
    } else if (!document.hidden && !animId) {
      draw();
    }
  });
}

/* ============================================================================
   4. Skills Section + Category Filtering
   ============================================================================ */
function renderSkills() {
  const filterBar = document.getElementById('skills-filter-bar');
  const grid = document.getElementById('skills-grid');
  if (!filterBar || !grid) return;

  const categories = PORTFOLIO_CONFIG.skillCategories;
  const filters = [{ id: 'all', title: 'All Skills' }, ...categories.map((c) => ({ id: c.id, title: c.title }))];

  let activeFilter = 'all';

  function renderFilterButtons() {
    filterBar.innerHTML = filters
      .map(
        (f) => `
      <button
        type="button"
        class="filter-btn ${f.id === activeFilter ? 'active' : ''}"
        data-filter="${escapeHtml(f.id)}"
        role="tab"
        aria-selected="${f.id === activeFilter}"
      >
        ${escapeHtml(f.title)}
      </button>`
      )
      .join('');
  }

  function renderCards() {
    const visible = activeFilter === 'all' ? categories : categories.filter((c) => c.id === activeFilter);

    grid.innerHTML = visible
      .map(
        (cat) => `
      <article class="skill-category-card glass-card">
        <div class="skill-cat-header">
          <div class="skill-cat-icon">${ICONS[cat.icon] || ICONS.code}</div>
          <h3 class="skill-cat-title">${escapeHtml(cat.title)}</h3>
        </div>
        <div class="skill-items-list">
          ${cat.items
            .map(
              (skill) => `
            <span class="skill-chip">
              ${ICONS.code}
              <span>${escapeHtml(skill)}</span>
            </span>`
            )
            .join('')}
        </div>
      </article>`
      )
      .join('');
  }

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilterButtons();
    renderCards();
  });

  renderFilterButtons();
  renderCards();
}

/* ============================================================================
   5. Projects Section (Featured + Grid)
   ============================================================================ */
function buildProjectButtons(project) {
  const ghBtn = project.githubUrl
    ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
         ${ICONS.github} <span>GitHub Repo</span>
       </a>`
    : `<button type="button" class="btn btn-ghost is-disabled" disabled title="Add your GitHub repository link in portfolio-config.js">
         ${ICONS.github} <span>GitHub (Coming Soon)</span>
       </button>`;

  const liveBtn = project.liveUrl
    ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
         ${ICONS.external} <span>Live Demo</span>
       </a>`
    : `<button type="button" class="btn btn-ghost is-disabled" disabled title="Add your live demo URL in portfolio-config.js">
         ${ICONS.external} <span>Live Demo (Soon)</span>
       </button>`;

  return `${ghBtn}${liveBtn}`;
}

function renderProjects() {
  const featuredContainer = document.getElementById('featured-project-container');
  const grid = document.getElementById('projects-grid');
  if (!featuredContainer || !grid) return;

  const projects = PORTFOLIO_CONFIG.projects;
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => p !== featured);

  if (featured) {
    featuredContainer.innerHTML = `
      <article class="featured-project-card glass-card">
        <div class="project-preview">
          <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)} preview" loading="lazy" />
        </div>
        <div class="project-info">
          <span class="project-badge">${ICONS.sparkle} ${escapeHtml(featured.badge)}</span>
          <h3 class="project-title">${escapeHtml(featured.title)}</h3>
          <p class="project-desc">${escapeHtml(featured.description)}</p>
          <div class="project-tech-list">
            ${featured.technologies.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="project-actions">
            ${buildProjectButtons(featured)}
          </div>
        </div>
      </article>
    `;
  }

  grid.innerHTML = others
    .map(
      (p) => `
    <article class="project-card glass-card reveal">
      <div class="project-preview">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} preview" loading="lazy" />
      </div>
      <div class="project-info">
        <span class="project-badge">${escapeHtml(p.badge)}</span>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.description)}</p>
        <div class="project-tech-list">
          ${p.technologies.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-actions">
          ${buildProjectButtons(p)}
        </div>
      </div>
    </article>`
    )
    .join('');
}

/* ============================================================================
   6. Education Timeline
   ============================================================================ */
function renderEducation() {
  const timeline = document.getElementById('education-timeline');
  if (!timeline) return;

  timeline.innerHTML = PORTFOLIO_CONFIG.education
    .map(
      (edu) => `
    <article class="timeline-item reveal">
      <div class="timeline-marker" aria-hidden="true"></div>
      <div class="timeline-card glass-card">
        <div class="timeline-top">
          <span class="timeline-period">${escapeHtml(edu.period)}</span>
          <span class="timeline-status">${escapeHtml(edu.status)}</span>
        </div>
        <h3 class="timeline-degree">${escapeHtml(edu.degree)}</h3>
        <p class="timeline-institution">${escapeHtml(edu.institution)}</p>
        <div class="timeline-meta-grid">
          ${edu.details
            .map(
              (d) => `
            <div class="timeline-meta-box">
              <span>${escapeHtml(d.label)}</span>
              <strong>${escapeHtml(d.value)}</strong>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </article>`
    )
    .join('');
}

/* ============================================================================
   7. Certifications & Achievements
   ============================================================================ */
function renderCertifications() {
  const filterBar = document.getElementById('cert-filter-bar');
  const grid = document.getElementById('certifications-grid');
  if (!filterBar || !grid) return;

  const items = PORTFOLIO_CONFIG.certifications;
  const categories = ['All', ...new Set(items.map((c) => c.category))];
  let active = 'All';

  function renderFilters() {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-btn ${cat === active ? 'active' : ''}"
        data-cat="${escapeHtml(cat)}"
        role="tab"
        aria-selected="${cat === active}"
      >
        ${escapeHtml(cat)}
      </button>`
      )
      .join('');
  }

  function renderCards() {
    const visible = active === 'All' ? items : items.filter((c) => c.category === active);
    grid.innerHTML = visible
      .map(
        (c) => `
      <article class="cert-card glass-card">
        <div class="cert-top">
          <span class="cert-type-badge">${escapeHtml(c.category)}</span>
          <span class="cert-date">${escapeHtml(c.date)}</span>
        </div>
        <h3 class="cert-title">${escapeHtml(c.title)}</h3>
        <p class="cert-issuer">${escapeHtml(c.issuer)}</p>
        <p class="cert-desc">${escapeHtml(c.description)}</p>
      </article>`
      )
      .join('');
  }

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    active = btn.dataset.cat;
    renderFilters();
    renderCards();
  });

  renderFilters();
  renderCards();
}

/* ============================================================================
   8. Navigation, Scroll Spy, Reveal & Back-to-Top
   ============================================================================ */
function initNavigationAndScroll() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const backToTop = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
      }
    });
  }

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('visible', y > 420);

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    });

    navItems.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }
}

/* ============================================================================
   9. Working Contact Form (Client Validation + Backend API)
   ============================================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusEl = document.getElementById('form-status');
  if (!form || !submitBtn || !statusEl) return;

  const fields = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
  };

  function setFieldError(key, msg) {
    const input = fields[key];
    const errEl = document.getElementById(`error-${key}`);
    if (input) input.classList.toggle('invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg || '';
  }

  function validate() {
    let valid = true;
    const nameVal = fields.fullName.value.trim();
    const emailVal = fields.email.value.trim();
    const subjectVal = fields.subject.value.trim();
    const messageVal = fields.message.value.trim();

    if (nameVal.length < 2) {
      setFieldError('fullName', 'Please enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError('fullName', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      setFieldError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('email', '');
    }

    if (subjectVal.length < 3) {
      setFieldError('subject', 'Please provide a brief subject (at least 3 characters).');
      valid = false;
    } else {
      setFieldError('subject', '');
    }

    if (messageVal.length < 10) {
      setFieldError('message', 'Please write a message of at least 10 characters.');
      valid = false;
    } else {
      setFieldError('message', '');
    }

    return valid;
  }

  Object.keys(fields).forEach((key) => {
    fields[key]?.addEventListener('input', () => {
      if (fields[key].classList.contains('invalid')) validate();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    if (!validate()) return;

    const labelEl = submitBtn.querySelector('.btn-label');
    const originalText = labelEl ? labelEl.textContent : 'Send Message';
    submitBtn.disabled = true;
    if (labelEl) labelEl.textContent = 'Sending...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fields.fullName.value.trim(),
          email: fields.email.value.trim(),
          subject: fields.subject.value.trim(),
          message: fields.message.value.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to send message right now.');
      }

      statusEl.className = 'form-status visible success';
      statusEl.textContent =
        data.message || 'Thank you for reaching out! Your message has been received.';
      form.reset();
    } catch (err) {
      statusEl.className = 'form-status visible error';
      statusEl.textContent =
        err.message || 'Something went wrong. Please make sure the server is running and try again.';
    } finally {
      submitBtn.disabled = false;
      if (labelEl) labelEl.textContent = originalText;
    }
  });
}

/* ============================================================================
   Bootstrap
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProfileAndSocials();
  initTypingEffect();
  initHeroCanvas();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  initNavigationAndScroll();
  initContactForm();
});

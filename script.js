/* ============================================================
   script.js – Portfolio interactivity
   ============================================================ */

/* ── Navbar: add 'scrolled' class & active link highlighting ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled style
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link (skip hero — no matching nav item)
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 96;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    if (current === 'hero') {
      current = '';
    }

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (current && link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile nav toggle ── */
(function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    });
  });
})();

/* ── Typed-role animation ── */
(function initTypedRole() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Software Developer',
    'Full-Stack Developer',
    'Open Source Enthusiast',
    'Problem Solver',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const TYPING_SPEED = 80;
  const DELETING_SPEED = 45;
  const PAUSE_AFTER_WORD = 1800;
  const PAUSE_BEFORE_TYPE = 300;

  function type() {
    const current = roles[roleIndex];

    if (deleting) {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
    }

    let delay = deleting ? DELETING_SPEED : TYPING_SPEED;

    if (!deleting && charIndex === current.length) {
      delay = PAUSE_AFTER_WORD;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = PAUSE_BEFORE_TYPE;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 600);
})();

/* ── Skill bars: animate when in view ── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const level = entry.target.dataset.level || 0;
          entry.target.style.width = `${level}%`;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach((fill) => observer.observe(fill));
})();

/* ── Scroll-reveal for sections ── */
(function initScrollReveal() {
  const revealTargets = document.querySelectorAll(
    '.about-grid, .skills-grid, .projects-grid, .contact-grid, .skill-category, .project-card, .fun-card'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

/* ── Contact form (client-side only demo) ── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const notice = document.getElementById('formNotice');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showNotice('Please fill in all fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showNotice('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate send
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      showNotice('Thanks! Your message has been sent. I\'ll get back to you soon.', 'success');
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }, 1500);
  });

  function showNotice(msg, type) {
    notice.textContent = msg;
    notice.className = `form-notice ${type}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
})();

/* ── Footer year ── */
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

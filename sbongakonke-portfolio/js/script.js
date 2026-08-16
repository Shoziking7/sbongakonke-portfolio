(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DATA — edit these to update Skills / Projects / Certifications
     --------------------------------------------------------- */
  const SKILLS = [
    { title: 'IT Support', tags: ['Hardware troubleshooting','Software troubleshooting','Windows','OS installation','Computer configuration','Printer setup','End-user support','Technical troubleshooting'] },
    { title: 'Networking', tags: ['Networking fundamentals','TCP/IP','Network troubleshooting','LAN concepts','Network configuration','Basic network security'] },
    { title: 'Linux', tags: ['Linux fundamentals','Command line','File system navigation','Basic Linux administration'] },
    { title: 'Cybersecurity', tags: ['Cybersecurity fundamentals','Authentication','Authorisation','Security principles','Basic security awareness'] },
    { title: 'Software Development', tags: ['Python','Flask','Java','HTML','CSS','JavaScript','Git','GitHub'] },
    { title: 'Tools', tags: ['Visual Studio Code','Android Studio','GitHub','Flask','Microsoft Windows','Linux'] }
  ];

  const PROJECTS = [
    {
      title: 'CV4Life',
      type: 'Android Mobile App',
      short: 'A mobile application project designed to help users with CV-related functionality.',
      tech: ['Java', 'Android Studio'],
      github: 'https://github.com/shoziking7',
      demo: null,
      overview: 'CV4Life is an Android mobile application built to help users with CV-related functionality on the go.',
      problem: 'Job seekers often need a quick, mobile-friendly way to manage CV-related tasks without being tied to a desktop.',
      solution: 'A native Android application, built in Java with Android Studio, focused on practical CV-related functionality for mobile users.',
      features: ['Native Android app built with Java', 'Developed in Android Studio', 'Mobile-first CV-related functionality'],
      icon: 'mobile'
    },
    {
      title: 'Student Attendance System',
      type: 'Web Application',
      short: 'A web-based student attendance system designed to manage and track student attendance.',
      tech: ['Python', 'Flask', 'HTML', 'CSS'],
      github: 'https://github.com/shoziking7',
      demo: null,
      overview: 'A web-based system for managing and tracking student attendance, built with Python and Flask.',
      problem: 'Tracking attendance manually is time-consuming and error-prone for classes and institutions.',
      solution: 'A Flask-powered web application with an HTML/CSS front end for managing and tracking student attendance records.',
      features: ['Backend built with Python Flask', 'Front end built with HTML and CSS', 'Designed to manage and track student attendance'],
      icon: 'attendance'
    },
    {
      title: 'Book Shop',
      type: 'Web Application',
      short: 'A web-based book shop application developed using Python Flask.',
      tech: ['Python', 'Flask', 'HTML', 'CSS'],
      github: 'https://github.com/shoziking7',
      demo: null,
      overview: 'A web-based book shop application developed using Python Flask, with an HTML/CSS front end.',
      problem: 'Small book sellers need a simple web presence to list and manage their catalogue.',
      solution: 'A Flask web application providing book shop functionality, styled with HTML and CSS.',
      features: ['Built with Python Flask', 'HTML/CSS front end', 'Book shop web application functionality'],
      icon: 'shop'
    }
  ];

  const CERTS = [
    {
      org: 'Cisco Networking Academy',
      title: 'NDG Linux Unhatched',
      date: 'Completed 15 October 2024',
      verifyUrl: null
    },
    {
      org: 'Cisco Networking Academy',
      title: 'Introduction to Cybersecurity',
      date: 'Completed 18 May 2025',
      verifyUrl: null
    }
  ];

  const ICONS = {
    mobile: '<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><rect x="18" y="8" width="20" height="40" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M25 42h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    attendance: '<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><rect x="10" y="12" width="36" height="32" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M10 22h36" stroke="currentColor" stroke-width="1.6"/><path d="M18 30l4 4 8-8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shop: '<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><path d="M12 20h32l-3 24H15L12 20z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 20a8 8 0 0116 0" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  /* ---------------------------------------------------------
     Nav: scroll state, active link, mobile menu
     --------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const mobileNav = document.getElementById('mobileNav');

  const onScrollNav = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  burger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', isOpen);
  });

  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => sectionObserver.observe(s));

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.reveal, .reveal-up');
  if (prefersReducedMotion) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));

    // Hero reveals immediately on load (above the fold)
    window.requestAnimationFrame(() => {
      document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('is-visible'));
    });
  }

  /* ---------------------------------------------------------
     Network canvas (hero signature animation)
     --------------------------------------------------------- */
  const canvas = document.getElementById('networkCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, nodes, mouse = { x: null, y: null };
    const NODE_COUNT_BASE = 60;

    function resize() {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
      const count = Math.min(NODE_COUNT_BASE, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        r: (Math.random() * 1.4 + 0.8) * devicePixelRatio
      }));
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 130 * devicePixelRatio;

      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.strokeStyle = `rgba(94,150,255,${(1 - dist / linkDist) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        if (mouse.x !== null) {
          const dx = nodes[i].x - mouse.x, dy = nodes[i].y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist * 1.4) {
            ctx.strokeStyle = `rgba(34,211,238,${(1 - dist / (linkDist * 1.4)) * 0.4})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(180,205,255,0.55)';
        ctx.fill();
      });

      requestAnimationFrame(step);
    }

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * devicePixelRatio;
      mouse.y = (e.clientY - rect.top) * devicePixelRatio;
    });
    canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     Custom cursor (fine pointer / desktop only)
     --------------------------------------------------------- */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.body.classList.add('has-fine-pointer');
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .project-card, .domain-card, .skill-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
    });
  }

  /* ---------------------------------------------------------
     Magnetic buttons
     --------------------------------------------------------- */
  if (!prefersReducedMotion && window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------
     Render: Skills
     --------------------------------------------------------- */
  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map(cat => `
      <div class="skill-card reveal-up">
        <h3>${cat.title}</h3>
        <span class="skill-count">${cat.tags.length} areas</span>
        <div class="skill-tags">
          ${cat.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('');

    if (!prefersReducedMotion) {
      const skillsObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); skillsObs.unobserve(entry.target); } });
      }, { threshold: 0.1 });
      skillsGrid.querySelectorAll('.reveal-up').forEach(el => skillsObs.observe(el));
    } else {
      skillsGrid.querySelectorAll('.reveal-up').forEach(el => el.classList.add('is-visible'));
    }
  }

  /* ---------------------------------------------------------
     Render: Projects + modal
     --------------------------------------------------------- */
  const track = document.getElementById('projectsTrack');
  if (track) {
    track.innerHTML = PROJECTS.map((p, i) => `
      <article class="project-card reveal-up" data-project="${i}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View details for ${p.title}">
        <div class="project-media">
          <span class="project-type">${p.type}</span>
          <div style="color:var(--accent-2)">${ICONS[p.icon]}</div>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <div class="project-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="project-actions">
            <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost" onclick="event.stopPropagation()"><span>GitHub</span></a>
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-secondary" onclick="event.stopPropagation()"><span>Live Demo</span></a>` : `<span class="project-link-plain">Live demo N/A</span>`}
          </div>
        </div>
      </article>
    `).join('');

    // drag-to-scroll
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', (e) => {
      isDown = true; track.classList.add('dragging');
      startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft;
    });
    ['mouseleave', 'mouseup'].forEach(evt => track.addEventListener(evt, () => { isDown = false; track.classList.remove('dragging'); }));
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });

    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalClose');

    function openModal(p) {
      modalContent.innerHTML = `
        <h3 id="modalTitle">${p.title}</h3>
        <span class="modal-type">${p.type}</span>

        <h4>Overview</h4>
        <p>${p.overview}</p>

        <h4>Problem</h4>
        <p>${p.problem}</p>

        <h4>Solution</h4>
        <p>${p.solution}</p>

        <h4>Features</h4>
        <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>

        <h4>Technologies</h4>
        <div class="modal-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>

        <h4>Screenshots</h4>
        <div class="modal-shot">Add a screenshot: assets/images/${p.title.toLowerCase().replace(/\s+/g,'-')}.png</div>

        <div class="modal-actions">
          <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary"><span>View on GitHub</span></a>
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-secondary"><span>Live Demo</span></a>` : `<span class="project-link-plain">Live demo not available</span>`}
        </div>
      `;
      modalOverlay.classList.add('open');
      document.body.classList.add('modal-open');
      modalClose.focus();
    }
    function closeModal() {
      modalOverlay.classList.remove('open');
      document.body.classList.remove('modal-open');
    }

    track.querySelectorAll('.project-card').forEach(card => {
      const open = () => openModal(PROJECTS[+card.dataset.project]);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // re-observe newly injected reveal-up cards
    if (!prefersReducedMotion) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } });
      }, { threshold: 0.1 });
      track.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));
    } else {
      track.querySelectorAll('.reveal-up').forEach(el => el.classList.add('is-visible'));
    }
  }

  /* ---------------------------------------------------------
     Render: Certifications
     --------------------------------------------------------- */
  const certsCarousel = document.getElementById('certsCarousel');
  if (certsCarousel) {
    certsCarousel.innerHTML = CERTS.map(c => `
      <div class="cert-card reveal-up">
        <div class="cert-badge">
          <span class="cert-badge-icon">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2l7 3.5v6c0 4.5-3 7.5-7 8.5-4-1-7-4-7-8.5v-6L11 2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 11l2 2 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="cert-org">${c.org}</span>
        </div>
        <h3 class="cert-title">${c.title}</h3>
        <p class="cert-date">${c.date}</p>
        <p class="cert-verify">${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener">Verify certificate &rarr;</a>` : 'Certificate available upon request'}</p>
      </div>
    `).join('');

    if (!prefersReducedMotion) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } });
      }, { threshold: 0.1 });
      certsCarousel.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));
    } else {
      certsCarousel.querySelectorAll('.reveal-up').forEach(el => el.classList.add('is-visible'));
    }
  }

  /* ---------------------------------------------------------
     Contact form validation (front-end only, no backend)
     --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const note = document.getElementById('formNote');
    const defaultNote = note.innerHTML;

    function validateField(field) {
      const row = field.closest('.form-row');
      const errorEl = row.querySelector('.form-error');
      let message = '';

      if (field.validity.valueMissing) {
        message = 'This field is required.';
      } else if (field.type === 'email' && field.validity.typeMismatch) {
        message = 'Enter a valid email address.';
      }

      row.classList.toggle('error', !!message);
      errorEl.textContent = message;
      return !message;
    }

    form.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => { if (field.closest('.form-row').classList.contains('error')) validateField(field); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll('input, textarea')];
      const valid = fields.map(validateField).every(Boolean);

      if (valid) {
        note.textContent = 'Thanks — this demo form isn\u2019t connected to a backend yet, so nothing was sent. Wire up Formspree or EmailJS (see README) to go live.';
        note.classList.add('success');
        form.reset();
        setTimeout(() => { note.innerHTML = defaultNote; note.classList.remove('success'); }, 6000);
      } else {
        fields.find(f => f.closest('.form-row').classList.contains('error'))?.focus();
      }
    });
  }
})();

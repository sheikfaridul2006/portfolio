/**
 * ============================================================================
 * SHEIK FARIDUL M — MASTER PORTFOLIO CONTROLLER
 * Features:
 * - ScrollSpy for sticky navigation bar
 * - Mobile hamburger menu toggle
 * - Interactive Project Details Modal (ZYVA, Elite, Plant Shop, Kaira)
 * - Direct contact form validation & mailto draft generator
 * - Smooth anchor scrolling
 * - Entrance reveal animations
 * ============================================================================
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. DATA STORE FOR PROJECT DETAILS MODAL
  // ==========================================================================
  const projectsData = {
    zyva: {
      title: 'ZYVA Connect — Student Job Connecting Platform',
      category: 'Full Stack Web Marketplace (February 2026 – March 2026)',
      previewImg: 'assets/images/project1-zyva-ref.png',
      previewFallback: 'assets/images/zyva-preview.svg',
      techStack: ['React.js', 'Node.js', 'MySQL', 'Express.js', 'REST APIs', 'Role-Based Auth'],
      description:
        'Developed a comprehensive job marketplace platform connecting students with part-time job opportunities through secure authentication, job postings, and dynamic application tracking.',
      highlights: [
        'Role-based authentication ensuring secure, verified access for students and hiring managers.',
        'Structured job listing boards with salary filters, skill tags, and location search.',
        'Real-time application tracking dashboard showing application stages and response statuses.',
        'Normalized relational schema in MySQL guaranteeing referential integrity across users and applications.'
      ],
      githubUrl: 'https://github.com/sheikfaridul2006/zyva-app'
    },
    elite: {
      title: 'Elite Sponsorship Platform — Lead Developer',
      category: 'Cross-Platform Sponsorship Platform (January 2026 – February 2026)',
      previewImg: 'assets/images/project2-elite-ref.png',
      previewFallback: 'assets/images/elite-preview.svg',
      techStack: ['Flutter', 'Spring Boot', 'Dart', 'REST APIs', 'Milestone Tracking', 'Proposal Vetting'],
      description:
        'Built a sponsorship platform enabling student developers and sponsors to collaborate through structured proposal submissions, milestone tracking, and project management features.',
      highlights: [
        'Cross-platform Flutter frontend delivering a unified responsive UX across mobile and web.',
        'Spring Boot backend services managing structured project proposals, vetting stages, and grant milestones.',
        'Milestone-based disbursement tracking allowing phased sponsorship release upon deliverable verification.',
        'Served as Lead Developer directing system architecture, API contracts, and user experience flows.'
      ],
      githubUrl: 'https://github.com/sheikfaridul2006/crew-connect-360-backend'
    },
    plant: {
      title: 'E-Commerce Plant Website & Botanic Store',
      category: 'Responsive E-Commerce Storefront (November 2025 – December 2025)',
      previewImg: 'assets/images/project3-plant-ref.png',
      previewFallback: 'assets/images/plant-preview.svg',
      techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Cart State', 'Responsive UI', 'Search Filters'],
      description:
        'Designed an interactive and fully responsive e-commerce website with product catalogs, shopping cart management, and user-friendly navigation.',
      highlights: [
        'Clean, accessible UI with category filtering, botanical plant search, and responsive cards.',
        'Interactive shopping cart computing real-time order summaries with persistent session storage.',
        'Pure vanilla JavaScript architecture ensuring fast load times and zero heavy runtime dependencies.',
        '100% responsive styling optimized across mobile phones, tablets, laptops, and ultra-wide displays.'
      ],
      githubUrl: 'https://github.com/sheikfaridul2006/e--commerce-plant-shop'
    },
    kaira: {
      title: 'Kaira — Mobile & Web Application',
      category: 'Cross-Platform Mobile Ecosystem (2025 – 2026)',
      previewImg: 'assets/images/kaira-preview.svg',
      previewFallback: 'assets/images/kaira-preview.svg',
      techStack: ['Flutter', 'Node.js', 'MongoDB', 'Dart', 'REST APIs', 'Cloud Architecture'],
      description:
        'Engineered Kaira, a modern full-stack mobile and web application built with Flutter, reactive Node.js services, and MongoDB database modeling for cross-platform workflows.',
      highlights: [
        'Cross-platform Flutter architecture delivering responsive fluid interfaces across Android, iOS, and Web.',
        'Reactive state management handling asynchronous streams and instant UI updates.',
        'Node.js REST API services ensuring validated client-server communications with robust security.',
        'MongoDB document database providing high availability, flexible modeling, and indexing.'
      ],
      githubUrl: 'https://github.com/sheikfaridul2006/Kaira.git'
    }
  };

  // ==========================================================================
  // 2. NAVBAR SCROLL EFFECT & SCROLLSPY
  // ==========================================================================
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link-anchor');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    if (!header) return;

    if (window.scrollY > 25) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link detection
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('data-nav') === currentSectionId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // ==========================================================================
  // 3. MOBILE HAMBURGER MENU
  // ==========================================================================
  const hamburgerBtn = document.querySelector('.nav-hamburger-btn');
  const navMenu = document.querySelector('.nav-menu-list');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('mobile-open');
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '72px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = '#ffffff';
        navMenu.style.padding = '1.5rem 2rem';
        navMenu.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        navMenu.style.borderBottom = '1px solid #e2e8f0';
        navMenu.style.gap = '1.25rem';
      } else {
        navMenu.style.display = '';
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove('mobile-open');
          navMenu.style.display = '';
        }
      });
    });
  }

  // ==========================================================================
  // 4. PROJECT DETAILS MODAL
  // ==========================================================================
  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-project-title');
  const modalBody = document.getElementById('modal-project-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data || !projectModal || !modalBody || !modalTitle) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <div style="margin-bottom: 1.25rem; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-light); background: #0c1424;">
        <img src="${data.previewImg}" onerror="this.src='${data.previewFallback}'" alt="${data.title}" style="width: 100%; display: block; max-height: 250px; object-fit: cover;" />
      </div>

      <div style="font-family: var(--font-heading); font-size: 0.85rem; color: var(--cobalt-blue); font-weight: 700; margin-bottom: 0.5rem;">
        ${data.category}
      </div>

      <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.65; margin-bottom: 1.35rem;">
        ${data.description}
      </p>

      <h4 style="font-family: var(--font-heading); font-size: 1.05rem; color: var(--navy-dark); margin-bottom: 0.65rem;">
        Key Architectural Highlights:
      </h4>
      <ul style="padding-left: 1.25rem; margin-bottom: 1.5rem; color: var(--text-secondary); line-height: 1.65; font-size: 0.92rem;">
        ${data.highlights.map((h) => `<li style="margin-bottom: 0.35rem;">${h}</li>`).join('')}
      </ul>

      <h4 style="font-family: var(--font-heading); font-size: 1.05rem; color: var(--navy-dark); margin-bottom: 0.65rem;">
        Technologies Used:
      </h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1.75rem;">
        ${data.techStack
          .map(
            (t) =>
              `<span style="font-family: var(--font-mono); font-size: 0.78rem; padding: 0.25rem 0.65rem; border-radius: 6px; background: var(--cobalt-soft); border: 1px solid var(--border-blue); color: var(--cobalt-blue); font-weight: 600;">${t}</span>`
          )
          .join('')}
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap; padding-top: 1.25rem; border-top: 1px solid var(--border-light);">
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-cobalt-pill" style="padding: 0.7rem 1.5rem; font-size: 0.88rem;">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          <span>View Verified GitHub Repo</span>
        </a>
        <button class="btn-white-pill close-modal-action-btn" style="padding: 0.7rem 1.5rem; font-size: 0.88rem;">
          Close Window
        </button>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtnInner = modalBody.querySelector('.close-modal-action-btn');
    if (closeBtnInner) {
      closeBtnInner.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-project-modal-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // ==========================================================================
  // 5. DARK CONTACT FORM VALIDATION & MAILTO DRAFT GENERATOR
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const statusBanner = document.getElementById('contact-form-status');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showStatus(text, isError) {
    if (!statusBanner) return;
    statusBanner.textContent = text;
    statusBanner.style.display = 'block';

    if (isError) {
      statusBanner.style.background = 'rgba(239, 68, 68, 0.2)';
      statusBanner.style.border = '1px solid rgba(239, 68, 68, 0.5)';
      statusBanner.style.color = '#fca5a5';
    } else {
      statusBanner.style.background = 'rgba(16, 185, 129, 0.2)';
      statusBanner.style.border = '1px solid rgba(16, 185, 129, 0.5)';
      statusBanner.style.color = '#6ee7b7';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : 'Project Inquiry / Job Opportunity';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || name.length < 2) {
        showStatus('Please enter your full name (minimum 2 characters).', true);
        if (nameInput) nameInput.focus();
        return;
      }

      if (!isValidEmail(email)) {
        showStatus('Please provide a valid email address.', true);
        if (emailInput) emailInput.focus();
        return;
      }

      if (!message || message.length < 10) {
        showStatus('Please write a message with at least 10 characters.', true);
        if (messageInput) messageInput.focus();
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Preparing Draft...</span>`;
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send Message</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>`;
        }

        showStatus(
          `Thank you, ${name}! Launching email client draft to farithibrahim2006@gmail.com...`,
          false
        );

        // Open mailto link
        const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} from ${name}`);
        const mailtoBody = encodeURIComponent(
          `Hello Sheik Faridul M,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}\nLocation: Coimbatore, Tamil Nadu, India`
        );

        window.location.href = `mailto:farithibrahim2006@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        contactForm.reset();
      }, 600);
    });
  }

  // ==========================================================================
  // 6. SMOOTH ANCHOR SCROLLING
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#!' || targetId === '') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 72;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================================================
  // 7. SCROLL-TRIGGERED ENTRANCE REVEALS
  // ==========================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealCards = document.querySelectorAll(
      '.about-details-card, .about-quote-studio-card, .tech-badge-card, .soft-skills-card, .project-horizontal-card, .credentials-container-card, .dark-form-card'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealCards.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });
  }

})();

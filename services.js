document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. TOP ORANGE SCROLL PROGRESS BAR
  // ==========================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #ff5500, #ff9e00);
    z-index: 10000;
    transition: width 0.1s ease-out;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${scrollPercent}%`;
  });

  // ==========================================
  // 2. SMOOTH CATEGORY FILTERING
  // ==========================================
  const filterButtons = document.querySelectorAll('.about-filter-btn');
  const serviceCards = document.querySelectorAll('.about-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach((card) => {
        const matches = filterValue === 'all' || card.getAttribute('data-category') === filterValue;

        if (matches) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==========================================
  // 3. 3D CARD TILT & CURSOR SPOTLIGHT GLOW
  // ==========================================
  serviceCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 85, 0, 0.14), #121215 65%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      card.style.background = '#121215';
    });
  });

  // ==========================================
  // 4. INTERACTIVE SERVICE MODAL + STORAGE
  // ==========================================
  const modal = document.getElementById('aboutModal');
  const modalClose = document.getElementById('aboutModalClose');
  const modalTriggers = document.querySelectorAll('.about-modal-trigger');
  const modalCalcBtn = modal ? modal.querySelector('.about-btn-primary') : null;

  let selectedServiceTitle = '';

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      selectedServiceTitle = trigger.dataset.title;
      document.getElementById('aboutModalTag').textContent = trigger.dataset.tag;
      document.getElementById('aboutModalTitle').textContent = trigger.dataset.title;
      document.getElementById('aboutModalDesc').textContent = trigger.dataset.desc;
      document.getElementById('aboutModalPrice').textContent = trigger.dataset.price;
      document.getElementById('aboutModalTime').textContent = trigger.dataset.time;
      modal.classList.add('open');
    });
  });

  if (modalCalcBtn) {
    modalCalcBtn.addEventListener('click', () => {
      if (selectedServiceTitle) {
        localStorage.setItem('bugattiSelectedService', selectedServiceTitle);
      }
    });
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 5. INTERACTIVE WORKFLOW STEPS
  // ==========================================
  const stepDeliverables = [
    {
      label: 'STAGE 01 DELIVERABLE:',
      text: 'Competitor audit, technical specification document, site architecture map, and fixed project timeline.'
    },
    {
      label: 'STAGE 02 DELIVERABLE:',
      text: 'Clickable Figma prototypes for desktop & mobile, custom UI kit, typography system, and dark-mode assets.'
    },
    {
      label: 'STAGE 03 DELIVERABLE:',
      text: 'Production-ready clean HTML/CSS/JS code, API integrations, animations, and cross-browser QA testing.'
    },
    {
      label: 'STAGE 04 DELIVERABLE:',
      text: 'Live domain deployment, SSL security, Lighthouse speed tuning, and 30 days of free post-launch support.'
    }
  ];

  const stepCards = document.querySelectorAll('.about-step');
  const previewLabel = document.querySelector('.about-preview-label');
  const previewText = document.getElementById('aboutStepText');

  stepCards.forEach((step) => {
    step.addEventListener('click', () => {
      stepCards.forEach((s) => s.classList.remove('active'));
      step.classList.add('active');

      const idx = Number(step.dataset.step);
      if (previewLabel && previewText && stepDeliverables[idx]) {
        previewLabel.textContent = stepDeliverables[idx].label;
        previewText.textContent = stepDeliverables[idx].text;
      }
    });
  });

  // ==========================================
  // 6. SCROLL REVEAL ANIMATION
  // ==========================================
  const revealElements = document.querySelectorAll('.about-reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
});
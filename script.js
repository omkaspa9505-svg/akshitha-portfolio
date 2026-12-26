const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Experience Details Modal
const experienceData = {
  zeos: {
    date: 'MAR 2026 – JUN 2026',
    company: 'ZEOS INDIA PVT. LTD.',
    role: 'Content & E-commerce Management Intern',
    summary: 'Supported brand launch and campaign coordination across online and mall-based channels.',
    bullets: [
      'Coordinated with product design and marketing teams in planning meetings to align campaign and brand development initiatives.',
      'Contributed to planning the multi-channel launch of Skreed across e-commerce and physical retail/mall environments.',
      'Assisted in developing static and video creatives and brainstorming ideas for social media promotions.'
    ]
  },
  autoviton: {
    date: 'MAY 2025 – AUG 2025',
    company: 'AUTOVITON',
    role: 'Growth & Marketing Intern',
    summary: 'Managed content planning, publishing workflows, and go-to-market support for an early-stage brand.',
    bullets: [
      'Built structured content workflows across Instagram, LinkedIn, and Twitter to improve scheduling consistency and publish 15+ posts per month.',
      'Collaborated directly with the founder on go-to-market planning and early-stage campaign execution.',
      'Maintained brand voice and messaging consistency across all digital channels throughout the growth phase.'
    ]
  },
  yokaizen: {
    date: 'DEC 2024 – MAR 2025',
    company: 'YOKAIZEN',
    role: 'Digital Marketing Intern',
    summary: 'Managed cross-border content operations and publishing calendars for a Japan-based brand.',
    bullets: [
      'Coordinated content calendars and publishing across Instagram, Facebook, and Twitter across international time zones with overseas stakeholders.',
      'Integrated AI tools (Heygen, Claude, Hailuo AI) into production workflows to streamline creative output.',
      'Designed 20+ short-form campaign visuals using Canva and Midjourney to support bilingual brand positioning in the Japanese market.'
    ]
  },
  inamigos: {
    date: 'SEP 2024 – NOV 2024',
    company: 'INAMIGOS FOUNDATION (NGO)',
    role: 'Content Writer Intern',
    summary: 'Conducted structured research and produced digital communications aligned with organizational goals.',
    bullets: [
      'Authored 10+ audience-focused blogs and articles meeting brand voice and communication guidelines.',
      'Conducted structured research to verify content accuracy, relevance, and credibility prior to publication.',
      'Maintained consistent tone and messaging across all digital platforms throughout the internship.'
    ]
  }
};

const modal = document.getElementById('exp-modal');
const modalDate = document.getElementById('modal-date');
const modalTitle = document.getElementById('modal-title');
const modalRole = document.getElementById('modal-role');
const modalSummary = document.getElementById('modal-summary');
const modalBullets = document.getElementById('modal-bullets');
const closeBtn = document.querySelector('.modal-close');

document.querySelectorAll('.exp-more-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-open');
    const item = experienceData[key];
    if (!item || !modal) return;

    modalDate.textContent = item.date;
    modalTitle.textContent = item.company;
    modalRole.textContent = item.role;
    modalSummary.textContent = item.summary;
    modalBullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
    modal.hidden = false;
  });
});

if (closeBtn && modal) {
  closeBtn.addEventListener('click', () => {
    modal.hidden = true;
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
  });
}

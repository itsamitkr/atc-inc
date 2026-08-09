(() => {
  const TICKER_ITEMS = [
    "AWS", "GCP", "AZURE", "TERRAFORM", "KUBERNETES", "CI/CD", "LANDING ZONES",
    "MIGRATION", "RAG PIPELINES", "LLMOPS", "FINOPS", "COST ATTRIBUTION",
    "WELL-ARCHITECTED", "SOC 2", "FEDRAMP", "PROTECTED B"
  ];

  // "Available for" always points to the upcoming quarter, one ahead of today's.
  const now = new Date();
  const nextQuarter = Math.floor(now.getMonth() / 3) + 2;
  const quarterLabel = nextQuarter > 4
    ? `Q${nextQuarter - 4} ${now.getFullYear() + 1}`
    : `Q${nextQuarter} ${now.getFullYear()}`;
  document.querySelectorAll('#badge-quarter, #console-quarter').forEach((el) => {
    el.textContent = quarterLabel;
  });

  const ticker = document.getElementById('ticker');
  if (ticker) {
    const items = TICKER_ITEMS.concat(TICKER_ITEMS);
    ticker.innerHTML = items.map((t) => `<span>${t}</span>`).join('');
  }

  const CONTACT_EMAIL = 'atc.ca@icloud.com';
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  if (form && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const company = form.company.value.trim();
      const message = form.message.value.trim();

      const subject = `Engagement inquiry from ${name || 'website visitor'}`;
      const bodyLines = [
        message,
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null
      ].filter((l) => l !== null);

      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      window.location.href = mailto;

      submitBtn.textContent = "sent() — I'll reply within 2 business days";
    });
  }

  const heroBg = document.querySelector('.hero-bg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroBg && !reduceMotion) {
    const update = () => {
      heroBg.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0)`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
})();

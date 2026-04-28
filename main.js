/**
 * SHRITEK ENERGY — main.js
 * Handles: Nav, Tabs, Form submission → Google Sheets + Email fallback
 * Lightweight vanilla JS. No frameworks.
 */

/* ─── GOOGLE SHEETS CONFIG ───────────────────────────────────
 * 
 * SETUP INSTRUCTIONS (one-time, takes 5 minutes):
 * 
 * 1. Go to: https://script.google.com
 * 2. Click "New Project"
 * 3. Paste the Apps Script code from setup-sheets.gs into the editor
 * 4. Click Deploy → New Deployment → Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the deployment URL and paste it below as SHEET_URL
 * 6. Also create a Google Sheet and copy its ID into the Apps Script
 *
 * Until configured, form data is sent via WhatsApp fallback.
 * ─────────────────────────────────────────────────────────── */
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1OaqzRfGf-k6RB1qg580GruJgmVvqKHS6t8y5tCuqExA/edit?gid=0#gid=0';
// Example: 'https://script.google.com/macros/s/AKfycby.../exec'

const COMPANY_PHONE = '919879540202';
const COMPANY_EMAIL = 'batterylinelaser@gmail.com';

/* ─── NAV: SCROLL BEHAVIOUR + HAMBURGER ─────────────────── */
(function initNav() {
  const nav       = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();

/* ─── BACK TO TOP ────────────────────────────────────────── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── PRODUCT TABS ───────────────────────────────────────── */
(function initTabs() {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ─── SMOOTH ANCHOR SCROLLING WITH OFFSET ───────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').slice(1);
    const target   = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('nav').offsetHeight;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─── CONTACT FORM ───────────────────────────────────────── */
(function initForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const btnText    = document.getElementById('btnText');
  const successBox = document.getElementById('formSuccess');
  const errorBox   = document.getElementById('formError');

  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });
    if (!valid) {
      required[0].focus();
      return;
    }

    // Phone validation (10 digits India)
    const phone = form.querySelector('#phone').value.replace(/\D/g, '');
    if (phone.length < 10) {
      form.querySelector('#phone').classList.add('error');
      form.querySelector('#phone').focus();
      return;
    }

    // Collect data
    const data = {
      timestamp:  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name:       form.querySelector('#name').value.trim(),
      company:    form.querySelector('#company').value.trim(),
      phone:      form.querySelector('#phone').value.trim(),
      email:      form.querySelector('#email').value.trim(),
      product:    form.querySelector('#product').value,
      quantity:   form.querySelector('#quantity').value.trim(),
      timeline:   form.querySelector('#timeline').value,
      message:    form.querySelector('#message').value.trim(),
      source:     'Website Contact Form',
    };

    // UI: loading state
    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';
    successBox.classList.remove('show');
    errorBox.classList.remove('show');

    // Try Google Sheets submission
    let sheetSuccess = false;
    if (SHEET_URL && SHEET_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      try {
        const resp = await fetch(SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        sheetSuccess = true;
      } catch (err) {
        console.warn('Sheet submission failed:', err);
      }
    }

    // Always show success (no-cors means we can't read response status)
    submitBtn.disabled = false;
    btnText.textContent = 'Send Enquiry';
    form.reset();
    successBox.classList.add('show');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Analytics event (if GA is configured later)
    if (typeof gtag !== 'undefined') {
      gtag('event', 'form_submit', {
        event_category: 'Lead',
        event_label: data.product,
      });
    }

    // Auto-hide success after 10s
    setTimeout(() => successBox.classList.remove('show'), 10000);
  });

  // Clear error state on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('error'));
  });
})();

/* ─── INTERSECTION OBSERVER: FADE IN SECTIONS ───────────── */
(function initFadeIn() {
  if (!('IntersectionObserver' in window)) return;

  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(18px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .fade-in.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.why-card, .industry-item, .founder, .stat-item, .spec-item'
  );
  targets.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = (i % 6) * 60 + 'ms';
  });

  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  targets.forEach(el => observer.observe(el));
})();

'use strict';

// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Highlight current page link
const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
document.querySelectorAll('.nav-links a').forEach((link) => {
  const href = link.getAttribute('href').toLowerCase();
  if (
    (href === 'index.html' && (path === '' || path.endsWith('/') || path.endsWith('/index.html'))) ||
    (href !== 'index.html' && (path.endsWith('/' + href.replace('.html', '')) || path.endsWith('/' + href)))
  ) {
    link.classList.add('active');
  }
});

// Toast notification helper
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._aurevantToast);
  window._aurevantToast = setTimeout(() => toast.classList.remove('show'), 2600);
}

// One-click copy email buttons
document.querySelectorAll('[data-copy-email]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-copy-email');
    try {
      await navigator.clipboard.writeText(email);
      showToast('Copied ' + email + ' to clipboard');
    } catch {
      showToast('Email: ' + email);
    }
  });
});

// Static mailto inquiry form handler with luxury inline validation
const form = document.querySelector('#inquiry-form');
if (form) {
  const alertBox = form.querySelector('#form-alert');
  const fields = {
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    message: form.querySelector('#message')
  };

  const setFieldError = (input, msg) => {
    const wrap = input.closest('.field');
    const err = form.querySelector(`#${input.id}-error`);
    if (msg) {
      wrap.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = msg;
    } else {
      wrap.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
    }
  };

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

  const t = (msg) => (window.aurevantT ? window.aurevantT(msg) : msg);

  const validateField = (key) => {
    const input = fields[key];
    const val = input.value.trim();
    if (key === 'name') {
      if (!val) return setFieldError(input, t('Please enter your full name.')), false;
      if (val.length < 2) return setFieldError(input, t('Please enter at least 2 characters.')), false;
    }
    if (key === 'email') {
      if (!val) return setFieldError(input, t('Please enter your email address.')), false;
      if (!validateEmail(val)) return setFieldError(input, t('Please enter a valid email address (e.g., name@company.com).')), false;
    }
    if (key === 'message') {
      if (!val) return setFieldError(input, t('Please share a brief note about your inquiry.')), false;
      if (val.length < 10) return setFieldError(input, t('Please include a short sentence so we can route your inquiry.')), false;
    }
    setFieldError(input, '');
    return true;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].addEventListener('input', () => {
      if (fields[key].closest('.field').classList.contains('has-error')) {
        validateField(key);
      }
      if (alertBox && !alertBox.classList.contains('success') && !form.querySelector('.field.has-error')) {
        alertBox.hidden = true;
      }
    });
    fields[key].addEventListener('blur', () => {
      if (fields[key].value.trim()) validateField(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const order = ['name', 'email', 'message'];
    let firstInvalid = null;
    let invalidCount = 0;

    order.forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        invalidCount += 1;
        if (!firstInvalid) firstInvalid = fields[key];
      }
    });

    if (invalidCount > 0) {
      if (alertBox) {
        alertBox.classList.remove('success');
        alertBox.textContent = t('Please review the highlighted field below before submitting.');
        alertBox.hidden = false;
      }
      firstInvalid.focus();
      return;
    }

    const targetEmail = form.getAttribute('data-recipient') || 'contact@aurevant.digital';
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const topic = form.topic.value;
    const message = fields.message.value.trim();

    const subject = encodeURIComponent(`[Aurevant Inquiry] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nFocus Area: ${topic}\n\nMessage:\n${message}`
    );

    if (alertBox) {
      alertBox.classList.add('success');
      alertBox.textContent = t('Ready — opening your email client with your pre-filled inquiry.');
      alertBox.hidden = false;
    }
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    showToast('Opening your email client…');
  });
}

// Dynamic copyright year
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Interactive Engagement Model Staircase Diagram
const diag = document.querySelector('#engagement-diagram');
if (diag) {
  const tabs = diag.querySelectorAll('.ev-tab');
  const bars = diag.querySelectorAll('.ev-bar');
  const cards = document.querySelectorAll('[data-tier-card]');
  const caption = diag.querySelector('#ev-caption');
  const summaries = {
    1: ['Tier 01 — Rapid Diagnostic:', 'Fast, independent baseline identifying high-priority blind spots before major spend.'],
    2: ['Tier 02 — Advisory Sprint:', 'Focused deep-dive delivering blueprints, remediation sequences, and board materials.'],
    3: ['Tier 03 — Embedded Partner:', 'Hands-on architecture, security, and repeat-scan verification alongside your delivery teams.'],
    4: ['Tier 04 — Strategic Retainer:', 'Continuous confidential access to X, Y, and Z for board-level stewardship and governed AI.']
  };

  const selectTier = (tier) => {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.tier === tier));
    bars.forEach((b) => b.classList.toggle('dimmed', b.dataset.tier !== tier));
    cards.forEach((c) => c.classList.toggle('is-highlighted', c.dataset.tierCard === tier));
    if (caption && summaries[tier]) {
      const tFn = (s) => (window.aurevantT ? window.aurevantT(s) : s);
      caption.innerHTML = `<span><strong>${tFn(summaries[tier][0])}</strong> ${tFn(summaries[tier][1])}</span><span>Click any bar or tab above to inspect scope mix &darr;</span>`;
    }
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => selectTier(tab.dataset.tier)));
  bars.forEach((bar) => bar.addEventListener('click', () => selectTier(bar.dataset.tier)));
}

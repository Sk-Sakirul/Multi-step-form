/* ============================================================
   MULTI-STEP FORM — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     STATE
  ---------------------------------------------------------- */
  const state = {
    currentStep: 1,
    isYearly: false,
    selectedPlan: 'arcade',    // 'arcade' | 'advanced' | 'pro'
    addons: {
      online: true,
      storage: true,
      profile: false,
    },
  };

  const plans = {
    arcade:   { name: 'Arcade',   monthly: 9,  yearly: 90  },
    advanced: { name: 'Advanced', monthly: 12, yearly: 120 },
    pro:      { name: 'Pro',      monthly: 15, yearly: 150 },
  };

  const addons = {
    online:  { name: 'Online service',     monthly: 1, yearly: 10 },
    storage: { name: 'Larger storage',     monthly: 2, yearly: 20 },
    profile: { name: 'Customizable profile', monthly: 2, yearly: 20 },
  };

  /* ----------------------------------------------------------
     DOM REFS
  ---------------------------------------------------------- */
  const steps        = document.querySelectorAll('.step');
  const stepCircles  = document.querySelectorAll('.step-circle');
  const billingToggle = document.getElementById('billing-toggle');
  const planCards    = document.querySelectorAll('.plan-card');
  const addonItems   = document.querySelectorAll('.addon-item');

  /* ----------------------------------------------------------
     STEP NAVIGATION
  ---------------------------------------------------------- */
  function goToStep(n) {
    steps.forEach((s, i) => s.classList.toggle('active', i + 1 === n));
    stepCircles.forEach((c, i) => c.classList.toggle('active', i + 1 === n));
    state.currentStep = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ----------------------------------------------------------
     STEP 1 — VALIDATION
  ---------------------------------------------------------- */
  function validateStep1() {
    let valid = true;

    const nameEl   = document.getElementById('name');
    const emailEl  = document.getElementById('email');
    const phoneEl  = document.getElementById('phone');
    const nameErr  = document.getElementById('name-error');
    const emailErr = document.getElementById('email-error');
    const phoneErr = document.getElementById('phone-error');

    // Name
    if (!nameEl.value.trim()) {
      showError(nameEl, nameErr, 'This field is required');
      valid = false;
    } else {
      clearError(nameEl, nameErr);
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailEl.value.trim()) {
      showError(emailEl, emailErr, 'This field is required');
      valid = false;
    } else if (!emailRegex.test(emailEl.value.trim())) {
      showError(emailEl, emailErr, 'Invalid email address');
      valid = false;
    } else {
      clearError(emailEl, emailErr);
    }

    // Phone
    if (!phoneEl.value.trim()) {
      showError(phoneEl, phoneErr, 'This field is required');
      valid = false;
    } else {
      clearError(phoneEl, phoneErr);
    }

    return valid;
  }

  function showError(input, errorEl, msg) {
    input.classList.add('error');
    errorEl.textContent = msg;
    errorEl.classList.add('visible');
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.classList.remove('visible');
  }

  /* ----------------------------------------------------------
     STEP 2 — BILLING TOGGLE & PLAN PRICES
  ---------------------------------------------------------- */
  function updateBillingUI() {
    const yearly = state.isYearly;
    const suffix = yearly ? '/yr' : '/mo';
    const labelMonthly = document.getElementById('label-monthly');
    const labelYearly  = document.getElementById('label-yearly');
    const planGrid     = document.querySelector('.plan-grid');

    labelMonthly.classList.toggle('active', !yearly);
    labelYearly.classList.toggle('active', yearly);
    planGrid.classList.toggle('yearly-active', yearly);

    // Update plan prices
    for (const [key, plan] of Object.entries(plans)) {
      const priceEl = document.getElementById(`price-${key}`);
      if (priceEl) {
        const amount = yearly ? plan.yearly : plan.monthly;
        priceEl.textContent = `$${amount}${suffix}`;
      }
    }

    // Update add-on prices
    for (const [key, addon] of Object.entries(addons)) {
      const priceEl = document.getElementById(`addon-price-${key}`);
      if (priceEl) {
        const amount = yearly ? addon.yearly : addon.monthly;
        priceEl.textContent = `+$${amount}${suffix}`;
      }
    }
  }

  billingToggle.addEventListener('change', () => {
    state.isYearly = billingToggle.checked;
    updateBillingUI();
  });

  // Plan card selection
  planCards.forEach((card) => {
    card.addEventListener('click', () => selectPlan(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPlan(card);
      }
    });
  });

  function selectPlan(card) {
    planCards.forEach((c) => {
      c.classList.remove('selected');
      c.setAttribute('aria-checked', 'false');
    });
    card.classList.add('selected');
    card.setAttribute('aria-checked', 'true');
    state.selectedPlan = card.dataset.plan;
  }

  /* ----------------------------------------------------------
     STEP 3 — ADD-ON TOGGLES
  ---------------------------------------------------------- */
  addonItems.forEach((item) => {
    item.addEventListener('click', () => toggleAddon(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAddon(item);
      }
    });
  });

  function toggleAddon(item) {
    const key     = item.dataset.addon;
    const checked = item.classList.toggle('checked');
    item.setAttribute('aria-checked', String(checked));
    state.addons[key] = checked;
  }

  /* ----------------------------------------------------------
     STEP 4 — SUMMARY POPULATION
  ---------------------------------------------------------- */
  function buildSummary() {
    const yearly  = state.isYearly;
    const suffix  = yearly ? '/yr' : '/mo';
    const period  = yearly ? 'year' : 'month';

    const plan     = plans[state.selectedPlan];
    const planCost = yearly ? plan.yearly : plan.monthly;

    // Plan name & price
    document.getElementById('summary-plan-name').textContent =
      `${plan.name} (${yearly ? 'Yearly' : 'Monthly'})`;
    document.getElementById('summary-plan-price').textContent =
      `$${planCost}${suffix}`;

    // Add-ons list
    const addonsContainer = document.getElementById('summary-addons');
    addonsContainer.innerHTML = '';

    let total = planCost;

    for (const [key, isSelected] of Object.entries(state.addons)) {
      if (!isSelected) continue;
      const addon = addons[key];
      const addonCost = yearly ? addon.yearly : addon.monthly;
      total += addonCost;

      const row = document.createElement('div');
      row.classList.add('summary-addon-row');
      row.innerHTML = `
        <span class="summary-addon-name">${addon.name}</span>
        <span class="summary-addon-price">+$${addonCost}${suffix}</span>
      `;
      addonsContainer.appendChild(row);
    }

    // Total
    document.getElementById('total-period-label').textContent =
      `Total (per ${period})`;
    document.getElementById('summary-total').textContent =
      `+$${total}${suffix}`;
  }

  /* ----------------------------------------------------------
     BUTTON WIRING
  ---------------------------------------------------------- */

  // Step 1 next
  document.getElementById('next-1').addEventListener('click', () => {
    if (validateStep1()) goToStep(2);
  });

  // Step 2
  document.getElementById('back-2').addEventListener('click', () => goToStep(1));
  document.getElementById('next-2').addEventListener('click', () => goToStep(3));

  // Step 3
  document.getElementById('back-3').addEventListener('click', () => goToStep(2));
  document.getElementById('next-3').addEventListener('click', () => {
    buildSummary();
    goToStep(4);
  });

  // Step 4
  document.getElementById('back-4').addEventListener('click', () => goToStep(3));
  document.getElementById('confirm-btn').addEventListener('click', () => goToStep(5));

  // "Change" link in summary → go back to step 2
  document.getElementById('change-plan').addEventListener('click', () => goToStep(2));

  /* ----------------------------------------------------------
     LIVE VALIDATION — clear errors on input
  ---------------------------------------------------------- */
  ['name', 'email', 'phone'].forEach((id) => {
    const input = document.getElementById(id);
    const error = document.getElementById(`${id}-error`);
    input.addEventListener('input', () => clearError(input, error));
  });

  /* ----------------------------------------------------------
     INIT
  ---------------------------------------------------------- */
  updateBillingUI();
  goToStep(1);

})();

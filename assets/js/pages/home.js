/* NIRBHAR — Home page interactions (Track 1) */
(function () {
  'use strict';

  const DATA = window.NIRBHAR_DATA;
  const Store = window.NirbharStore;
  const UI = window.NirbharUI;
  if (!DATA || !Store || !UI) return;

  const BASE = document.body.getAttribute('data-base') || '';
  const esc = Store.escapeHTML;
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  function toneClass(tone) {
    return tone && tone !== 'forest' ? ` plan-icon--${tone}` : '';
  }

  function renderFeaturedPlans() {
    const mount = $('#home-plans');
    if (!mount) return;
    const plans = Store.state.plans.filter((plan) => plan.status === 'Published');
    const featured = plans.filter((plan) => plan.featured).slice(0, 3);
    const list = featured.length ? featured : plans.slice(0, 3);

    mount.innerHTML = list
      .map((plan) => {
        const est = Store.calculatePremium(plan, { age: 30, coverage: plan.defaultCoverage, term: plan.defaultTerm, smoker: false });
        return `
          <article class="plan-card">
            <div class="plan-card__top">
              <span class="plan-icon${toneClass(plan.tone)}">${UI.icon(plan.icon || 'shield')}</span>
              ${plan.badge ? `<span class="pill pill--gold">${esc(plan.badge)}</span>` : ''}
            </div>
            <div class="plan-card__cat">${esc(plan.category || 'Life insurance')}</div>
            <h3>${esc(plan.name)}</h3>
            <p class="plan-tagline">${esc(plan.tagline)}</p>
            <ul class="plan-features">
              ${(plan.features || []).slice(0, 3).map((feature) => `<li>${UI.icon('check')}<span>${esc(feature)}</span></li>`).join('')}
            </ul>
            <div class="plan-price">
              <strong>${Store.formatBDT(est.monthly)}</strong><span>/month</span>
              <span class="plan-price-note">Sample: age 30, ${Store.formatBDT(plan.defaultCoverage, { compact: true })} cover</span>
            </div>
            <div class="plan-card__foot">
              <a class="btn btn--outline btn--sm plan-card__cta" href="${BASE}pages/plans.html#${encodeURIComponent(plan.id)}">Explore this plan ${UI.icon('arrow-right')}</a>
            </div>
          </article>`;
      })
      .join('');
  }

  function initMiniCalculator() {
    const form = $('#mini-calculator');
    if (!form) return;
    const planSelect = $('#mini-plan');
    const ageInput = $('#mini-age');
    const coverageInput = $('#mini-coverage');
    const ageValue = $('#mini-age-value');
    const coverValue = $('#mini-coverage-value');
    const coverScaleMin = $('#mini-coverage-min');
    const coverScaleMax = $('#mini-coverage-max');
    const ageScaleMin = $('#mini-age-min');
    const ageScaleMax = $('#mini-age-max');
    const amountEl = $('#mini-amount');
    const planEl = $('#mini-result-plan');
    const coverEl = $('#mini-result-cover');
    const ageEl = $('#mini-result-age');
    const annualEl = $('#mini-result-annual');
    const ctaEl = $('#mini-result-cta');

    const plans = Store.state.plans.filter((plan) => plan.status === 'Published');
    if (!plans.length) return;
    planSelect.innerHTML = plans.map((plan) => `<option value="${esc(plan.id)}">${esc(plan.name)}</option>`).join('');
    planSelect.value = plans.some((plan) => plan.id === 'term-essential') ? 'term-essential' : plans[0].id;

    function setRangeFill(input) {
      const min = Number(input.min);
      const max = Number(input.max);
      const value = Number(input.value);
      const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
      input.style.setProperty('--range-progress', `${percent}%`);
    }

    function syncPlan(keepCoverage) {
      const plan = Store.getPlan(planSelect.value) || plans[0];
      const previous = Number(coverageInput.value);
      coverageInput.min = plan.minCoverage;
      coverageInput.max = plan.maxCoverage;
      coverageInput.step = plan.stepCoverage;
      if (keepCoverage && previous >= plan.minCoverage && previous <= plan.maxCoverage) {
        coverageInput.value = previous;
      } else {
        coverageInput.value = plan.defaultCoverage;
      }
      coverScaleMin.textContent = Store.formatBDT(plan.minCoverage, { compact: true });
      coverScaleMax.textContent = Store.formatBDT(plan.maxCoverage, { compact: true });
      ageInput.min = Math.max(18, plan.minAge);
      ageInput.max = Math.min(65, plan.maxAge);
      if (Number(ageInput.value) < Number(ageInput.min)) ageInput.value = ageInput.min;
      if (Number(ageInput.value) > Number(ageInput.max)) ageInput.value = ageInput.max;
      if (ageScaleMin) ageScaleMin.textContent = ageInput.min;
      if (ageScaleMax) ageScaleMax.textContent = ageInput.max;
    }

    function update() {
      const plan = Store.getPlan(planSelect.value);
      if (!plan) return;
      const age = Number(ageInput.value);
      const coverage = Number(coverageInput.value);
      const est = Store.calculatePremium(plan, { age, coverage, term: plan.defaultTerm, smoker: false, frequency: 'monthly' });
      const freq = Store.FREQUENCIES.yearly;

      ageValue.textContent = `${age} years`;
      coverValue.textContent = Store.formatBDT(coverage, { compact: true });
      amountEl.innerHTML = `${Store.formatBDT(est.monthly)}<small>/month</small>`;
      planEl.textContent = plan.name;
      coverEl.textContent = Store.formatBDT(est.coverage, { compact: true });
      ageEl.textContent = `${est.age} years, non-smoker`;
      annualEl.textContent = `${Store.formatBDT(Math.round((est.monthly * 12 * freq.factor) / 10) * 10)} (save 4.5%)`;
      ctaEl.href = `${BASE}pages/calculator.html?plan=${encodeURIComponent(plan.id)}&age=${age}&coverage=${coverage}`;
      setRangeFill(ageInput);
      setRangeFill(coverageInput);
    }

    planSelect.addEventListener('change', () => {
      syncPlan(false);
      update();
    });
    ageInput.addEventListener('input', update);
    coverageInput.addEventListener('input', update);

    syncPlan(false);
    update();
  }

  function renderRewardsCard() {
    const mount = $('#home-rewards');
    if (!mount) return;
    const rewards = Store.state.rewards['u-1001'] || { points: 1240, level: 'Silver Saver', streak: 4, quizzesTaken: 6, badges: [] };
    const badges = (rewards.badges || []).slice(0, 4);
    mount.innerHTML = `
      <div class="rewards-card__top">
        <span>${UI.icon('award')} Rewards snapshot</span>
        <span class="avatar avatar--gold">${esc(Store.initials('Ayesha Rahman'))}</span>
      </div>
      <div class="reward-points">${Number(rewards.points).toLocaleString('en-IN')}<span>points</span></div>
      <div class="reward-grid">
        <div class="reward-stat"><strong>${esc(rewards.level || 'New learner')}</strong><span>Current level</span></div>
        <div class="reward-stat"><strong>${Number(rewards.streak) || 0} weeks</strong><span>Learning streak</span></div>
        <div class="reward-stat"><strong>${Number(rewards.quizzesTaken) || 0}</strong><span>Quizzes done</span></div>
      </div>
      <p class="badge-label">Badges collected</p>
      <div class="badge-row">
        ${badges.length ? badges.map((badge) => `<span class="badge-chip">${UI.icon('sparkles')} ${esc(badge)}</span>`).join('') : '<span class="badge-chip">' + UI.icon('sparkles') + ' Your first badge is waiting</span>'}
      </div>`;
  }

  function renderTestimonials() {
    const mount = $('#home-testimonials');
    if (!mount) return;
    mount.innerHTML = DATA.testimonials
      .map(
        (item) => `
        <figure class="quote-card">
          <div class="quote-stars" aria-label="5 out of 5 stars">
            ${Array.from({ length: 5 }).map(() => UI.icon('star')).join('')}
          </div>
          <blockquote>“${esc(item.quote)}”</blockquote>
          <figcaption class="quote-author">
            <span class="avatar avatar--gold">${esc(item.initials)}</span>
            <div><strong>${esc(item.name)}</strong><span>${esc(item.role)} · ${esc(item.plan)}</span></div>
          </figcaption>
        </figure>`
      )
      .join('');
  }

  function renderFaq() {
    const mount = $('#home-faq');
    if (!mount) return;
    mount.innerHTML = DATA.faqs
      .slice(0, 4)
      .map(
        (item, index) => `
        <details class="faq-item"${index === 0 ? ' open' : ''}>
          <summary>${esc(item.q)}</summary>
          <div class="faq-answer">${esc(item.a)}</div>
        </details>`
      )
      .join('');
  }

  function init() {
    renderFeaturedPlans();
    initMiniCalculator();
    renderRewardsCard();
    renderTestimonials();
    renderFaq();

    // Re-render dynamic bits if demo data is reset or plans change.
    window.addEventListener('nirbhar:state', () => {
      renderRewardsCard();
    });
    $$('.js-year').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

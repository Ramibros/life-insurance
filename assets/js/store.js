/* ============================================================
   NIRBHAR — Shared prototype store
   A small localStorage-backed mock database + helpers.
   PROTOTYPE ONLY: passwords and payments are not secure.
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.NIRBHAR_DATA;
  const STATE_KEY = 'nirbhar_state_v1';
  const COMPARE_KEY = 'nirbhar_compare_v1';
  const PENDING_KEY = 'nirbhar_pending_registration_v1';
  const OTP_CODE = '123456';

  const memory = { local: {}, session: {} };

  function readRaw(storage, key) {
    try {
      return storage.getItem(key);
    } catch (err) {
      return memory[storage === window.localStorage ? 'local' : 'session'][key] || null;
    }
  }

  function writeRaw(storage, key, value) {
    try {
      storage.setItem(key, value);
    } catch (err) {
      memory[storage === window.localStorage ? 'local' : 'session'][key] = value;
    }
  }

  function removeRaw(storage, key) {
    try {
      storage.removeItem(key);
    } catch (err) {
      delete memory[storage === window.localStorage ? 'local' : 'session'][key];
    }
  }

  const local = {
    get: (key) => readRaw(window.localStorage, key),
    set: (key, value) => writeRaw(window.localStorage, key, value),
    remove: (key) => removeRaw(window.localStorage, key)
  };

  const session = {
    get: (key) => readRaw(window.sessionStorage, key),
    set: (key, value) => writeRaw(window.sessionStorage, key, value),
    remove: (key) => removeRaw(window.sessionStorage, key)
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function emit() {
    window.dispatchEvent(new CustomEvent('nirbhar:state'));
  }

  function freshState() {
    return clone(DATA.seedState);
  }

  function loadState() {
    const raw = local.get(STATE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && Array.isArray(parsed.users) && Array.isArray(parsed.plans)) {
          return parsed;
        }
      } catch (err) {
        /* corrupted storage — rebuild from seed */
      }
    }
    const fresh = freshState();
    local.set(STATE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  let state = loadState();

  function persist() {
    local.set(STATE_KEY, JSON.stringify(state));
    emit();
  }

  function nextId(prefix, list, pad) {
    const year = new Date().getFullYear();
    const highest = (list || []).reduce((max, item) => {
      const match = String(item.id || '').match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1000);
    const next = String(highest + 1).padStart(pad || 4, '0');
    return `${prefix}-${year}-${next}`;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function findPlan(id) {
    return state.plans.find((plan) => plan.id === id) || DATA.plans.find((plan) => plan.id === id) || null;
  }

  function accountFromSession() {
    if (!state.session) return null;
    if (state.session.role === 'admin') {
      return state.admins.find((admin) => admin.id === state.session.userId) || null;
    }
    return state.users.find((user) => user.id === state.session.userId) || null;
  }

  function addNotification(userId, title, body, type) {
    state.notifications.unshift({
      id: nextId('NTF', state.notifications, 4),
      userId,
      title,
      body,
      date: new Date().toISOString(),
      read: false,
      type: type || 'general'
    });
  }

  function ensureRewards(userId) {
    if (!state.rewards[userId]) {
      state.rewards[userId] = {
        points: 0,
        level: 'New learner',
        streak: 1,
        quizzesTaken: 0,
        badges: [],
        history: []
      };
    }
    return state.rewards[userId];
  }

  function formatBDT(value, options) {
    const amount = Number(value) || 0;
    if (options && options.compact) {
      if (amount >= 10000000) {
        const crore = amount / 10000000;
        return `৳${crore.toFixed(Number.isInteger(crore) ? 0 : 2).replace(/\.00$/, '')} Cr`;
      }
      if (amount >= 100000) {
        const lakh = amount / 100000;
        return `৳${lakh.toFixed(Number.isInteger(lakh) ? 0 : 2).replace(/\.00$/, '')} L`;
      }
    }
    return `৳${Math.round(amount).toLocaleString('en-IN')}`;
  }

  function formatDate(value, options) {
    if (!value) return '—';
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const opts = options || { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', opts);
  }

  function formatDateTime(value) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return `${formatDate(date)}, ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  }

  function initials(name) {
    return String(name || 'Guest')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  function addMonths(isoDate, months) {
    const base = isoDate ? new Date(isoDate) : new Date();
    const day = base.getDate();
    const next = new Date(base.getFullYear(), base.getMonth() + months, 1);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(day, lastDay));
    return next.toISOString().slice(0, 10);
  }

  function parseAmount(value) {
    const number = Number(String(value == null ? '' : value).replace(/[^0-9.-]/g, ''));
    return Number.isFinite(number) ? number : 0;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  const FREQUENCIES = {
    monthly: { periods: 1, factor: 1, label: 'month', suffix: '/month' },
    quarterly: { periods: 3, factor: 1.015, label: 'quarter', suffix: '/quarter' },
    half_yearly: { periods: 6, factor: 1.025, label: '6 months', suffix: '/6 months' },
    yearly: { periods: 12, factor: 0.955, label: 'year', suffix: '/year' }
  };

  function calculatePremium(planOrId, options) {
    const plan = typeof planOrId === 'string' ? findPlan(planOrId) : planOrId;
    if (!plan) return null;
    const opts = options || {};
    const age = clamp(Math.round(Number(opts.age) || 30), plan.minAge, plan.maxAge);
    const coverage = clamp(Number(opts.coverage) || plan.defaultCoverage, plan.minCoverage, plan.maxCoverage);
    const allowedTerms = plan.termOptions || [plan.defaultTerm || 20];
    const requestedTerm = Number(opts.term) || plan.defaultTerm || allowedTerms[0];
    const term = allowedTerms.includes(requestedTerm) ? requestedTerm : allowedTerms[0];
    const smoker = Boolean(opts.smoker);
    const frequency = FREQUENCIES[opts.frequency] ? opts.frequency : 'monthly';
    const freq = FREQUENCIES[frequency];

    const base = (Number(plan.rate) * coverage) / 100000;
    const ageFactor = age <= 25 ? 1 - (25 - age) * 0.012 : 1 + (age - 25) * 0.03;
    const termFactor = 0.85 + (term / 20) * 0.15;
    const smokerFactor = smoker ? 1.28 : 1;
    const monthlyRaw = base * ageFactor * termFactor * smokerFactor;
    const monthly = Math.max(500, Math.round(monthlyRaw / 10) * 10);
    const perPeriod = Math.max(500, Math.round((monthly * freq.periods * freq.factor) / 10) * 10);
    const annual = Math.max(500, Math.round((monthly * 12 * FREQUENCIES.yearly.factor) / 10) * 10);

    return {
      planId: plan.id,
      plan,
      age,
      coverage,
      term,
      smoker,
      frequency,
      periodLabel: freq.label,
      suffix: freq.suffix,
      monthly,
      perPeriod,
      annual,
      breakdown: { base, ageFactor, termFactor, smokerFactor, frequencyFactor: freq.factor }
    };
  }

  const Store = {
    OTP_CODE,

    get state() {
      return state;
    },

    persist,
    resetDemo() {
      state = freshState();
      local.remove(COMPARE_KEY);
      session.remove(PENDING_KEY);
      persist();
    },

    /* ---------- auth ---------- */
    currentUser() {
      return accountFromSession();
    },

    role() {
      return state.session ? state.session.role : null;
    },

    hasRole(role) {
      const current = Store.role();
      if (!current) return false;
      return role === 'customer' ? current === 'customer' || current === 'admin' : current === role;
    },

    login(email, password) {
      const normalized = normalizeEmail(email);
      const user = state.users.find((item) => normalizeEmail(item.email) === normalized);
      if (!user) return { ok: false, message: 'We could not find an account with that email.' };
      if (user.password !== String(password || '')) return { ok: false, message: 'That password does not match our records.' };
      if (user.status !== 'Active') return { ok: false, message: 'This account is inactive. Please contact support.' };
      state.session = { role: 'customer', userId: user.id };
      persist();
      return { ok: true, user };
    },

    loginAdmin(email, password) {
      const normalized = normalizeEmail(email);
      const admin = state.admins.find((item) => normalizeEmail(item.email) === normalized);
      if (!admin) return { ok: false, message: 'No administrator account uses that email.' };
      if (admin.password !== String(password || '')) return { ok: false, message: 'Incorrect administrator password.' };
      state.session = { role: 'admin', userId: admin.id };
      persist();
      return { ok: true, user: admin };
    },

    logout() {
      state.session = null;
      persist();
    },

    /* ---------- registration ---------- */
    startRegistration(payload) {
      const email = normalizeEmail(payload.email);
      if (state.users.some((user) => normalizeEmail(user.email) === email) || state.admins.some((admin) => normalizeEmail(admin.email) === email)) {
        return { ok: false, message: 'An account already exists with this email. Try signing in instead.' };
      }
      const pending = {
        name: String(payload.name || '').trim(),
        email,
        phone: String(payload.phone || '').trim(),
        password: String(payload.password || ''),
        startedAt: new Date().toISOString()
      };
      session.set(PENDING_KEY, JSON.stringify(pending));
      return { ok: true };
    },

    getPendingRegistration() {
      try {
        return JSON.parse(session.get(PENDING_KEY) || 'null');
      } catch (err) {
        return null;
      }
    },

    clearPendingRegistration() {
      session.remove(PENDING_KEY);
    },

    completeRegistration(code) {
      if (String(code || '').trim() !== OTP_CODE) {
        return { ok: false, message: 'That code is not correct. Use 123456 for this prototype.' };
      }
      const pending = Store.getPendingRegistration();
      if (!pending) return { ok: false, message: 'Your registration expired. Please start again.' };
      if (state.users.some((user) => normalizeEmail(user.email) === pending.email)) {
        Store.clearPendingRegistration();
        return { ok: false, message: 'An account already exists with this email. Please sign in.' };
      }
      const user = {
        id: `u-${Date.now()}`,
        role: 'customer',
        name: pending.name,
        email: pending.email,
        phone: pending.phone,
        password: pending.password,
        dob: '',
        gender: '',
        occupation: '',
        monthlyIncome: 0,
        address: '',
        division: '',
        nid: '',
        nominee: { name: '', relation: '', phone: '', share: 100 },
        status: 'Active',
        joinedAt: new Date().toISOString().slice(0, 10)
      };
      state.users.push(user);
      ensureRewards(user.id);
      addNotification(user.id, 'Welcome to NIRBHAR', 'Your account is ready. Explore plans, estimate your premium and apply when you feel ready.', 'general');
      state.session = { role: 'customer', userId: user.id };
      session.remove(PENDING_KEY);
      persist();
      return { ok: true, user };
    },

    resetPassword(email, newPassword) {
      const normalized = normalizeEmail(email);
      const user = state.users.find((item) => normalizeEmail(item.email) === normalized);
      if (!user) return { ok: false, message: 'No customer account uses that email.' };
      if (String(newPassword || '').length < 8) return { ok: false, message: 'Use at least 8 characters for your new password.' };
      user.password = String(newPassword);
      persist();
      return { ok: true };
    },

    updateCurrentUser(patch) {
      const current = Store.currentUser();
      if (!current) return { ok: false, message: 'Please sign in first.' };
      Object.assign(current, patch);
      persist();
      return { ok: true, user: current };
    },

    /* ---------- helpers ---------- */
    getPlan: findPlan,

    getUser(id) {
      return state.users.find((user) => user.id === id) || null;
    },

    getPolicies(userId) {
      return state.policies.filter((policy) => policy.userId === userId);
    },

    getPayments(userId) {
      return state.payments
        .filter((payment) => payment.userId === userId)
        .slice()
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    getClaims(userId) {
      return state.claims
        .filter((claim) => claim.userId === userId)
        .slice()
        .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    },

    getApplications(userId) {
      return state.applications
        .filter((application) => application.userId === userId)
        .slice()
        .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    },

    getNotifications(userId) {
      return state.notifications
        .filter((note) => note.userId === userId)
        .slice()
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    getRewards(userId) {
      return state.rewards[userId] || null;
    },

    ensureRewards,

    /* ---------- customer actions (prototype) ---------- */
    addApplication(payload) {
      const user = Store.currentUser();
      if (!user || user.role !== 'customer') return { ok: false, message: 'Please sign in as a customer.' };
      const application = {
        id: nextId('APP', state.applications, 4),
        userId: user.id,
        planId: payload.planId,
        planName: payload.planName || (findPlan(payload.planId) || {}).name || 'Insurance plan',
        coverage: Number(payload.coverage) || 0,
        term: Number(payload.term) || 20,
        monthlyPremium: Number(payload.monthlyPremium) || 0,
        status: 'Submitted',
        submittedAt: new Date().toISOString(),
        documents: payload.documents || [],
        nominee: payload.nominee || clone(user.nominee || {}),
        health: payload.health || {},
        note: ''
      };
      state.applications.unshift(application);
      addNotification(user.id, 'Application submitted', `${application.id} for ${application.planName} has been received and is waiting for review.`, 'application');
      persist();
      return { ok: true, application };
    },

    addClaim(payload) {
      const user = Store.currentUser();
      if (!user || user.role !== 'customer') return { ok: false, message: 'Please sign in as a customer.' };
      const claim = {
        id: nextId('CLM', state.claims, 4),
        userId: user.id,
        policyId: payload.policyId,
        policyName: payload.policyName || '',
        type: payload.type || 'Hospitalisation',
        amount: Number(payload.amount) || 0,
        status: 'Submitted',
        submittedAt: new Date().toISOString(),
        incidentDate: payload.incidentDate || '',
        description: payload.description || '',
        documents: payload.documents || [],
        timeline: [
          { label: 'Claim submitted', date: formatDate(new Date()), done: true, current: true },
          { label: 'Documents verified', date: 'Pending', done: false },
          { label: 'Medical review', date: 'Pending', done: false },
          { label: 'Decision & settlement', date: 'Pending', done: false }
        ],
        note: ''
      };
      state.claims.unshift(claim);
      addNotification(user.id, 'Claim submitted', `${claim.id} has been received. We will verify your documents within 2 working days.`, 'claim');
      persist();
      return { ok: true, claim };
    },

    addPayment(payload) {
      const user = Store.currentUser();
      if (!user || user.role !== 'customer') return { ok: false, message: 'Please sign in as a customer.' };
      const policy = state.policies.find((item) => item.id === payload.policyId && item.userId === user.id);
      if (!policy) return { ok: false, message: 'That policy could not be found.' };
      const amount = Number(payload.amount) || policy.monthlyPremium;
      const now = new Date();
      const payment = {
        id: nextId('PAY', state.payments, 5),
        userId: user.id,
        policyId: policy.id,
        policyName: policy.planName,
        planId: policy.planId,
        amount,
        method: payload.method || 'bKash',
        status: 'Paid',
        date: now.toISOString(),
        receiptNo: `RCPT-${String(Date.now()).slice(-5)}`,
        period: now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
      };
      state.payments.unshift(payment);
      policy.nextDueDate = addMonths(policy.nextDueDate, 1);
      policy.paidToDate = (Number(policy.paidToDate) || 0) + amount;
      policy.status = 'Active';
      addNotification(user.id, 'Payment received', `We received ${formatBDT(amount)} for ${policy.planName}. Receipt ${payment.receiptNo} is ready.`, 'payment');
      persist();
      return { ok: true, payment };
    },

    addQuizResult(result) {
      const user = Store.currentUser();
      if (!user || user.role !== 'customer') return { ok: false, message: 'Please sign in as a customer.' };
      const rewards = ensureRewards(user.id);
      const points = Math.max(0, Number(result.points) || 0);
      rewards.points += points;
      rewards.quizzesTaken += 1;
      rewards.history.unshift({
        date: new Date().toISOString().slice(0, 10),
        title: `Completed: ${result.title || 'Insurance basics quiz'} (${result.score}/${result.total})`,
        points
      });
      if (rewards.quizzesTaken >= 1 && !rewards.badges.includes('First quiz')) rewards.badges.push('First quiz');
      if (Number(result.score) === Number(result.total) && !rewards.badges.includes('Perfect score')) rewards.badges.push('Perfect score');
      rewards.level = rewards.points >= 2000 ? 'Gold Guardian' : rewards.points >= 1000 ? 'Silver Saver' : rewards.points >= 400 ? 'Bronze Learner' : 'New learner';
      persist();
      return { ok: true, rewards };
    },

    /* ---------- compare shortlist ---------- */
    getCompare() {
      try {
        const ids = JSON.parse(local.get(COMPARE_KEY) || '[]');
        return Array.isArray(ids) ? ids.filter((id) => Boolean(findPlan(id))) : [];
      } catch (err) {
        return [];
      }
    },

    setCompare(ids) {
      local.set(COMPARE_KEY, JSON.stringify((ids || []).slice(0, 3)));
      emit();
    },

    /* ---------- formatting ---------- */
    formatBDT,
    formatDate,
    formatDateTime,
    initials,
    escapeHTML,
    addMonths,
    parseAmount,
    calculatePremium,
    FREQUENCIES,

    /* ---------- guard pages with data-requires="customer|admin" ---------- */
    guard() {
      const body = document.body;
      const required = body && body.getAttribute('data-requires');
      if (!required) return true;
      if (Store.hasRole(required)) {
        body.classList.add('is-authorized');
        return true;
      }
      const base = body.getAttribute('data-base') || '';
      const target = required === 'admin' ? `${base}pages/admin/login.html` : `${base}pages/login.html`;
      window.location.replace(target);
      return false;
    }
  };

  window.NirbharStore = Store;
})();

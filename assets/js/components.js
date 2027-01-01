/* ============================================================
   NIRBHAR — Shared layout components
   Injects header, footer, admin portal chrome, icons and toasts.
   ============================================================ */
(function () {
  'use strict';

  const Store = window.NirbharStore;

  const ICONS = {
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    umbrella: '<path d="M12 3v2M4 12a8 8 0 0116 0H4z"/><path d="M12 12v6.5a2.5 2.5 0 004.9.8"/>',
    heart: '<path d="M20.8 5.9a5.2 5.2 0 00-7.4 0L12 7.3l-1.4-1.4a5.2 5.2 0 10-7.4 7.4L12 22l8.8-8.7a5.2 5.2 0 000-7.4z"/>',
    wallet: '<path d="M3 7.5A2.5 2.5 0 015.5 5H18a2 2 0 012 2v1"/><path d="M3 7.5V18a2 2 0 002 2h14a2 2 0 002-2v-2"/><path d="M21 10h-5a3 3 0 000 6h5v-6z"/><circle cx="16.5" cy="13" r=".8" fill="currentColor" stroke="none"/>',
    activity: '<path d="M3 12h4l2.5-7 5 14L17 12h4"/>',
    graduation: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6 11.8V16c1.5 2 3.7 3 6 3s4.5-1 6-3v-4.2"/><path d="M21.5 9.5V15"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17L17 7M9 7h8v8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0115 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 5.2a3.5 3.5 0 010 6.6M18 14.5a6 6 0 013.5 5.5"/>',
    logout: '<path d="M10 5H6a2 2 0 00-2 2v10a2 2 0 002 2h4"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    'chevron-down': '<path d="M6 9l6 6 6-6"/>',
    'chevron-right': '<path d="M9 6l6 6-6 6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a13 13 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7 2 2 0 016.5 3.5z"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    star: '<path d="M12 3.5l2.7 5.4 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6-4.3-4.2 6-.9L12 3.5z"/>',
    sparkles: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14zM5 14l.7 1.8L7.5 16.5l-1.8.7L5 19l-.7-1.8-1.8-.7 1.8-.7L5 14z"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h4M16 18h.01"/>',
    compare: '<path d="M4 5h6v14H4zM14 5h6v14h-6zM10 9h4M10 15h4"/>',
    chat: '<path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H9l-5 4V6a1 1 0 011-1z"/><path d="M8 10h8M8 13h5"/>',
    file: '<path d="M7 3h7l5 5v13H7a2 2 0 01-2-2V5a2 2 0 012-2z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/>',
    upload: '<path d="M12 16V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4 16v2.5A2.5 2.5 0 006.5 21h11a2.5 2.5 0 002.5-2.5V16"/>',
    download: '<path d="M12 4v12M7.5 11.5L12 16l4.5-4.5"/><path d="M4 17v1.5A2.5 2.5 0 006.5 21h11a2.5 2.5 0 002.5-2.5V17"/>',
    receipt: '<path d="M6 3h12v18l-2.2-1.5L13.5 21 12 19.5 10.5 21l-2.3-1.5L6 21V3z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    alert: '<path d="M12 3.5l9.5 16.5h-19L12 3.5z"/><path d="M12 9v4.5M12 16.5h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    'credit-card': '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    smartphone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    landmark: '<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3l9-5z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4l11-11a2.8 2.8 0 00-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15L6 16z"/><path d="M10 20a2.2 2.2 0 004 0"/>',
    quote: '<path d="M9.5 6C6 7.5 4 10.3 4 14.2V18h6v-6H7c.1-1.7 1-3 2.5-3.8V6zM19.5 6C16 7.5 14 10.3 14 14.2V18h6v-6h-3c.1-1.7 1-3 2.5-3.8V6z"/>',
    'shield-check': '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    'rotate-ccw': '<path d="M4 4v6h6"/><path d="M5.5 15a8 8 0 101.2-8.5L4 10"/>',
    'external-link': '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h5"/>',
    send: '<path d="M21 3L10.5 13.5M21 3l-6.5 18-4-8.5L2 8.5 21 3z"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.8L7 21l5-2.7L17 21l-1.5-7.2"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 6.1A10.4 10.4 0 0112 6c6 0 9.5 6 9.5 6a17.6 17.6 0 01-3.2 3.9M6.2 6.9A16.8 16.8 0 002.5 12S6 18 12 18c1.4 0 2.7-.3 3.9-.8"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/>'
  };

  function icon(name, className) {
    const body = ICONS[name] || ICONS.info;
    return `<svg class="icon${className ? ` ${className}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  const BRAND_MARK = `<svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><rect width="44" height="44" rx="14" fill="#E3A33B"/><path d="M22 8l11 4.5v9.2c0 6.7-4.4 12.1-11 14.8-6.6-2.7-11-8.1-11-14.8v-9.2L22 8z" fill="#0B342B"/><path d="M17.5 21.8l3.2 3.2 6-6.4" stroke="#F7E5C5" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const NAV = [
    { key: 'plans', label: 'Plans', href: 'pages/plans.html' },
    { key: 'compare', label: 'Compare', href: 'pages/compare.html' },
    { key: 'calculator', label: 'Calculator', href: 'pages/calculator.html' },
    { key: 'about', label: 'About & FAQ', href: 'pages/about.html' },
    { key: 'chat', label: 'Support', href: 'pages/chat.html' }
  ];

  const ADMIN_NAV = [
    { key: 'overview', label: 'Overview', href: 'pages/admin/index.html', icon: 'grid' },
    { key: 'plans', label: 'Insurance plans', href: 'pages/admin/plans.html', icon: 'shield' },
    { key: 'customers', label: 'Customers', href: 'pages/admin/customers.html', icon: 'users' },
    { key: 'applications', label: 'Applications', href: 'pages/admin/applications.html', icon: 'file' },
    { key: 'claims', label: 'Claims', href: 'pages/admin/claims.html', icon: 'clipboard' },
    { key: 'reports', label: 'Reports', href: 'pages/admin/reports.html', icon: 'chart' }
  ];

  const BASE = document.body ? document.body.getAttribute('data-base') || '' : '';
  const PAGE = document.body ? document.body.getAttribute('data-page') || '' : '';

  const href = (path) => `${BASE}${path}`;
  const pageHref = (slug) => href(`pages/${slug}.html`);
  const adminHref = (slug) => href(`pages/admin/${slug}.html`);

  let toastRoot = null;

  function ensureToastRoot() {
    if (document.getElementById('toast-root')) {
      toastRoot = document.getElementById('toast-root');
      return toastRoot;
    }
    toastRoot = document.createElement('div');
    toastRoot.id = 'toast-root';
    toastRoot.className = 'toast-root';
    toastRoot.setAttribute('aria-live', 'polite');
    toastRoot.setAttribute('aria-atomic', 'true');
    document.body.appendChild(toastRoot);
    return toastRoot;
  }

  function toast(message, type, timeout) {
    ensureToastRoot();
    const kind = type || 'success';
    const iconName = kind === 'error' ? 'alert' : kind === 'warning' ? 'alert' : kind === 'info' ? 'info' : 'check-circle';
    const node = document.createElement('div');
    node.className = `toast toast--${kind}`;
    node.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    node.innerHTML = `<span class="toast__icon">${icon(iconName)}</span><span class="toast__msg">${Store.escapeHTML(message)}</span><button class="toast__close" type="button" aria-label="Dismiss notification" data-toast-close>${icon('x')}</button>`;
    toastRoot.appendChild(node);
    const remove = () => {
      if (!node.isConnected) return;
      node.classList.add('is-leaving');
      window.setTimeout(() => node.remove(), 220);
    };
    const timer = window.setTimeout(remove, timeout || (kind === 'error' ? 6000 : 4200));
    node.addEventListener('click', (event) => {
      if (event.target.closest('[data-toast-close]')) {
        window.clearTimeout(timer);
        remove();
      }
    });
  }

  function statusTone(status) {
    const value = String(status || '').toLowerCase();
    if (['paid', 'approved', 'active', 'settled', 'published', 'verified'].includes(value)) return 'success';
    if (['submitted', 'under review', 'in review', 'pending', 'processing'].includes(value)) return 'info';
    if (['action required', 'additional info needed', 'lapsed'].includes(value)) return 'warning';
    if (['rejected', 'failed', 'inactive', 'retired'].includes(value)) return 'danger';
    return 'neutral';
  }

  function statusBadge(status) {
    return `<span class="status status--${statusTone(status)}">${Store.escapeHTML(status || 'Unknown')}</span>`;
  }

  function authArea(role, user, mobile) {
    if (!user) {
      return `
        <a class="btn btn--ghost btn--sm" href="${pageHref('login')}">Sign in</a>
        <a class="btn btn--primary btn--sm" href="${pageHref('register')}">Get covered ${icon('arrow-right')}</a>`;
    }
    const dashboard = role === 'admin' ? adminHref('index') : pageHref('dashboard');
    const dashboardLabel = role === 'admin' ? 'Admin console' : 'My dashboard';
    if (mobile) {
      return `
        <a class="btn btn--dark btn--block" href="${dashboard}">${dashboardLabel}</a>
        <button class="btn btn--outline btn--block" type="button" data-logout>${icon('logout')} Sign out</button>`;
    }
    return `
      <a class="btn btn--dark btn--sm" href="${dashboard}">${dashboardLabel}</a>
      <div class="account">
        <button class="account-btn" type="button" data-account-toggle aria-haspopup="true" aria-expanded="false">
          <span class="avatar avatar--sm">${Store.escapeHTML(Store.initials(user.name))}</span>
          <span class="account-name">${Store.escapeHTML(String(user.name).split(' ')[0])}</span>
          ${icon('chevron-down')}
        </button>
        <div class="account-menu" hidden>
          <div class="account-menu__head">
            <span class="avatar">${Store.escapeHTML(Store.initials(user.name))}</span>
            <div>
              <strong>${Store.escapeHTML(user.name)}</strong>
              <span>${Store.escapeHTML(user.email)}</span>
            </div>
          </div>
          <div class="account-menu__links">
            ${role === 'admin' ? `<a href="${adminHref('index')}">${icon('grid')} Admin overview</a><a href="${adminHref('reports')}">${icon('chart')} Reports</a>` : `<a href="${pageHref('dashboard')}">${icon('grid')} Dashboard</a><a href="${pageHref('profile')}">${icon('user')} My profile</a><a href="${pageHref('policies')}">${icon('shield')} My policies</a>`}
            <a href="${href('index.html')}">${icon('external-link')} Public website</a>
          </div>
          <button class="account-menu__logout" type="button" data-logout>${icon('logout')} Sign out</button>
        </div>
      </div>`;
  }

  function renderHeader() {
    const mount = document.getElementById('site-header');
    if (!mount) return;
    const user = Store.currentUser();
    const role = Store.role();
    const nav = NAV.map((item) => {
      const active = PAGE === item.key ? ' is-active' : '';
      const current = PAGE === item.key ? ' aria-current="page"' : '';
      return `<a class="nav-link${active}" href="${href(item.href)}"${current}>${item.label}</a>`;
    }).join('');

    mount.innerHTML = `
      <div class="announce-bar">
        <div class="container announce-inner">
          <span>${icon('sparkles')} A clearer way to protect your family — estimate your premium in under 2 minutes.</span>
          <a href="${pageHref('calculator')}">Try the calculator ${icon('arrow-right')}</a>
        </div>
      </div>
      <header class="site-header" id="site-header-el">
        <div class="container header-inner">
          <a class="brand" href="${href('index.html')}" aria-label="NIRBHAR — home">
            ${BRAND_MARK}
            <span class="brand-text"><strong>NIRBHAR</strong><small>Your Future, Our responsibility</small></span>
          </a>
          <nav class="main-nav" aria-label="Primary navigation">${nav}</nav>
          <div class="header-actions">
            ${authArea(role, user, false)}
            <button class="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav" data-nav-toggle>
              <span class="nav-toggle__open">${icon('menu')}</span>
              <span class="nav-toggle__close">${icon('x')}</span>
            </button>
          </div>
        </div>
        <div class="mobile-nav" id="mobile-nav" hidden>
          <div class="container">
            <nav class="mobile-nav__links" aria-label="Mobile navigation">${nav}</nav>
            <div class="mobile-nav__actions">
              <a class="btn btn--outline btn--block" href="${pageHref('chat')}">${icon('chat')} Chat with support</a>
              ${authArea(role, user, true)}
            </div>
          </div>
        </div>
      </header>`;
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;
    const brand = (window.NIRBHAR_DATA && window.NIRBHAR_DATA.brand) || {};
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand brand--light" href="${href('index.html')}" aria-label="NIRBHAR — home">
                ${BRAND_MARK}
                <span class="brand-text"><strong>NIRBHAR</strong><small>Your Future, Our responsibility</small></span>
              </a>
              <p>Life insurance without the maze. Compare plans, understand your cover and protect the people who matter — all in one calm place.</p>
              <div class="footer-contact">
                <a href="tel:+8801700000000">${icon('phone')} ${Store.escapeHTML(brand.phone || '')}</a>
                <a href="mailto:${Store.escapeHTML(brand.email || '')}">${icon('mail')} ${Store.escapeHTML(brand.email || '')}</a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Explore</h4>
              <a href="${pageHref('plans')}">Insurance plans</a>
              <a href="${pageHref('compare')}">Compare plans</a>
              <a href="${pageHref('calculator')}">Premium calculator</a>
              <a href="${pageHref('quiz')}">Quiz &amp; rewards</a>
            </div>
            <div class="footer-col">
              <h4>Company</h4>
              <a href="${pageHref('about')}">About &amp; FAQ</a>
              <a href="${pageHref('chat')}">Support chat</a>
              <a href="${pageHref('login')}">Customer sign in</a>
              <a href="${adminHref('index')}">Admin portal</a>
            </div>
            <div class="footer-col footer-col--contact">
              <h4>Visit us</h4>
              <p>${icon('pin')} ${Store.escapeHTML(brand.address || '')}</p>
              <p>${icon('clock')} Sun–Thu, 9:00 am – 6:00 pm</p>
              <a class="footer-demo-link" href="${pageHref('register')}">New here? Create an account ${icon('arrow-right')}</a>
            </div>
          </div>
          <div class="footer-bottom">
            <p>© 2026 NIRBHAR. Academic prototype for a university group project — not a licensed insurer. All plans, people and payments shown are fictional.</p>
            <button class="footer-reset" type="button" data-reset-demo title="Restore the original demo data">${icon('rotate-ccw')} Reset demo data</button>
          </div>
        </div>
      </footer>`;
  }

  function renderAdminPortal() {
    if (document.body.getAttribute('data-portal') !== 'admin') return;
    const sidebar = document.getElementById('portal-sidebar');
    const topbar = document.getElementById('portal-topbar');
    if (!sidebar || !topbar) return;
    const adminKey = document.body.getAttribute('data-admin') || 'overview';
    const title = document.body.getAttribute('data-title') || 'Admin console';
    const user = Store.currentUser();
    const nav = ADMIN_NAV.map((item) => `
      <a class="portal-nav__link${adminKey === item.key ? ' is-active' : ''}" href="${href(item.href)}"${adminKey === item.key ? ' aria-current="page"' : ''}>
        ${icon(item.icon)}<span>${item.label}</span>
      </a>`).join('');

    sidebar.innerHTML = `
      <div class="portal-sidebar__head">
        <a class="brand brand--light" href="${adminHref('index')}" aria-label="NIRBHAR admin — overview">
          ${BRAND_MARK}
          <span class="brand-text"><strong>NIRBHAR</strong><small>Admin console</small></span>
        </a>
        <button class="portal-close" type="button" aria-label="Close admin navigation" data-portal-toggle>${icon('x')}</button>
      </div>
      <p class="portal-sidebar__label">Workspace</p>
      <nav class="portal-nav" aria-label="Admin navigation">${nav}</nav>
      <div class="portal-sidebar__foot">
        <a class="portal-public-link" href="${href('index.html')}">${icon('external-link')} View public website</a>
        <div class="portal-user">
          <span class="avatar avatar--sm">${Store.escapeHTML(Store.initials(user ? user.name : 'Admin'))}</span>
          <div><strong>${Store.escapeHTML(user ? user.name : 'Administrator')}</strong><span>Administrator</span></div>
          <button type="button" class="icon-btn icon-btn--dark" data-logout aria-label="Sign out" title="Sign out">${icon('logout')}</button>
        </div>
      </div>`;

    topbar.innerHTML = `
      <button class="portal-toggle" type="button" aria-label="Open admin navigation" aria-expanded="false" data-portal-toggle>${icon('menu')}</button>
      <div class="portal-topbar__title">
        <span>Admin console</span>
        <h1>${Store.escapeHTML(title)}</h1>
      </div>
      <div class="portal-topbar__actions">
        <a class="btn btn--ghost btn--sm portal-public-btn" href="${href('index.html')}">${icon('external-link')} Public site</a>
        <span class="portal-topbar__user"><span class="avatar avatar--sm">${Store.escapeHTML(Store.initials(user ? user.name : 'Admin'))}</span><span>${Store.escapeHTML(user ? user.name : 'Administrator')}</span></span>
      </div>`;
  }

  function closeAccountMenus(except) {
    document.querySelectorAll('.account-menu').forEach((menu) => {
      if (menu !== except) {
        menu.hidden = true;
        const btn = menu.parentElement && menu.parentElement.querySelector('[data-account-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function closeMobileNav() {
    const nav = document.getElementById('mobile-nav');
    const toggle = document.querySelector('[data-nav-toggle]');
    if (nav) nav.hidden = true;
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      const header = toggle.closest('.site-header');
      if (header) header.classList.remove('is-open');
    }
  }

  function handleClick(event) {
    const accountBtn = event.target.closest('[data-account-toggle]');
    if (accountBtn) {
      event.stopPropagation();
      const menu = accountBtn.parentElement.querySelector('.account-menu');
      if (!menu) return;
      const willOpen = menu.hidden;
      closeAccountMenus(menu);
      menu.hidden = !willOpen;
      accountBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      return;
    }

    const navToggle = event.target.closest('[data-nav-toggle]');
    if (navToggle) {
      const nav = document.getElementById('mobile-nav');
      const header = navToggle.closest('.site-header');
      if (!nav) return;
      const willOpen = nav.hidden;
      nav.hidden = !willOpen;
      navToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (header) header.classList.toggle('is-open', willOpen);
      return;
    }

    const portalToggle = event.target.closest('[data-portal-toggle]');
    if (portalToggle) {
      const shell = document.querySelector('.portal-shell');
      if (!shell) return;
      const open = shell.classList.toggle('is-sidebar-open');
      const btn = shell.querySelector('.portal-toggle');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }

    const openShell = document.querySelector('.portal-shell.is-sidebar-open');
    if (openShell && !event.target.closest('.portal-sidebar')) {
      openShell.classList.remove('is-sidebar-open');
      const toggleBtn = openShell.querySelector('.portal-toggle');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }

    const logoutBtn = event.target.closest('[data-logout]');
    if (logoutBtn) {
      event.preventDefault();
      closeAccountMenus();
      Store.logout();
      const required = document.body.getAttribute('data-requires');
      if (required) {
        window.setTimeout(() => Store.guard(), 50);
      } else {
        toast('You have been signed out.', 'info');
      }
      return;
    }

    const resetBtn = event.target.closest('[data-reset-demo]');
    if (resetBtn) {
      event.preventDefault();
      const confirmed = window.confirm('Reset all demo accounts, applications, payments and claims to their original sample data?');
      if (confirmed) {
        Store.resetDemo();
        window.location.reload();
      }
      return;
    }

    const passwordToggle = event.target.closest('[data-password-toggle]');
    if (passwordToggle) {
      const input = document.getElementById(passwordToggle.getAttribute('data-password-toggle'));
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      passwordToggle.innerHTML = icon(show ? 'eye-off' : 'eye');
      passwordToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      passwordToggle.setAttribute('aria-pressed', show ? 'true' : 'false');
      return;
    }

    if (!event.target.closest('.account')) closeAccountMenus();
    if (!event.target.closest('.site-header')) closeMobileNav();
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      closeAccountMenus();
      closeMobileNav();
      const shell = document.querySelector('.portal-shell');
      if (shell) shell.classList.remove('is-sidebar-open');
    }
  }

  function onStateChange() {
    const required = document.body.getAttribute('data-requires');
    if (required && !Store.hasRole(required)) {
      Store.guard();
      return;
    }
    renderHeader();
    renderFooter();
    renderAdminPortal();
  }

  function init() {
    if (Store.guard()) {
      renderHeader();
      renderFooter();
      renderAdminPortal();
    }
    ensureToastRoot();
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('nirbhar:state', onStateChange);
  }

  window.NirbharUI = {
    icon,
    toast,
    statusBadge,
    statusTone,
    BRAND_MARK,
    NAV,
    ADMIN_NAV,
    refresh: onStateChange
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

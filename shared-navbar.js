/**
 * SHARED NAVBAR — Workwise B2B Hub
 * Single source of truth for the header + sidebar across all pages.
 * Detects the current page context and sets active states accordingly.
 */
(function () {
  'use strict';

  // ── Detect which "app" we are in ──────────────────────────────────
  const path = window.location.pathname;
  const isHub = path.includes('workwise-b2b-hub') || path === '/' || path === '/index.html';
  const isLanding = path.includes('workwise-landing');

  // ── Asset base paths (relative to each page) ─────────────────────
  // Both pages are in sibling directories under scratch/
  const hubBase = isHub ? '' : '../workwise-b2b-hub/';
  const landingBase = isLanding ? '' : '../workwise-landing/';

  // ── Hub → Landing URL, Landing → Hub URL ────────────────────────
  const hubUrl = isHub ? '#' : '../workwise-b2b-hub/index.html';
  const landingUrl = isLanding ? '#' : '../workwise-landing/index.html';

  // ── Inject CSS ───────────────────────────────────────────────────
  const styleId = 'shared-navbar-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* ── Shared Navbar ── */
      :root {
        --nav-hh: 64px;
        --nav-sw: 58px;
        --nav-purple: #5B13EC;
        --nav-orange: #F97316;
      }

      /* Header reset for landing which has 70px */
      .header {
        height: var(--nav-hh) !important;
      }

      /* Sidebar offset fix */
      .sidebar {
        top: var(--nav-hh) !important;
        height: calc(100vh - var(--nav-hh)) !important;
        width: var(--nav-sw) !important;
      }

      .logo-text { color: #1D2939 !important; font-size: 19px !important; }

      /* icon-btn — match Hub exactly */
      .shared-icon-btn {
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(0,0,0,0.08);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #374151;
        transition: background .15s;
        outline: none;
      }
      .shared-icon-btn:hover { background: #F3F4F6; color: #1f2937; }

      /* Notification badge */
      .shared-notif-badge {
        position: absolute;
        top: 5px;
        right: 5px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--nav-orange);
        font-size: 8px;
        font-weight: 700;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1.5px solid #fff;
      }

      /* User profile */
      .shared-user-profile {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 4px 10px;
        border-radius: 9px;
        cursor: pointer;
        transition: background .15s;
      }
      .shared-user-profile:hover { background: rgba(0,0,0,0.04); }

      /* Avatar — purple gradient */
      .shared-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        flex-shrink: 0;
        background: linear-gradient(135deg, var(--nav-purple) 0%, #9333EA 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 12.5px;
        color: #fff;
      }

      .shared-user-info {
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .shared-user-name {
        font-weight: 700;
        font-size: 13px;
        color: #101828;
        white-space: nowrap;
      }
      .shared-user-role {
        font-size: 11px;
        color: #6B7280;
        white-space: nowrap;
      }

      /* Sidebar nav-btn — Hub sizing */
      .shared-nav-btn {
        width: 42px;
        height: 42px;
        border-radius: 10px;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #6B7280;
        transition: all .15s;
      }
      .shared-nav-btn:hover {
        background: rgba(0,0,0,0.05);
        color: #374151;
      }
      .shared-nav-btn.active {
        background: rgba(91, 19, 236, 0.12);
        color: var(--nav-purple);
      }

      /* Workwise logo button */
      .shared-ww-btn {
        opacity: 0.75;
        transition: opacity 200ms, transform 200ms;
        background: transparent !important;
        width: 42px;
        height: 42px;
        border-radius: 10px;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .shared-ww-btn:hover {
        opacity: 1;
        transform: scale(1.08);
      }
      .shared-ww-btn.active {
        opacity: 1;
        background: rgba(91, 19, 236, 0.15) !important;
      }
      .shared-ww-img {
        width: 32px;
        height: 32px;
        object-fit: contain;
        display: block;
        transform: scale(2.8);
      }
    `;
    document.head.appendChild(style);
  }

  // ── Build Header HTML ────────────────────────────────────────────
  function buildHeader() {
    const header = document.querySelector('header.header');
    if (!header) return;

    header.innerHTML = `
      <div class="logo-container">
        <div class="logo-icon">
          <div class="logo-tl"></div>
          <div class="logo-tr"></div>
          <div class="logo-bl"></div>
          <div class="logo-br"></div>
        </div>
        <span class="logo-text">entomo</span>
      </div>
      <div class="header-right" style="display:flex;align-items:center;gap:12px;">
        <button class="shared-icon-btn" id="announcementsBtn" aria-label="Notifications">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span class="shared-notif-badge">3</span>
        </button>
        <div class="shared-user-profile" id="profileBtn">
          <div class="shared-avatar">SA</div>
          <div class="shared-user-info">
            <span class="shared-user-name">Sarah Ahmed</span>
            <span class="shared-user-role">Senior UX Designer</span>
          </div>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
    `;
  }

  // ── Build Sidebar HTML ───────────────────────────────────────────
  function buildSidebar() {
    const sidebar = document.querySelector('nav.sidebar');
    if (!sidebar) return;

    const homeActive = isHub ? 'active' : '';
    const wwActive = isLanding ? 'active' : '';
    const homeOnClick = isHub ? '' : `onclick="window.location.href='${hubUrl}'"`;
    const wwOnClick = isLanding ? `onclick="window.location.href='${hubUrl}'"` : `onclick="window.location.href='${landingUrl}'"`;
    // img src: hub uses local file, landing references hub directory
    const wwImgSrc = `${hubBase}workwise image.png`;

    sidebar.innerHTML = `
      <div class="sidebar-group" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding-top:10px;">
        <button class="shared-nav-btn ${homeActive}" aria-label="Home" ${homeOnClick}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </button>
        <button class="shared-nav-btn" aria-label="Analytics">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
        </button>
        <button class="shared-nav-btn" aria-label="Network">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </button>
        <button class="shared-nav-btn" aria-label="Security">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </button>
        <button class="shared-nav-btn" aria-label="Info">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </button>
      </div>

      <div class="sidebar-group sidebar-group--bottom" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding-bottom:10px;">
        <button class="shared-nav-btn" aria-label="Location">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </button>
        <button class="shared-nav-btn" aria-label="Sort">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m21 16-4 4-4-4"/><path d="M17 20V4"/>
            <path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>
          </svg>
        </button>
        <button class="shared-ww-btn ${wwActive}" id="${isHub ? 'wwFab' : 'wwFabLanding'}"
          aria-label="Workwise" ${wwOnClick}>
          <img src="${wwImgSrc}" alt="Workwise" class="shared-ww-img" />
        </button>
      </div>
    `;
  }

  // ── Run on DOM ready ─────────────────────────────────────────────
  function init() {
    const header = document.querySelector('header.header');
    const sidebar = document.querySelector('nav.sidebar');

    // Only build if empty
    if (header && header.innerHTML.trim() === '') buildHeader();
    if (sidebar && sidebar.innerHTML.trim() === '') buildSidebar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

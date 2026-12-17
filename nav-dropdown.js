// ==========================================
// MATHBUDDY - HAMBURGER PAGE DROPDOWN MENU
// ==========================================

(function () {
  const NAV_PAGES = [
    { href: "index.html", icon: "🏠", ms: "Hab Utama", en: "Main Hub" },
    { href: "peta.html", icon: "🗺️", ms: "Peta Misi", en: "Quest Map" },
    { href: "wang.html", icon: "💵", ms: "Modul Wang", en: "Money Module" },
    { href: "pecahan.html", icon: "🍕", ms: "Modul Pecahan", en: "Fraction Module" },
    { href: "kayak.html", icon: "🛶", ms: "Lumba Kayak", en: "Kayak Race" },
    { href: "nota.html", icon: "📖", ms: "Nota Poket", en: "Pocket Notes" },
    { href: "team.html", icon: "👥", ms: "Pasukan Pembangun", en: "Development Team" }
  ];

  function injectDropdownStyles() {
    if (document.getElementById("mb-nav-dropdown-styles")) return;
    const style = document.createElement("style");
    style.id = "mb-nav-dropdown-styles";
    style.textContent = `
      /* Override .module-header span { color: #fff !important; } */
      .module-header #mb-dropdown-panel,
      .module-header #mb-dropdown-panel button,
      .module-header #mb-dropdown-panel span {
        color: #1e293b !important;
      }
      .module-header #mb-dropdown-panel .mb-dd-title,
      .module-header #mb-dropdown-panel .mb-dd-title span {
        color: #64748b !important;
      }
      .module-header #mb-dropdown-panel button:not(.mb-dd-active):hover {
        background-color: #eef2ff !important;
      }
      .module-header #mb-dropdown-panel button:not(.mb-dd-active):hover span {
        color: #3730a3 !important;
      }
      .module-header #mb-dropdown-panel button.mb-dd-active,
      .module-header #mb-dropdown-panel button.mb-dd-active span {
        color: #ffffff !important;
      }

      /* Dark mode overrides */
      .dark .module-header #mb-dropdown-panel,
      .dark .module-header #mb-dropdown-panel button,
      .dark .module-header #mb-dropdown-panel span {
        color: #e2e8f0 !important;
      }
      .dark .module-header #mb-dropdown-panel .mb-dd-title,
      .dark .module-header #mb-dropdown-panel .mb-dd-title span {
        color: #94a3b8 !important;
      }
      .dark .module-header #mb-dropdown-panel button:not(.mb-dd-active):hover {
        background-color: rgba(51, 65, 85, 0.85) !important;
      }
      .dark .module-header #mb-dropdown-panel button:not(.mb-dd-active):hover span {
        color: #ffffff !important;
      }
      .dark .module-header #mb-dropdown-panel button.mb-dd-active,
      .dark .module-header #mb-dropdown-panel button.mb-dd-active span {
        color: #ffffff !important;
      }
    `;
    document.head.appendChild(style);
  }

  function getCurrentFile() {
    const file = window.location.pathname.split("/").pop();
    return file || "index.html";
  }

  function getLang() {
    return localStorage.getItem("app_lang") === "en" ? "en" : "ms";
  }

  function renderNavDropdown() {
    injectDropdownStyles();
    const mount = document.getElementById("nav-dropdown-mount");
    if (!mount) return;

    const lang = getLang();
    const currentFile = getCurrentFile();

    const itemsHTML = NAV_PAGES.map(page => {
      const isActive = currentFile.toLowerCase() === page.href.toLowerCase();
      const label = page[lang];

      return `
        <button
          type="button"
          onclick="navigateToPage('${page.href}')"
          class="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition ${
            isActive ? "mb-dd-active bg-indigo-600 shadow-sm" : ""
          }"
        >
          <span class="flex items-center gap-2.5">
            <span class="text-base leading-none">${page.icon}</span>
            <span data-ms="${page.ms}" data-en="${page.en}">${label}</span>
          </span>
          ${isActive ? '<span class="text-[10px] font-extrabold opacity-90">✓</span>' : ""}
        </button>
      `;
    }).join("");

    mount.innerHTML = `
      <div class="relative" id="mb-nav-dropdown">
        <button
          type="button"
          id="mb-hamburger-btn"
          aria-expanded="false"
          aria-haspopup="true"
          aria-label="Open page menu"
          onclick="toggleNavDropdown(event)"
          class="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition flex items-center gap-2"
        >
          <svg id="mb-hamburger-icon" class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span data-ms="Halaman" data-en="Pages" class="hidden sm:inline">
            ${lang === "en" ? "Pages" : "Halaman"}
          </span>
        </button>

        <div
          id="mb-dropdown-panel"
          style="z-index: 9999;"
          class="hidden absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xl p-2 origin-top-right transition"
        >
          <div class="mb-dd-title px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider">
            <span data-ms="Pindah Halaman" data-en="Switch Page">
              ${lang === "en" ? "Switch Page" : "Pindah Halaman"}
            </span>
          </div>
          <div class="space-y-1 mt-1">
            ${itemsHTML}
          </div>
        </div>
      </div>
    `;
  }

  window.toggleNavDropdown = function (event) {
    if (event) event.stopPropagation();
    const panel = document.getElementById("mb-dropdown-panel");
    const btn = document.getElementById("mb-hamburger-btn");
    const icon = document.getElementById("mb-hamburger-icon");
    if (!panel || !btn) return;

    const isHidden = panel.classList.contains("hidden");
    if (typeof playClickSound === "function") playClickSound();

    if (isHidden) {
      panel.classList.remove("hidden");
      btn.setAttribute("aria-expanded", "true");
      if (icon) {
        icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />`;
      }
    } else {
      closeNavDropdown();
    }
  };

  window.closeNavDropdown = function () {
    const panel = document.getElementById("mb-dropdown-panel");
    const btn = document.getElementById("mb-hamburger-btn");
    const icon = document.getElementById("mb-hamburger-icon");
    if (!panel || !btn) return;

    panel.classList.add("hidden");
    btn.setAttribute("aria-expanded", "false");
    if (icon) {
      icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />`;
    }
  };

  window.navigateToPage = function (href) {
    if (typeof playClickSound === "function") playClickSound();
    window.location.href = href;
  };

  document.addEventListener("click", function (e) {
    const wrapper = document.getElementById("mb-nav-dropdown");
    if (wrapper && !wrapper.contains(e.target)) closeNavDropdown();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNavDropdown();
  });

  window.renderNavDropdown = renderNavDropdown;
  document.addEventListener("DOMContentLoaded", renderNavDropdown);
})();
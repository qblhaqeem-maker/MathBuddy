/* ==========================================================================
   MATHBUDDY UNIFIED INDIGO SETTINGS MODAL (LIGHT & DARK)
   ========================================================================== */
(function () {
  function initSettings() {
    if (!document.getElementById('screen-brightness-dimmer')) {
      const dimmer = document.createElement('div');
      dimmer.id = 'screen-brightness-dimmer';
      dimmer.style.cssText = `
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 99998;
        background-color: black;
        opacity: ${localStorage.getItem('MATH_SCREEN_DIM') || '0'};
        transition: opacity 0.15s ease;
      `;
      document.body.appendChild(dimmer);
    }

    if (!document.getElementById('mb-settings-style')) {
      const style = document.createElement('style');
      style.id = 'mb-settings-style';
      style.innerHTML = `
        .mb-settings-card {
          background: #ffffff;
          color: #0f172a;
          border: 1px solid #e2e8f0;
          border-radius: 28px;
          box-shadow: 0 24px 48px rgba(15, 23, 42, 0.28);
          max-width: 420px;
          width: 92%;
          overflow: hidden;
        }
        html.dark .mb-settings-card {
          background: #1e293b;
          color: #f8fafc;
          border-color: #334155;
        }
        .mb-settings-head {
          background: linear-gradient(115deg, #4338ca, #6366f1);
          color: #ffffff;
          padding: 18px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .mb-settings-body {
          padding: 18px 22px 22px;
        }
        .mb-setting-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
          font-weight: 700;
        }
        html.dark .mb-setting-row {
          border-bottom-color: #334155;
        }
        .mb-toggle-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.15s ease;
          user-select: none;
        }
        .mb-toggle-pill.is-on {
          background: #e0e7ff;
          color: #3730a3;
          border-color: #c7d2fe;
        }
        html.dark .mb-toggle-pill.is-on {
          background: #312e81;
          color: #e0e7ff;
          border-color: #4f46e5;
        }
        .mb-toggle-pill.is-off {
          background: #f1f5f9;
          color: #64748b;
          border-color: #e2e8f0;
        }
        html.dark .mb-toggle-pill.is-off {
          background: #0f172a;
          color: #94a3b8;
          border-color: #334155;
        }
        .mb-quick-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
          margin-top: 10px;
        }
        .mb-quick-link {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 8px 10px;
          font-size: 11px;
          font-weight: 800;
          color: #334155;
          text-align: center;
          text-decoration: none;
          transition: all 0.15s ease;
        }
        .mb-quick-link:hover {
          background: #eef2ff;
          border-color: #a5b4fc;
          color: #3730a3;
        }
        html.dark .mb-quick-link {
          background: #0f172a;
          border-color: #334155;
          color: #cbd5e1;
        }
        html.dark .mb-quick-link:hover {
          background: #312e81;
          border-color: #6366f1;
          color: #ffffff;
        }
      `;
      document.head.appendChild(style);
    }

    if (!document.getElementById('universal-settings-modal')) {
      const modal = document.createElement('div');
      modal.id = 'universal-settings-modal';
      modal.className = 'fixed inset-0 z-[99999] bg-slate-950/60 backdrop-blur-sm hidden flex items-center justify-center p-4';
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSettingsModal();
      });
      modal.innerHTML = `
        <div class="mb-settings-card">
          <div class="mb-settings-head">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:18px;">⚙️</span>
              <h2 style="margin:0;font-size:15px;font-weight:900;letter-spacing:0.3px;" data-i18n="settings_title">Tetapan MathBuddy</h2>
            </div>
            <button type="button" onclick="closeSettingsModal()" style="background:rgba(255,255,255,0.2);border:none;color:#fff;width:30px;height:30px;border-radius:10px;font-weight:900;cursor:pointer;">✕</button>
          </div>

          <div class="mb-settings-body">
            <div class="mb-setting-row">
              <span>🎵 Muzik Latar</span>
              <button type="button" id="pill-bgm" onclick="handleBgmToggle()" class="mb-toggle-pill is-on">
                <span id="label-bgm">Aktif</span>
              </button>
            </div>

            <div class="mb-setting-row">
              <span>🔔 Kesan Bunyi</span>
              <button type="button" id="pill-sfx" onclick="handleSfxToggle()" class="mb-toggle-pill is-on">
                <span id="label-sfx">Aktif</span>
              </button>
            </div>

            <div class="mb-setting-row">
              <span>🌙 Mod Gelap</span>
              <button type="button" id="pill-dark" onclick="handleDarkToggle()" class="mb-toggle-pill is-off">
                <span id="label-dark">Cerah</span>
              </button>
            </div>

            <div class="mb-setting-row">
              <span>🌐 Bahasa</span>
              <button type="button" id="pill-lang" onclick="handleLangToggle()" class="mb-toggle-pill is-on">
                <span id="label-lang">BM</span>
              </button>
            </div>

            <div class="mb-setting-row" style="flex-direction:column;align-items:stretch;gap:6px;border-bottom:none;">
              <div style="display:flex;justify-content:space-between;font-size:12px;">
                <span>☀️ Kecerahan Skrin</span>
                <span id="label-bright" style="color:#6366f1;">100%</span>
              </div>
              <input type="range" id="slider-bright" min="0" max="0.6" step="0.05" oninput="handleBrightness(this.value)" style="width:100%;accent-color:#4f46e5;cursor:pointer;" />
            </div>

            <button type="button" onclick="closeSettingsModal()" style="margin-top:16px;width:100%;padding:12px;border:none;border-radius:14px;background:#4f46e5;color:#ffffff;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 4px 0 #3730a3;">
              Selesai
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSettings);
  } else {
    initSettings();
  }

  window.openSettingsModal = function () {
    if (typeof playClickSound === 'function') playClickSound();
    if (!document.getElementById('universal-settings-modal')) initSettings();
    document.getElementById('universal-settings-modal')?.classList.remove('hidden');
    updateModalState();
  };

  window.closeSettingsModal = function () {
    if (typeof playClickSound === 'function') playClickSound();
    document.getElementById('universal-settings-modal')?.classList.add('hidden');
  };

  window.handleBgmToggle = function () {
    if (window.AudioEngine && typeof AudioEngine.toggleBgm === 'function') {
      AudioEngine.toggleBgm();
    } else {
      const cur = localStorage.getItem('MATH_BGM_ENABLED') !== 'false';
      localStorage.setItem('MATH_BGM_ENABLED', !cur);
    }
    updateModalState();
  };

  window.handleSfxToggle = function () {
    if (window.AudioEngine && typeof AudioEngine.toggleSfx === 'function') {
      AudioEngine.toggleSfx();
    } else {
      const cur = localStorage.getItem('MATH_SFX_ENABLED') !== 'false';
      localStorage.setItem('MATH_SFX_ENABLED', !cur);
    }
    updateModalState();
  };

  window.handleDarkToggle = function () {
    if (typeof toggleDarkMode === 'function') {
      toggleDarkMode();
    } else {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('app_dark_mode', isDark ? 'dark' : 'light');
    }
    updateModalState();
  };

  window.handleLangToggle = function () {
    if (typeof toggleLanguage === 'function') {
      toggleLanguage();
    } else {
      const curLang = localStorage.getItem('app_lang') || 'ms';
      localStorage.setItem('app_lang', curLang === 'ms' ? 'en' : 'ms');
    }
    updateModalState();
  };

  window.handleBrightness = function (dimVal) {
    localStorage.setItem('MATH_SCREEN_DIM', dimVal);
    const dimmer = document.getElementById('screen-brightness-dimmer');
    if (dimmer) dimmer.style.opacity = dimVal;
    const label = document.getElementById('label-bright');
    if (label) label.textContent = `${Math.round((1 - dimVal) * 100)}%`;
  };

  function updateModalState() {
    const bgmOn = localStorage.getItem('MATH_BGM_ENABLED') !== 'false';
    const pillBgm = document.getElementById('pill-bgm');
    const labelBgm = document.getElementById('label-bgm');
    if (pillBgm && labelBgm) {
      pillBgm.className = 'mb-toggle-pill ' + (bgmOn ? 'is-on' : 'is-off');
      labelBgm.textContent = bgmOn ? '✔ Aktif' : '✖ Tutup';
    }

    const sfxOn = localStorage.getItem('MATH_SFX_ENABLED') !== 'false';
    const pillSfx = document.getElementById('pill-sfx');
    const labelSfx = document.getElementById('label-sfx');
    if (pillSfx && labelSfx) {
      pillSfx.className = 'mb-toggle-pill ' + (sfxOn ? 'is-on' : 'is-off');
      labelSfx.textContent = sfxOn ? '✔ Aktif' : '✖ Tutup';
    }

    const isDark = document.documentElement.classList.contains('dark');
    const pillDark = document.getElementById('pill-dark');
    const labelDark = document.getElementById('label-dark');
    if (pillDark && labelDark) {
      pillDark.className = 'mb-toggle-pill ' + (isDark ? 'is-on' : 'is-off');
      labelDark.textContent = isDark ? '🌙 Gelap' : '☀️ Cerah';
    }

    const curLang = localStorage.getItem('app_lang') || 'ms';
    const labelLang = document.getElementById('label-lang');
    if (labelLang) labelLang.textContent = curLang === 'en' ? 'EN (English)' : 'BM (Melayu)';

    const dimVal = parseFloat(localStorage.getItem('MATH_SCREEN_DIM') || '0');
    const slider = document.getElementById('slider-bright');
    const labelBright = document.getElementById('label-bright');
    if (slider) slider.value = dimVal;
    if (labelBright) labelBright.textContent = `${Math.round((1 - dimVal) * 100)}%`;
  }
})();

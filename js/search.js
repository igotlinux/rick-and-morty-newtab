/* ==========================================================================
   js/search.js — Google Search Integration & '/' Keyboard Shortcut
   ========================================================================== */

(function () {
  'use strict';

  const SEARCH_ENGINES = {
    google: {
      label: 'Google',
      placeholder: 'Search Google across the multiverse...',
      buildUrl: (query) => `https://www.google.com/search?q=${encodeURIComponent(query)}`
    },
    duckduckgo: {
      label: 'DuckDuckGo',
      placeholder: 'Search DuckDuckGo privately...',
      buildUrl: (query) => `https://duckduckgo.com/?q=${encodeURIComponent(query)}`
    },
    bing: {
      label: 'Bing',
      placeholder: 'Search Bing across realities...',
      buildUrl: (query) => `https://www.bing.com/search?q=${encodeURIComponent(query)}`
    }
  };

  let currentEngineKey = 'google';

  function getEngine() {
    return SEARCH_ENGINES[currentEngineKey] || SEARCH_ENGINES.google;
  }

  function syncEngineUI() {
    const engine = getEngine();
    const input = document.getElementById('search-input');
    const label = document.getElementById('search-engine-label');

    if (input) {
      input.placeholder = engine.placeholder;
      input.setAttribute('aria-label', engine.placeholder);
    }
    if (label) {
      label.textContent = engine.label;
    }
  }

  function setEngine(engineKey) {
    currentEngineKey = SEARCH_ENGINES[engineKey] ? engineKey : 'google';
    syncEngineUI();
  }

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      el.isContentEditable
    );
  }

  function init(initialEngine) {
    setEngine(initialEngine || 'google');

    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear');

    if (!form || !input) return;

    function updateClearVisibility() {
      if (clearBtn) {
        clearBtn.hidden = input.value.length === 0;
      }
    }

    input.addEventListener('input', updateClearVisibility);

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        updateClearVisibility();
        input.focus();
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = input.value.trim();
      if (!query) {
        input.focus();
        return;
      }
      const targetUrl = getEngine().buildUrl(query);
      window.location.href = targetUrl;
    });

    // Global '/' shortcut to focus search bar
    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const modalOpen = !document.getElementById('shortcut-modal-backdrop')?.hidden;
        const drawerOpen = !document.getElementById('settings-backdrop')?.hidden;
        if (modalOpen || drawerOpen) return;
        if (isEditableTarget(document.activeElement)) return;

        event.preventDefault();
        input.focus();
        input.select();
      } else if (event.key === 'Escape' && document.activeElement === input) {
        if (input.value.length > 0) {
          input.value = '';
          updateClearVisibility();
        } else {
          input.blur();
        }
      }
    });

    updateClearVisibility();
  }

  window.PortalSearch = {
    init,
    setEngine
  };
})();

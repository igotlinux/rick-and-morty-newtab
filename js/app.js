/* ==========================================================================
   js/app.js — Storage Adapter, Preferences, Backgrounds, Weather & Bootstrap
   ========================================================================== */

(function () {
  'use strict';

  const SETTINGS_KEY = 'portal_settings';
  const VISITED_KEY = 'portal_has_visited';

  const DEFAULT_SETTINGS = {
    userName: '',
    theme: 'portal-green',
    use24Hour: false,
    showSeconds: true,
    searchEngine: 'google',
    randomDimensionOnLoad: true,
    reducedMotion: false,
    bgPreset: 'galaxy',
    customBgUrl: '',
    customBgData: '',
    weatherLocation: null // { name, lat, lon }
  };

  /* ------------------------------------------------------------------------
     Unified Chrome Storage Adapter (chrome.storage.local + localStorage fallback)
     ------------------------------------------------------------------------ */
  const hasChromeStorage =
    typeof chrome !== 'undefined' &&
    chrome.storage &&
    chrome.storage.local &&
    typeof chrome.storage.local.get === 'function';

  const PortalStorage = {
    get(keys) {
      if (hasChromeStorage) {
        return new Promise((resolve) => {
          chrome.storage.local.get(keys, (result) => {
            resolve(result || {});
          });
        });
      }
      const list = Array.isArray(keys) ? keys : [keys];
      const out = {};
      list.forEach((key) => {
        try {
          const raw = window.localStorage.getItem(key);
          if (raw !== null) {
            out[key] = JSON.parse(raw);
          }
        } catch (_err) {
          // Ignore malformed storage entries
        }
      });
      return Promise.resolve(out);
    },

    set(obj) {
      if (hasChromeStorage) {
        return new Promise((resolve) => {
          chrome.storage.local.set(obj, () => resolve());
        });
      }
      Object.keys(obj).forEach((key) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(obj[key]));
        } catch (_err) {
          // Storage quota exceeded
        }
      });
      return Promise.resolve();
    },

    remove(keys) {
      if (hasChromeStorage) {
        return new Promise((resolve) => {
          chrome.storage.local.remove(keys, () => resolve());
        });
      }
      const list = Array.isArray(keys) ? keys : [keys];
      list.forEach((key) => window.localStorage.removeItem(key));
      return Promise.resolve();
    }
  };

  window.PortalStorage = PortalStorage;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimeout = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     State & Visual Application
     ------------------------------------------------------------------------ */
  let settings = { ...DEFAULT_SETTINGS };

  async function saveSettings() {
    await PortalStorage.set({ [SETTINGS_KEY]: settings });
  }

  function applyTheme(themeName) {
    const validThemes = ['portal-green', 'citadel-cyan', 'evil-gold', 'cronenberg-pink'];
    const safeTheme = validThemes.includes(themeName) ? themeName : 'portal-green';
    document.documentElement.setAttribute('data-theme', safeTheme);

    document.querySelectorAll('.theme-swatch').forEach((btn) => {
      const isSelected = btn.dataset.themeOption === safeTheme;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  function applyReducedMotion(enabled) {
    if (enabled) {
      document.documentElement.setAttribute('data-reduced-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduced-motion');
    }
  }

  function applyBackground() {
    const bgLayer = document.getElementById('bg-image-layer');
    if (!bgLayer) return;

    document.documentElement.setAttribute('data-bg-preset', settings.bgPreset || 'galaxy');

    if (settings.bgPreset === 'custom') {
      const customSource = settings.customBgData || settings.customBgUrl;
      if (customSource) {
        bgLayer.style.backgroundImage = `url("${customSource.replace(/"/g, '\\"')}")`;
        return;
      }
    }
    bgLayer.style.backgroundImage = '';
  }

  function syncSettingsUI() {
    const usernameInput = document.getElementById('setting-username');
    const toggle24h = document.getElementById('setting-24h');
    const toggleSec = document.getElementById('setting-seconds');
    const engineSelect = document.getElementById('setting-search-engine');
    const toggleRandomDim = document.getElementById('setting-random-dim');
    const toggleMotion = document.getElementById('setting-reduced-motion');
    const bgPresetSelect = document.getElementById('setting-bg-preset');
    const bgUrlInput = document.getElementById('setting-bg-url');

    if (usernameInput) usernameInput.value = settings.userName || '';
    if (toggle24h) toggle24h.checked = Boolean(settings.use24Hour);
    if (toggleSec) toggleSec.checked = settings.showSeconds !== false;
    if (engineSelect) engineSelect.value = settings.searchEngine || 'google';
    if (toggleRandomDim) toggleRandomDim.checked = settings.randomDimensionOnLoad !== false;
    if (toggleMotion) toggleMotion.checked = Boolean(settings.reducedMotion);
    if (bgPresetSelect) bgPresetSelect.value = settings.bgPreset || 'galaxy';
    if (bgUrlInput) bgUrlInput.value = settings.customBgUrl || '';

    applyTheme(settings.theme);
    applyReducedMotion(settings.reducedMotion);
    applyBackground();
  }

  /* ------------------------------------------------------------------------
     Graceful Image Fallbacks (MV3 CSP Compliant — Zero Inline onerror)
     ------------------------------------------------------------------------ */
  function setupImageFallbacks() {
    const portalImg = document.getElementById('img-portal');
    if (portalImg) {
      portalImg.addEventListener('error', () => {
        portalImg.classList.add('is-fallback');
      });
      if (portalImg.complete && portalImg.naturalWidth === 0) {
        portalImg.classList.add('is-fallback');
      }
    }

    ['img-rick', 'img-morty'].forEach((id) => {
      const img = document.getElementById(id);
      if (!img) return;
      const fallback = img.parentElement?.querySelector('.character-fallback');
      const activateFallback = () => {
        img.hidden = true;
        if (fallback) fallback.hidden = false;
      };
      img.addEventListener('error', activateFallback);
      if (img.complete && img.naturalWidth === 0) {
        activateFallback();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Lightweight Floating Starfield & Portal Spore Particles
     ------------------------------------------------------------------------ */
  function buildStarfield() {
    const container = document.getElementById('starfield');
    if (!container) return;
    container.textContent = '';

    const count = 28;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      const isSpore = i % 3 === 0;
      const size = isSpore ? 3 + (i % 4) : 1.5 + (i % 3);

      dot.className = isSpore ? 'star-particle is-portal-spore' : 'star-particle';
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(i * 37.3) % 98}%`;
      dot.style.top = `${(i * 53.7) % 96}%`;
      dot.style.animationDuration = `${4 + (i % 6) * 1.4}s`;
      dot.style.animationDelay = `${(i % 7) * -0.9}s`;
      frag.appendChild(dot);
    }
    container.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     Live Atmospheric Weather Telemetry (Open-Meteo — No API Key Required)
     ------------------------------------------------------------------------ */
  const WMO_CONDITIONS = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime Fog',
    51: 'Light Drizzle',
    53: 'Drizzle',
    55: 'Dense Drizzle',
    61: 'Light Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Light Snow',
    73: 'Snowfall',
    75: 'Heavy Snow',
    80: 'Rain Showers',
    81: 'Heavy Showers',
    95: 'Thunderstorm'
  };

  function setWeatherStatus(msg) {
    const el = document.getElementById('weather-status');
    if (el) el.textContent = msg || '';
  }

  function showWeatherEditor() {
    const emptyEl = document.getElementById('weather-empty');
    const dataEl = document.getElementById('weather-data');
    const cityInput = document.getElementById('weather-city-input');
    if (emptyEl) emptyEl.hidden = false;
    if (dataEl) dataEl.hidden = true;
    if (cityInput) {
      cityInput.value = settings.weatherLocation?.name || '';
      cityInput.focus();
    }
  }

  async function fetchWeatherForCoords(lat, lon, label) {
    setWeatherStatus('Scanning planetary atmosphere...');
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
        `&longitude=${encodeURIComponent(lon)}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather endpoint unavailable');
      const data = await res.json();
      const current = data.current;
      if (!current) throw new Error('No telemetry received');

      const tempEl = document.getElementById('weather-temp');
      const condEl = document.getElementById('weather-condition');
      const locEl = document.getElementById('weather-location');
      const windEl = document.getElementById('weather-wind');
      const humEl = document.getElementById('weather-humidity');
      const emptyEl = document.getElementById('weather-empty');
      const dataEl = document.getElementById('weather-data');

      if (tempEl) tempEl.textContent = `${Math.round(current.temperature_2m)}\u00B0C`;
      if (condEl) condEl.textContent = WMO_CONDITIONS[current.weather_code] || 'Atmospheric Shift';
      if (locEl) locEl.textContent = label;
      if (windEl) windEl.textContent = `Wind: ${Math.round(current.wind_speed_10m)} km/h`;
      if (humEl) humEl.textContent = `Humidity: ${Math.round(current.relative_humidity_2m)}%`;

      if (emptyEl) emptyEl.hidden = true;
      if (dataEl) dataEl.hidden = false;
      setWeatherStatus('');
    } catch (_err) {
      setWeatherStatus('Signal lost. Check network or retry.');
    }
  }

  async function searchAndSaveWeatherCity(cityQuery) {
    const query = cityQuery.trim();
    if (!query) return;
    setWeatherStatus('Locating coordinates...');
    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Geocoding failed');
      const data = await res.json();
      const match = data.results && data.results[0];
      if (!match) {
        setWeatherStatus(`Could not find "${query}". Try another city.`);
        return;
      }

      const label = [match.name, match.country_code].filter(Boolean).join(', ');
      settings.weatherLocation = {
        name: label,
        lat: match.latitude,
        lon: match.longitude
      };
      await saveSettings();
      await fetchWeatherForCoords(match.latitude, match.longitude, label);
    } catch (_err) {
      setWeatherStatus('Unable to reach weather telemetry service.');
    }
  }

  function initWeatherWidget() {
    const form = document.getElementById('weather-city-form');
    const cityInput = document.getElementById('weather-city-input');
    const geoBtn = document.getElementById('btn-weather-geo');
    const refreshBtn = document.getElementById('btn-weather-refresh');
    const editBtn = document.getElementById('btn-weather-edit');

    if (form && cityInput) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        searchAndSaveWeatherCity(cityInput.value);
      });
    }

    if (geoBtn) {
      geoBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
          setWeatherStatus('Geolocation is not available in this browser.');
          return;
        }
        setWeatherStatus('Requesting local GPS coordinates...');
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const lat = Number(pos.coords.latitude.toFixed(4));
            const lon = Number(pos.coords.longitude.toFixed(4));
            const label = `Local Sector (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
            settings.weatherLocation = { name: label, lat, lon };
            await saveSettings();
            await fetchWeatherForCoords(lat, lon, label);
          },
          () => {
            setWeatherStatus('Location access denied. Enter a city name instead.');
          },
          { timeout: 8000 }
        );
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        if (settings.weatherLocation) {
          fetchWeatherForCoords(
            settings.weatherLocation.lat,
            settings.weatherLocation.lon,
            settings.weatherLocation.name
          );
        } else {
          showWeatherEditor();
        }
      });
    }

    if (editBtn) {
      editBtn.addEventListener('click', showWeatherEditor);
    }

    if (settings.weatherLocation && typeof settings.weatherLocation.lat === 'number') {
      fetchWeatherForCoords(
        settings.weatherLocation.lat,
        settings.weatherLocation.lon,
        settings.weatherLocation.name
      );
    }
  }

  /* ------------------------------------------------------------------------
     Settings Drawer Controls
     ------------------------------------------------------------------------ */
  function openSettingsDrawer() {
    const backdrop = document.getElementById('settings-backdrop');
    const trigger = document.getElementById('btn-open-settings');
    if (backdrop) backdrop.hidden = false;
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  }

  function closeSettingsDrawer() {
    const backdrop = document.getElementById('settings-backdrop');
    const trigger = document.getElementById('btn-open-settings');
    if (backdrop) backdrop.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image file'));
        img.onload = () => {
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function bindSettingsEvents() {
    const openBtn = document.getElementById('btn-open-settings');
    const closeBtn = document.getElementById('btn-close-settings');
    const backdrop = document.getElementById('settings-backdrop');

    if (openBtn) openBtn.addEventListener('click', openSettingsDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeSettingsDrawer);
    if (backdrop) {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeSettingsDrawer();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && backdrop && !backdrop.hidden) {
        closeSettingsDrawer();
      }
    });

    const usernameInput = document.getElementById('setting-username');
    if (usernameInput) {
      usernameInput.addEventListener('input', async () => {
        settings.userName = usernameInput.value;
        if (window.PortalClock) window.PortalClock.updateSettings(settings);
        await saveSettings();
      });
    }

    document.querySelectorAll('.theme-swatch').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const chosen = btn.dataset.themeOption;
        if (!chosen) return;
        settings.theme = chosen;
        applyTheme(chosen);
        await saveSettings();
        showToast('Portal theme calibrated');
      });
    });

    const toggle24h = document.getElementById('setting-24h');
    if (toggle24h) {
      toggle24h.addEventListener('change', async () => {
        settings.use24Hour = toggle24h.checked;
        if (window.PortalClock) window.PortalClock.updateSettings(settings);
        await saveSettings();
      });
    }

    const toggleSec = document.getElementById('setting-seconds');
    if (toggleSec) {
      toggleSec.addEventListener('change', async () => {
        settings.showSeconds = toggleSec.checked;
        if (window.PortalClock) window.PortalClock.updateSettings(settings);
        await saveSettings();
      });
    }

    const engineSelect = document.getElementById('setting-search-engine');
    if (engineSelect) {
      engineSelect.addEventListener('change', async () => {
        settings.searchEngine = engineSelect.value;
        if (window.PortalSearch) window.PortalSearch.setEngine(settings.searchEngine);
        await saveSettings();
        showToast(`Search engine set to ${engineSelect.options[engineSelect.selectedIndex].text.split(' ')[0]}`);
      });
    }

    const toggleRandomDim = document.getElementById('setting-random-dim');
    if (toggleRandomDim) {
      toggleRandomDim.addEventListener('change', async () => {
        settings.randomDimensionOnLoad = toggleRandomDim.checked;
        await saveSettings();
      });
    }

    const toggleMotion = document.getElementById('setting-reduced-motion');
    if (toggleMotion) {
      toggleMotion.addEventListener('change', async () => {
        settings.reducedMotion = toggleMotion.checked;
        applyReducedMotion(settings.reducedMotion);
        await saveSettings();
      });
    }

    const bgPresetSelect = document.getElementById('setting-bg-preset');
    if (bgPresetSelect) {
      bgPresetSelect.addEventListener('change', async () => {
        settings.bgPreset = bgPresetSelect.value;
        applyBackground();
        await saveSettings();
      });
    }

    const applyBgUrlBtn = document.getElementById('btn-apply-bg-url');
    const bgUrlInput = document.getElementById('setting-bg-url');
    if (applyBgUrlBtn && bgUrlInput) {
      applyBgUrlBtn.addEventListener('click', async () => {
        const raw = bgUrlInput.value.trim();
        if (!raw) return;
        try {
          const parsed = new URL(raw);
          if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            showToast('Use a valid http:// or https:// image URL');
            return;
          }
          settings.customBgUrl = parsed.href;
          settings.customBgData = '';
          settings.bgPreset = 'custom';
          if (bgPresetSelect) bgPresetSelect.value = 'custom';
          applyBackground();
          await saveSettings();
          showToast('Custom galaxy background applied');
        } catch (_err) {
          showToast('Please enter a valid image URL');
        }
      });
    }

    const bgFileInput = document.getElementById('setting-bg-file');
    if (bgFileInput) {
      bgFileInput.addEventListener('change', async () => {
        const file = bgFileInput.files && bgFileInput.files[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file);
          settings.customBgData = dataUrl;
          settings.bgPreset = 'custom';
          if (bgPresetSelect) bgPresetSelect.value = 'custom';
          applyBackground();
          await saveSettings();
          showToast('Uploaded custom background');
        } catch (_err) {
          showToast('Could not load selected image');
        } finally {
          bgFileInput.value = '';
        }
      });
    }

    const clearBgBtn = document.getElementById('btn-clear-bg');
    if (clearBgBtn) {
      clearBgBtn.addEventListener('click', async () => {
        settings.bgPreset = 'galaxy';
        settings.customBgUrl = '';
        settings.customBgData = '';
        if (bgPresetSelect) bgPresetSelect.value = 'galaxy';
        if (bgUrlInput) bgUrlInput.value = '';
        applyBackground();
        await saveSettings();
        showToast('Default space background restored');
      });
    }

    const resetShortcutsBtn = document.getElementById('btn-reset-shortcuts');
    if (resetShortcutsBtn) {
      resetShortcutsBtn.addEventListener('click', async () => {
        if (window.PortalShortcuts) {
          await window.PortalShortcuts.resetDefaults();
        }
      });
    }

    const resetAllBtn = document.getElementById('btn-reset-all');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', async () => {
        settings = { ...DEFAULT_SETTINGS };
        await saveSettings();
        syncSettingsUI();
        if (window.PortalClock) window.PortalClock.updateSettings(settings);
        if (window.PortalSearch) window.PortalSearch.setEngine(settings.searchEngine);
        if (window.PortalQuotes) window.PortalQuotes.returnToC137({ animate: true });
        showWeatherEditor();
        showToast('All settings reset to C-137 defaults');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  async function bootstrap() {
    setupImageFallbacks();
    buildStarfield();

    const stored = await PortalStorage.get([SETTINGS_KEY, VISITED_KEY]);
    if (stored[SETTINGS_KEY] && typeof stored[SETTINGS_KEY] === 'object') {
      settings = { ...DEFAULT_SETTINGS, ...stored[SETTINGS_KEY] };
    }

    const hasVisitedBefore = Boolean(stored[VISITED_KEY]);
    if (!hasVisitedBefore) {
      await PortalStorage.set({ [VISITED_KEY]: true });
    }

    syncSettingsUI();

    if (window.PortalClock) {
      window.PortalClock.init(settings);
    }

    if (window.PortalSearch) {
      window.PortalSearch.init(settings.searchEngine);
    }

    if (window.PortalShortcuts) {
      await window.PortalShortcuts.init();
    }

    if (window.PortalQuotes) {
      // First load lands cleanly in Dimension C-137; subsequent new tabs warp randomly if enabled
      window.PortalQuotes.init({
        startRandomDimension: hasVisitedBefore && settings.randomDimensionOnLoad !== false
      });
    }

    initWeatherWidget();
    bindSettingsEvents();
  }

  window.PortalApp = {
    showToast
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();

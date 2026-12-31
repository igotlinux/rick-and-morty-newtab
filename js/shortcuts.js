/* ==========================================================================
   js/shortcuts.js — Customizable Quick Access Shortcuts (Full CRUD + Storage)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'portal_shortcuts';

  const DEFAULT_SHORTCUTS = [
    { id: 'sc-youtube', name: 'YouTube', url: 'https://www.youtube.com', icon: '' },
    { id: 'sc-gmail', name: 'Gmail', url: 'https://mail.google.com', icon: '' },
    { id: 'sc-mis', name: 'College MIS', url: 'https://mis.college.edu', icon: '' },
    { id: 'sc-chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com', icon: '' },
    { id: 'sc-github', name: 'GitHub', url: 'https://github.com', icon: '' },
    { id: 'sc-spotify', name: 'Spotify', url: 'https://open.spotify.com', icon: '' }
  ];

  let shortcuts = [];

  function cloneDefaults() {
    return DEFAULT_SHORTCUTS.map((item) => ({ ...item }));
  }

  function normalizeUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    const withProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const parsed = new URL(withProtocol);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }
      return parsed.href;
    } catch (_err) {
      return null;
    }
  }

  function getHostname(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (_err) {
      return url;
    }
  }

  function getMonogram(name) {
    const words = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return String(name || '?').trim().slice(0, 2).toUpperCase() || '?';
  }

  function createSvgIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('icon-svg-sm');

    if (type === 'edit') {
      const path1 = document.createElementNS(svgNS, 'path');
      path1.setAttribute('d', 'M12 20h9');
      const path2 = document.createElementNS(svgNS, 'path');
      path2.setAttribute('d', 'M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z');
      svg.append(path1, path2);
    } else if (type === 'delete') {
      const l1 = document.createElementNS(svgNS, 'line');
      l1.setAttribute('x1', '18');
      l1.setAttribute('y1', '6');
      l1.setAttribute('x2', '6');
      l1.setAttribute('y2', '18');
      const l2 = document.createElementNS(svgNS, 'line');
      l2.setAttribute('x1', '6');
      l2.setAttribute('y1', '6');
      l2.setAttribute('x2', '18');
      l2.setAttribute('y2', '18');
      svg.append(l1, l2);
    } else if (type === 'plus') {
      const l1 = document.createElementNS(svgNS, 'line');
      l1.setAttribute('x1', '12');
      l1.setAttribute('y1', '5');
      l1.setAttribute('x2', '12');
      l1.setAttribute('y2', '19');
      const l2 = document.createElementNS(svgNS, 'line');
      l2.setAttribute('x1', '5');
      l2.setAttribute('y1', '12');
      l2.setAttribute('x2', '19');
      l2.setAttribute('y2', '12');
      svg.append(l1, l2);
    }
    return svg;
  }

  async function saveShortcuts() {
    if (window.PortalStorage) {
      await window.PortalStorage.set({ [STORAGE_KEY]: shortcuts });
    }
  }

  async function loadShortcuts() {
    if (!window.PortalStorage) {
      shortcuts = cloneDefaults();
      return;
    }
    const data = await window.PortalStorage.get([STORAGE_KEY]);
    if (Array.isArray(data[STORAGE_KEY])) {
      shortcuts = data[STORAGE_KEY].filter(
        (item) => item && typeof item.name === 'string' && typeof item.url === 'string'
      );
    } else {
      shortcuts = cloneDefaults();
      await saveShortcuts();
    }
  }

  function buildShortcutIcon(shortcut) {
    const wrap = document.createElement('div');
    wrap.className = 'shortcut-icon-wrap';

    const customIcon = (shortcut.icon || '').trim();
    if (customIcon) {
      const emojiSpan = document.createElement('span');
      emojiSpan.className = 'shortcut-emoji';
      emojiSpan.textContent = customIcon;
      wrap.appendChild(emojiSpan);
      return wrap;
    }

    const monogram = document.createElement('span');
    monogram.className = 'shortcut-monogram';
    monogram.textContent = getMonogram(shortcut.name);
    monogram.hidden = true;

    const host = getHostname(shortcut.url);
    const img = document.createElement('img');
    img.className = 'shortcut-favicon';
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;

    img.addEventListener('error', () => {
      img.hidden = true;
      monogram.hidden = false;
    });

    img.addEventListener('load', () => {
      // If Google returns a tiny 16x16 generic globe placeholder, keep it crisp or show monogram if failed
      if (img.naturalWidth === 0) {
        img.hidden = true;
        monogram.hidden = false;
      }
    });

    wrap.append(img, monogram);
    return wrap;
  }

  function renderShortcuts() {
    const grid = document.getElementById('shortcuts-grid');
    const countEl = document.getElementById('shortcuts-count');
    if (!grid) return;

    grid.textContent = '';

    shortcuts.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'shortcut-card';
      card.setAttribute('role', 'listitem');

      const link = document.createElement('a');
      link.className = 'shortcut-link';
      link.href = item.url;
      link.title = `${item.name} (${item.url})`;

      const iconWrap = buildShortcutIcon(item);

      const nameEl = document.createElement('span');
      nameEl.className = 'shortcut-name';
      nameEl.textContent = item.name;

      const hostEl = document.createElement('span');
      hostEl.className = 'shortcut-host';
      hostEl.textContent = getHostname(item.url);

      link.append(iconWrap, nameEl, hostEl);

      const controls = document.createElement('div');
      controls.className = 'shortcut-controls';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'shortcut-ctrl-btn';
      editBtn.title = `Edit ${item.name}`;
      editBtn.setAttribute('aria-label', `Edit ${item.name}`);
      editBtn.appendChild(createSvgIcon('edit'));
      editBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        openModal(item);
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'shortcut-ctrl-btn is-delete';
      deleteBtn.title = `Delete ${item.name}`;
      deleteBtn.setAttribute('aria-label', `Delete ${item.name}`);
      deleteBtn.appendChild(createSvgIcon('delete'));
      deleteBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        deleteShortcut(item.id);
      });

      controls.append(editBtn, deleteBtn);
      card.append(link, controls);
      grid.appendChild(card);
    });

    // Add Custom Shortcut tile
    const addTile = document.createElement('button');
    addTile.type = 'button';
    addTile.className = 'shortcut-add-tile';
    addTile.setAttribute('aria-label', 'Add custom shortcut');

    const plusCircle = document.createElement('span');
    plusCircle.className = 'add-plus-circle';
    plusCircle.appendChild(createSvgIcon('plus'));

    const addLabel = document.createElement('span');
    addLabel.textContent = 'Add Custom';

    addTile.append(plusCircle, addLabel);
    addTile.addEventListener('click', () => openModal(null));
    grid.appendChild(addTile);

    if (countEl) {
      const n = shortcuts.length;
      countEl.textContent = `${n} ${n === 1 ? 'portal' : 'portals'} linked`;
    }
  }

  function showFormError(message) {
    const errorEl = document.getElementById('shortcut-form-error');
    if (!errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function openModal(shortcutToEdit) {
    const backdrop = document.getElementById('shortcut-modal-backdrop');
    const titleEl = document.getElementById('shortcut-modal-title');
    const idInput = document.getElementById('shortcut-id');
    const nameInput = document.getElementById('shortcut-name');
    const urlInput = document.getElementById('shortcut-url');
    const iconInput = document.getElementById('shortcut-icon');
    const deleteBtn = document.getElementById('btn-delete-shortcut-modal');

    if (!backdrop || !nameInput || !urlInput) return;

    showFormError('');

    if (shortcutToEdit) {
      if (titleEl) titleEl.textContent = 'Edit Portal Shortcut';
      if (idInput) idInput.value = shortcutToEdit.id;
      nameInput.value = shortcutToEdit.name;
      urlInput.value = shortcutToEdit.url;
      if (iconInput) iconInput.value = shortcutToEdit.icon || '';
      if (deleteBtn) deleteBtn.hidden = false;
    } else {
      if (titleEl) titleEl.textContent = 'Add Portal Shortcut';
      if (idInput) idInput.value = '';
      nameInput.value = '';
      urlInput.value = '';
      if (iconInput) iconInput.value = '';
      if (deleteBtn) deleteBtn.hidden = true;
    }

    backdrop.hidden = false;
    nameInput.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById('shortcut-modal-backdrop');
    if (backdrop) {
      backdrop.hidden = true;
    }
    showFormError('');
  }

  async function deleteShortcut(id) {
    const target = shortcuts.find((s) => s.id === id);
    if (!target) return;
    shortcuts = shortcuts.filter((s) => s.id !== id);
    await saveShortcuts();
    renderShortcuts();
    closeModal();
    if (window.PortalApp && window.PortalApp.showToast) {
      window.PortalApp.showToast(`Removed "${target.name}"`);
    }
  }

  async function resetDefaults() {
    shortcuts = cloneDefaults();
    await saveShortcuts();
    renderShortcuts();
    if (window.PortalApp && window.PortalApp.showToast) {
      window.PortalApp.showToast('Default shortcuts restored');
    }
  }

  function bindModalEvents() {
    const backdrop = document.getElementById('shortcut-modal-backdrop');
    const form = document.getElementById('shortcut-form');
    const closeBtn = document.getElementById('btn-close-shortcut-modal');
    const cancelBtn = document.getElementById('btn-cancel-shortcut-modal');
    const deleteBtn = document.getElementById('btn-delete-shortcut-modal');
    const headerAddBtn = document.getElementById('btn-add-shortcut-header');

    if (headerAddBtn) {
      headerAddBtn.addEventListener('click', () => openModal(null));
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (backdrop) {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) {
          closeModal();
        }
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => {
        const id = document.getElementById('shortcut-id')?.value;
        if (id) deleteShortcut(id);
      });
    }

    if (form) {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const id = document.getElementById('shortcut-id')?.value.trim() || '';
        const name = document.getElementById('shortcut-name')?.value.trim() || '';
        const rawUrl = document.getElementById('shortcut-url')?.value.trim() || '';
        const icon = document.getElementById('shortcut-icon')?.value.trim() || '';

        if (!name) {
          showFormError('Please enter a shortcut name.');
          return;
        }

        const safeUrl = normalizeUrl(rawUrl);
        if (!safeUrl) {
          showFormError('Please enter a valid http:// or https:// website URL.');
          return;
        }

        if (id) {
          shortcuts = shortcuts.map((item) =>
            item.id === id ? { ...item, name, url: safeUrl, icon } : item
          );
        } else {
          shortcuts.push({
            id: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name,
            url: safeUrl,
            icon
          });
        }

        await saveShortcuts();
        renderShortcuts();
        closeModal();

        if (window.PortalApp && window.PortalApp.showToast) {
          window.PortalApp.showToast(id ? `Updated "${name}"` : `Added "${name}"`);
        }
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && backdrop && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  async function init() {
    await loadShortcuts();
    renderShortcuts();
    bindModalEvents();
  }

  window.PortalShortcuts = {
    init,
    openModal,
    closeModal,
    resetDefaults
  };
})();

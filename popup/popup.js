(() => {
  'use strict';

  const I18n = window.FastProxyI18n;
  const locale = I18n ? I18n.detectLocale() : 'ru';
  window.__FP_LOCALE__ = locale;

  function t(key) {
    return I18n ? I18n.t(key, locale) : key;
  }

  const $ = (id) => document.getElementById(id);

  const els = {
    statusLine: $('statusLine'),
    toggleBtn: $('toggleBtn'),
    globeLabel: $('globeLabel'),
    hintText: $('hintText'),
    notice: $('notice'),
    openSettings: $('openSettings'),
    openSupport: $('openSupport'),
    supportPanel: $('supportPanel'),
    supportBtnText: $('supportBtnText'),
    settingsBtnText: $('settingsBtnText'),
    settingsView: $('settingsView'),
    mainView: $('mainView'),
    backBtn: $('backBtn'),
    saveSettings: $('saveSettings'),
    cancelSettings: $('cancelSettings'),
    settingsTitle: $('settingsTitle'),
    brandSub: $('brandSub'),
    langBadge: $('langBadge'),
    // settings
    displayIcon: $('displayIcon'),
    cloudflare: $('cloudflare'),
    userProxy: $('userProxy'),
    proxyMenu: $('proxyMenu'),
    dropProxy: $('dropProxy'),
    host: $('host'),
    port: $('port'),
    userDomains: $('userDomains'),
    domainsMenu: $('domainsMenu'),
    noProxy: $('noProxy'),
    onlyProxy: $('onlyProxy'),
    addProxy: $('addProxy'),
    allProxy: $('allProxy'),
    message: $('message'),
    ver: $('ver'),
    uid: $('uid'),
    // labels
    labelDisplayIcon: $('labelDisplayIcon'),
    labelCloudflare: $('labelCloudflare'),
    labelUserProxy: $('labelUserProxy'),
    labelUserDomains: $('labelUserDomains'),
    labelNoProxy: $('labelNoProxy'),
    labelOnlyProxy: $('labelOnlyProxy'),
    labelAddProxy: $('labelAddProxy'),
    labelAllProxy: $('labelAllProxy'),
    proxyHelp: $('proxyHelp'),
    domainsHelp: $('domainsHelp')
  };

  function storageGet(keys) {
    return new Promise((resolve) => chrome.storage.local.get(keys, (v) => resolve(v || {})));
  }
  function storageSet(obj) {
    return new Promise((resolve) => chrome.storage.local.set(obj, resolve));
  }
  function sendMessage(msg) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(msg, (resp) => {
          if (chrome.runtime.lastError) {
            resolve(null);
            return;
          }
          resolve(resp);
        });
      } catch {
        resolve(null);
      }
    });
  }

  function showNotice(text, type) {
    els.notice.textContent = text || '';
    els.notice.className = 'notice' + (text ? ' show' : '') + (type ? ' ' + type : '');
  }

  function setMsg(text, type) {
    els.message.textContent = text || '';
    els.message.className = 'msg' + (type ? ' ' + type : '');
  }

  function applyI18n() {
    const lang = (locale || 'ru').split('-')[0].toUpperCase();
    els.langBadge.textContent = lang.slice(0, 3);
    els.brandSub.textContent = t('brandSub');
    els.settingsBtnText.textContent = t('settings');
    els.supportBtnText.textContent = t('support');
    els.settingsTitle.textContent = t('settings');
    els.saveSettings.textContent = t('save');
    els.cancelSettings.textContent = t('cancel');
    els.labelDisplayIcon.textContent = t('labelDisplayIcon');
    els.labelCloudflare.textContent = t('labelCloudflare');
    els.labelUserProxy.textContent = t('labelUserProxy');
    els.labelUserDomains.textContent = t('labelUserDomains');
    els.labelNoProxy.textContent = t('noProxy');
    els.labelOnlyProxy.textContent = t('onlyProxy');
    els.labelAddProxy.textContent = t('addProxy');
    els.labelAllProxy.textContent = t('allProxy');
    els.proxyHelp.textContent = t('proxyHelp');
    els.domainsHelp.textContent = t('domainsHelp');
    document.documentElement.lang = (locale || 'ru').toLowerCase();
  }

  function setToggleUI(enabled) {
    els.toggleBtn.classList.toggle('on', !!enabled);
    els.toggleBtn.classList.toggle('off', !enabled);
    els.toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    els.globeLabel.textContent = enabled ? t('on') : t('off');
    els.statusLine.textContent = enabled ? t('statusOn') : t('statusOff');
    els.statusLine.classList.toggle('on', !!enabled);
    els.hintText.textContent = enabled ? t('hintOn') : t('hintOff');
  }

  async function getProxyControlLevel() {
    const resp = await sendMessage({ apply: 'err' });
    return resp && resp.ext ? resp.ext : null;
  }

  async function refreshState() {
    const st = await storageGet(['isEnabled', 'pac']);
    const level = await getProxyControlLevel();
    if (level === 'controlled_by_other_extensions' && st.isEnabled) {
      setToggleUI(false);
      showNotice(t('errControlled'), 'warn');
      return { ...st, level };
    }
    showNotice('');
    setToggleUI(Boolean(st.isEnabled));
    return { ...st, level };
  }

  // ---------- Simple tag input ----------
  function isValidDomain(value) {
    if (typeof value !== 'string') return false;
    const v = value.trim().toLowerCase();
    if (!v) return false;
    // allow *.example.com, example.com, sub.example.com
    // reject protocol/path/spaces
    if (v.includes('://') || v.includes('/') || v.includes(' ')) return false;
    // punycode or plain
    const re = /^(?:\*\.)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$/i;
    const reSimple = /^(?:\*\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
    return re.test(v) || reSimple.test(v);
  }

  function createTagEditor(container) {
    const tags = [];
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'tag-entry';
    input.placeholder = container.dataset.placeholder || '*.example.com';
    input.autocomplete = 'off';
    input.spellcheck = false;

    function render() {
      container.querySelectorAll('.tag').forEach((n) => n.remove());
      tags.forEach((tag, idx) => {
        const chip = document.createElement('span');
        chip.className = 'tag';
        const text = document.createElement('span');
        text.className = 'tag-text';
        text.textContent = tag;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tag-remove';
        btn.setAttribute('aria-label', 'Remove');
        btn.textContent = '×';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          tags.splice(idx, 1);
          render();
        });
        chip.appendChild(text);
        chip.appendChild(btn);
        container.insertBefore(chip, input);
      });
    }

    function addTag(raw) {
      const v = String(raw || '').trim().toLowerCase();
      if (!v) return false;
      if (!isValidDomain(v)) {
        setMsg(t('msgInvalidDomain') + ': ' + v, 'error');
        return false;
      }
      if (!tags.includes(v)) tags.push(v);
      render();
      return true;
    }

    function addFromInput() {
      const raw = input.value;
      if (!raw.trim()) return;
      // split by comma/space
      const parts = raw.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
      let ok = true;
      for (const p of parts) {
        if (!addTag(p)) { ok = false; break; }
      }
      if (ok) setMsg('');
      input.value = '';
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',' ) {
        e.preventDefault();
        addFromInput();
      } else if (e.key === 'Backspace' && !input.value && tags.length) {
        tags.pop();
        render();
      }
    });
    input.addEventListener('blur', () => { addFromInput(); });

    container.addEventListener('click', () => input.focus());
    container.appendChild(input);
    render();

    return {
      getTags() { return tags.slice(); },
      setTags(arr) {
        tags.length = 0;
        if (Array.isArray(arr)) {
          for (const v of arr) {
            const s = String(v || '').trim().toLowerCase();
            if (s && isValidDomain(s) && !tags.includes(s)) tags.push(s);
          }
        }
        render();
      },
      clear() { tags.length = 0; render(); },
      input
    };
  }

  const tagEditors = {
    noProxyDomains: createTagEditor($('noProxyTags')),
    onlyProxyDomains: createTagEditor($('onlyProxyTags')),
    addProxyDomains: createTagEditor($('addProxyTags'))
  };

  function showMain() {
    els.settingsView.classList.remove('show');
    els.settingsView.setAttribute('aria-hidden', 'true');
    els.mainView.style.display = 'block';
  }
  function showSettings() {
    els.mainView.style.display = 'none';
    els.settingsView.classList.add('show');
    els.settingsView.setAttribute('aria-hidden', 'false');
    setMsg('');
  }

  function syncSubpanels() {
    els.proxyMenu.classList.toggle('show', els.userProxy.checked);
    els.domainsMenu.classList.toggle('show', els.userDomains.checked);
  }

  async function loadSettingsToUI() {
    const st = await storageGet([
      'icon', 'cloudflare', 'user_proxy', 'user_proxy_type', 'user_proxy_http', 'user_proxy_port',
      'userDomains', 'noProxy', 'onlyProxy', 'addProxy', 'allProxy',
      'noProxyDomains', 'onlyProxyDomains', 'addProxyDomains', 'uid'
    ]);

    els.displayIcon.checked = Boolean(st.icon);
    els.cloudflare.checked = Boolean(st.cloudflare);
    els.userProxy.checked = Boolean(st.user_proxy);
    els.dropProxy.value = (st.user_proxy_type === 'SOCKS5') ? 'SOCKS5' : 'PROXY';
    els.host.value = st.user_proxy_http || '';
    els.port.value = st.user_proxy_port || '';

    els.userDomains.checked = Boolean(st.userDomains);
    els.noProxy.checked = Boolean(st.noProxy);
    els.onlyProxy.checked = Boolean(st.onlyProxy);
    els.addProxy.checked = Boolean(st.addProxy);
    els.allProxy.checked = Boolean(st.allProxy);

    tagEditors.noProxyDomains.setTags(st.noProxyDomains || []);
    tagEditors.onlyProxyDomains.setTags(st.onlyProxyDomains || []);
    tagEditors.addProxyDomains.setTags(st.addProxyDomains || []);

    els.uid.textContent = st.uid ? String(st.uid) : '';
    els.uid.title = st.uid ? String(st.uid) : '';
    try { els.ver.textContent = 'v' + (chrome.runtime.getManifest().version || ''); } catch { els.ver.textContent = ''; }

    syncSubpanels();
  }

  function validateAndBuildSettings() {
    const next = {};
    next.icon = !!els.displayIcon.checked;
    next.cloudflare = !!els.cloudflare.checked;

    const useProxy = !!els.userProxy.checked;
    const host = els.host.value.trim();
    const port = els.port.value.trim();
    const type = els.dropProxy.value === 'SOCKS5' ? 'SOCKS5' : 'PROXY';

    if (useProxy) {
      const portNum = Number(port);
      const hostOk = host.length >= 1 && !/\s/.test(host);
      const portOk = /^\d+$/.test(port) && portNum > 0 && portNum <= 65535;
      if (!hostOk || !portOk) {
        return { error: t('msgProxyError') };
      }
      next.user_proxy = true;
      next.user_proxy_type = type;
      next.user_proxy_http = host;
      next.user_proxy_port = String(portNum);
    } else {
      next.user_proxy = false;
      next.user_proxy_type = type;
      next.user_proxy_http = host;
      next.user_proxy_port = port;
    }

    const userDomains = !!els.userDomains.checked;
    const noProxy = !!els.noProxy.checked;
    const onlyProxy = !!els.onlyProxy.checked;
    const addProxy = !!els.addProxy.checked;
    const allProxy = !!els.allProxy.checked;

    const noProxyDomains = tagEditors.noProxyDomains.getTags();
    const onlyProxyDomains = tagEditors.onlyProxyDomains.getTags();
    const addProxyDomains = tagEditors.addProxyDomains.getTags();

    if (!userDomains) {
      next.userDomains = false;
      next.noProxy = false;
      next.onlyProxy = false;
      next.addProxy = false;
      next.allProxy = false;
      // keep domain lists saved so user doesn't lose them
      next.noProxyDomains = noProxyDomains;
      next.onlyProxyDomains = onlyProxyDomains;
      next.addProxyDomains = addProxyDomains;
      return { ok: true, next };
    }

    if (!noProxy && !onlyProxy && !addProxy && !allProxy) {
      return { error: t('msgSelectRule') };
    }

    // Conflict rules (mirror original intent, simplified)
    if (onlyProxy && addProxy) return { error: t('msgConflict') };
    if (noProxy && onlyProxy) return { error: t('msgConflict') };
    if (allProxy && (onlyProxy || addProxy)) return { error: t('msgConflict') };

    // Rules that require own proxy
    if ((onlyProxy || addProxy || allProxy) && !useProxy) {
      return { error: t('msgNeedOwnProxy') };
    }

    if (noProxy && noProxyDomains.length === 0) return { error: t('msgDomainsEmpty') };
    if (onlyProxy && onlyProxyDomains.length === 0) return { error: t('msgDomainsEmpty') };
    if (addProxy && addProxyDomains.length === 0) return { error: t('msgDomainsEmpty') };
    if (noProxy && addProxy) {
      // both lists required
      if (noProxyDomains.length === 0 || addProxyDomains.length === 0) return { error: t('msgDomainsEmpty') };
    }
    if (noProxy && allProxy) {
      if (noProxyDomains.length === 0) return { error: t('msgDomainsEmpty') };
    }

    next.userDomains = true;
    next.noProxy = noProxy;
    next.onlyProxy = onlyProxy;
    next.addProxy = addProxy;
    next.allProxy = allProxy;
    next.noProxyDomains = noProxyDomains;
    next.onlyProxyDomains = onlyProxyDomains;
    next.addProxyDomains = addProxyDomains;

    return { ok: true, next };
  }

  async function saveSettings() {
    // commit any pending tag input
    ['noProxyDomains','onlyProxyDomains','addProxyDomains'].forEach((k) => {
      const inp = tagEditors[k].input;
      if (inp && inp.value.trim()) inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    });

    const res = validateAndBuildSettings();
    if (res.error) {
      setMsg(res.error, 'error');
      return;
    }
    await storageSet(res.next);
    await sendMessage({ apply: 'rebuild' });
    setMsg(t('msgSaved'), 'success');
  }

  async function onToggle() {
    const st = await storageGet(['isEnabled', 'pac']);
    const enabling = !st.isEnabled;

    if (enabling) {
      if (!st.pac || typeof st.pac !== 'string' || st.pac.length < 10) {
        // No config yet
        showNotice(t('errNoConfig'), 'warn');
        setToggleUI(false);
        await storageSet({ isEnabled: false });
        return;
      }
      await storageSet({ isEnabled: true });
      setToggleUI(true);
      showNotice('');
      await sendMessage({ apply: 'rebuild' });
      // verify control
      const level = await getProxyControlLevel();
      if (level === 'controlled_by_other_extensions') {
        showNotice(t('errControlled'), 'warn');
      }
    } else {
      await storageSet({ isEnabled: false });
      setToggleUI(false);
      showNotice('');
      await sendMessage({ apply: 'rebuild' });
    }
  }

  function bindEvents() {
    els.toggleBtn.addEventListener('click', onToggle);

    els.openSettings.addEventListener('click', async () => {
      await loadSettingsToUI();
      showSettings();
    });
    els.backBtn.addEventListener('click', async () => {
      setMsg('');
      await loadSettingsToUI(); // reset unsaved edits
      showMain();
      await refreshState();
    });
    els.cancelSettings.addEventListener('click', async () => {
      setMsg('');
      await loadSettingsToUI();
      showMain();
      await refreshState();
    });
    els.saveSettings.addEventListener('click', saveSettings);

    els.openSupport.addEventListener('click', () => {
      els.supportPanel.classList.toggle('show');
    });

    els.userProxy.addEventListener('change', syncSubpanels);
    els.userDomains.addEventListener('change', () => {
      syncSubpanels();
      if (!els.userDomains.checked) {
        els.noProxy.checked = false;
        els.onlyProxy.checked = false;
        els.addProxy.checked = false;
        els.allProxy.checked = false;
      }
    });

    // keep "allProxy" mutually sensible with others
    els.allProxy.addEventListener('change', () => {
      if (els.allProxy.checked) {
        els.onlyProxy.checked = false;
        els.addProxy.checked = false;
      }
    });
    els.onlyProxy.addEventListener('change', () => {
      if (els.onlyProxy.checked) {
        els.allProxy.checked = false;
        els.addProxy.checked = false;
        els.noProxy.checked = false;
      }
    });
    els.addProxy.addEventListener('change', () => {
      if (els.addProxy.checked) {
        els.allProxy.checked = false;
        els.onlyProxy.checked = false;
      }
    });
    els.noProxy.addEventListener('change', () => {
      if (els.noProxy.checked) {
        els.onlyProxy.checked = false;
      }
    });
  }

  async function init() {
    applyI18n();
    bindEvents();
    await loadSettingsToUI();
    await refreshState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

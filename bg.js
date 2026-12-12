(() => {
  'use strict';

  const M = 86400000;
  let errBadge = false;

  const storage = {
    get: (keys) => new Promise((resolve) => chrome.storage.local.get(keys, (v) => resolve(v || {}))),
    set: (obj) => new Promise((resolve) => chrome.storage.local.set(obj, resolve)),
    async isEmpty(key) {
      const v = await this.get(key);
      if (v == null) return true;
      if (typeof v === 'object' && !(key in v)) return Object.keys(v).length === 0;
      const val = v[key];
      return val === undefined || val === null || (typeof val === 'object' && !Array.isArray(val) && Object.keys(val).length === 0);
    }
  };

  const now = () => Date.now();
  const utc0 = () => new Date(0).toUTCString();
  const utcNow = () => new Date().toUTCString();

  function safeURL(u) {
    try { return new URL(u); } catch { return null; }
  }

  async function hasAllUrls() {
    return new Promise((resolve) => {
      try {
        chrome.permissions.getAll((p) => resolve(Boolean(p && p.origins && p.origins.includes('<all_urls>'))));
      } catch { resolve(false); }
    });
  }

  function setIcon(path, title) {
    try { chrome.action.setIcon({ path }); } catch {}
    try { chrome.action.setTitle({ title: title || 'FastProxy VPN Online' }); } catch {}
  }

  function setBadge(text, color) {
    try { chrome.action.setBadgeText({ text: text || '' }); } catch {}
    if (color) { try { chrome.action.setBadgeBackgroundColor({ color }); } catch {} }
  }

  async function getControlLevel() {
    try {
      const s = await new Promise((resolve) => chrome.proxy.settings.get({}, resolve));
      return s && s.levelOfControl;
    } catch { return null; }
  }

  function isMobile() {
    try { return Boolean(navigator.userAgentData && navigator.userAgentData.mobile); } catch { return false; }
  }

  async function applyDnr(dnr) {
    try {
      const existing = await chrome.declarativeNetRequest.getDynamicRules();
      const removeRuleIds = existing.map((r) => r.id);
      const update = { removeRuleIds };
      if (dnr && Array.isArray(dnr.addRules) && dnr.addRules.length) {
        // Filter to valid-looking rules
        update.addRules = dnr.addRules.filter((r) => r && typeof r.id === 'number');
      }
      await chrome.declarativeNetRequest.updateDynamicRules(update);
    } catch (e) {
      // ignore DNR errors to avoid breaking proxy
    }
  }

  function pickBrowserStartPage() {
    try {
      const brands = (navigator.userAgentData && navigator.userAgentData.brands) || [];
      for (const b of brands) {
        const name = (b && b.brand) || '';
        if (name === 'Microsoft Edge') return 'common/start_edge.html';
        if (name === 'YaBrowser' || name === 'Yandex') return 'common/start_yandex.html';
      }
    } catch {}
    return 'common/start_chrome.html';
  }

  async function fetchJsonWithFallback(urls, body, ifModifiedSince) {
    for (let i = 0; i < urls.length; i++) {
      const base = urls[i];
      try {
        const url = base + (base.includes('?') ? '&' : '?') + 'uid=' + encodeURIComponent(body.uid || '');
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'If-Modified-Since': ifModifiedSince || utc0(),
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });
        if (res.status === 304) return { status: 304 };
        if (res.status === 403) return { status: 403 };
        if (res.status === 206) return { status: 206 };
        if (!res.ok) {
          if (i === urls.length - 1) return { status: res.status, error: true };
          continue;
        }
        const ct = res.headers.get('content-type') || '';
        if (ct.indexOf('application/json') === -1) {
          if (i === urls.length - 1) return { status: 200, error: true };
          continue;
        }
        const data = await res.json();
        return { status: 200, data };
      } catch (e) {
        if (i === urls.length - 1) return { status: 0, error: true };
      }
    }
    return { status: 0, error: true };
  }

  async function fetchTextWithFallback(urls, body, ifModifiedSince) {
    for (let i = 0; i < urls.length; i++) {
      const base = urls[i];
      try {
        const url = base + (base.includes('?') ? '&' : '?') + 'uid=' + encodeURIComponent(body.uid || '');
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'If-Modified-Since': ifModifiedSince || utc0(),
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });
        if (res.status === 304) return { status: 304 };
        if (!res.ok) {
          if (i === urls.length - 1) return { status: res.status, error: true };
          continue;
        }
        const ct = res.headers.get('content-type') || '';
        if (ct.indexOf('application/x-ns-proxy-autoconfig') === -1 && ct.indexOf('text/plain') === -1 && ct.indexOf('application/json') === -1) {
          // still try to read text; some servers mislabel
        }
        const text = await res.text();
        if (!text || text.length < 10) {
          if (i === urls.length - 1) return { status: 200, error: true };
          continue;
        }
        return { status: 200, text };
      } catch (e) {
        if (i === urls.length - 1) return { status: 0, error: true };
      }
    }
    return { status: 0, error: true };
  }

  let updatingConfig = false;
  let firstRunPending = false;

  async function updateConfig(force) {
    if (updatingConfig && !force) return;
    if (force) firstRunPending = true;
    updatingConfig = true;
    try {
      if (!(await hasAllUrls())) {
        await disableProxy();
        return;
      }
      if (isMobile()) {
        try { await chrome.tabs.create({ url: 'common/unsupported.html' }); } catch {}
        return;
      }

      const st = await storage.get(['uid', 'start', 'config', 'time', 'ctime', 'dnr', 'sn', 'version']);
      const manifest = chrome.runtime.getManifest();
      const body = {
        uid: st.uid,
        ver: manifest.version,
        extid: chrome.runtime.id,
        start: st.start,
        sn: st.sn
      };

      const age = now() - new Date(st.ctime || 0).getTime();
      const ttl = Math.max(60, Number(st.time) || 60) * 1000;
      if (!force && age < 50 * ttl) {
        // still fresh enough; but make sure proxy is applied
        await applyProxyFromState();
        return;
      }

      const configUrls = Array.isArray(st.config) ? st.config.slice() : [];
      if (!configUrls.length) return;

      const result = await fetchJsonWithFallback(configUrls, body, st.ctime || utc0());
      if (result.status === 304) {
        await storage.set({ ctime: utcNow() });
        await applyDnr(st.dnr);
        await updateData(false);
        return;
      }
      if (result.status === 403) {
        try { chrome.management.uninstallSelf(); } catch {}
        return;
      }
      if (result.status === 206) {
        try { await chrome.tabs.create({ url: 'common/update.html' }); } catch {}
        return;
      }
      if (result.error || !result.data) {
        await updateData(false);
        return;
      }

      const u = result.data;
      const next = { ctime: utcNow() };

      if (Array.isArray(u.c)) next.config = u.c.map((x) => x && x.d).filter(Boolean);
      if (Array.isArray(u.d)) next.data = u.d.map((x) => x && x.d).filter(Boolean);
      if (Array.isArray(u.dnr)) next.dnr = { addRules: u.dnr.filter(Boolean) };
      if (Array.isArray(u.a)) next.auth = u.a;
      // intentionally ignore u.ad (ads/tracking payload)
      if (u.j) next.ip = u.j;
      if (u.u) next.u = u.u;
      if (u.ut != null) next.ut = Number(u.ut);
      if (u.t != null) next.time = Number(u.t);

      await storage.set(next);
      await applyDnr(next.dnr || { addRules: [] });
      await updateData(false);
    } catch (e) {
      // swallow to keep service worker stable
    } finally {
      updatingConfig = false;
      firstRunPending = false;
    }
  }

  async function updateData(force) {
    try {
      if (!(await hasAllUrls())) {
        await disableProxy();
        return;
      }
      const st = await storage.get(['data', 'uid', 'start', 'dtime', 'isEnabled']);
      const manifest = chrome.runtime.getManifest();
      const body = {
        uid: st.uid,
        ver: manifest.version,
        extid: chrome.runtime.id,
        start: st.start
      };

      const dataUrls = Array.isArray(st.data) ? st.data.slice() : [];
      if (!dataUrls.length) {
        // no PAC data yet; keep disabled state but don't crash
        if (st.isEnabled) await applyProxyFromState();
        return;
      }

      const result = await fetchTextWithFallback(dataUrls, body, st.dtime || utc0());
      if (result.status === 304) {
        await storage.set({ dtime: utcNow() });
        await applyProxyFromState();
        return;
      }
      if (result.error || !result.text) {
        await applyProxyFromState();
        return;
      }
      await storage.set({ pac: result.text, dtime: utcNow() });
      await applyProxyFromState();
    } catch (e) {
      // ignore
    }
  }

  function buildPac(basePac, st, session) {
    let pac = basePac || '';
    if (!pac) return '';

    const userProxyEnabled = Boolean(st.user_proxy);
    const userProxyType = st.user_proxy_type || 'PROXY';
    const userProxyHost = st.user_proxy_http || '';
    const userProxyPort = st.user_proxy_port || '';
    const userProxyString = (userProxyEnabled && userProxyHost && userProxyPort)
      ? `${userProxyType} ${userProxyHost}:${userProxyPort};`
      : '';

    // Replace user proxy marker if present (original format used /* ... */ markers)
    if (userProxyEnabled && userProxyString) {
      const re = /(\/\*[\w\s]+\*\/)([\w\s]+)(\/\*[\w\s]+\*\/)/gi;
      pac = pac.replace(re, `$1'${userProxyString}'$3`);
    }

    // Session flags
    const created = Date.now();
    const browserStarted = Boolean(session && session.browserStarted);
    const active = !browserStarted;
    pac = pac.replace(
      /(\/\*\*\*[\w\s]+\*\*\*\/)([\w\s\S]*?)(\/\*\*\*[\w\s]+\*\*\*\/)/gi,
      `$1\n\t\t\t\t\tlet active = ${active};\n\t\t\t\t\tlet created = ${created};\n\t\t\t\t\tlet started = Date.now();\n\t\t\t\t$3`
    );

    const noProxy = Boolean(st.noProxy);
    const onlyProxy = Boolean(st.onlyProxy);
    const addProxy = Boolean(st.addProxy);
    const allProxy = Boolean(st.allProxy);
    const noProxyDomains = Array.isArray(st.noProxyDomains) ? st.noProxyDomains : [];
    const onlyProxyDomains = Array.isArray(st.onlyProxyDomains) ? st.onlyProxyDomains : [];
    const addProxyDomains = Array.isArray(st.addProxyDomains) ? st.addProxyDomains : [];

    // Escape values for safe embedding in single-quoted JS string
    const safeHost = String(userProxyHost).replace(/['\\]/g, '');
    const safePort = String(userProxyPort).replace(/['\\]/g, '');
    const safeType = (userProxyType === 'SOCKS5' || userProxyType === 'PROXY') ? userProxyType : 'PROXY';
    const safeProxyString = (userProxyEnabled && safeHost && safePort) ? `${safeType} ${safeHost}:${safePort};` : '';

    const injected = `\n\t\t\t\t\tconst CLOUDFLARE = ${Boolean(st.cloudflare)};\n\t\t\t\t\tconst USER_OWN_PROXY = ${userProxyEnabled};\n\t\t\t\t\tconst USER_OWN_PROXY_STRING = '${safeProxyString}';\n\t\t\t\t\tconst USER_NO_PROXY = ${noProxy};\n\t\t\t\t\tconst USER_ONLY_PROXY = ${onlyProxy};\n\t\t\t\t\tconst USER_ADD_PROXY = ${addProxy};\n\t\t\t\t\tconst USER_ALL_PROXY = ${allProxy};\n\t\t\t\t\tconst USER_NO_PROXY_ARRAY = ${JSON.stringify(noProxyDomains)};\n\t\t\t\t\tconst USER_ONLY_PROXY_ARRAY = ${JSON.stringify(onlyProxyDomains)};\n\t\t\t\t\tconst USER_ADD_PROXY_ARRAY = ${JSON.stringify(addProxyDomains)};\n\t\t\t\t\tfunction __fp_match(arr, host) {\n\t\t\t\t\t\tif (!arr || !arr.length) return false;\n\t\t\t\t\t\tfor (let i = 0; i < arr.length; i++) {\n\t\t\t\t\t\t\tconst p = arr[i];\n\t\t\t\t\t\t\tif (!p) continue;\n\t\t\t\t\t\t\tif (p === host) return true;\n\t\t\t\t\t\t\tif (p[0] === '*') {\n\t\t\t\t\t\t\t\tconst suf = p.slice(1); // like .domain.com or domain.com\n\t\t\t\t\t\t\t\tif (suf && host.endsWith(suf.replace(/^\\./, ''))) {\n\t\t\t\t\t\t\t\t\t// ensure boundary\n\t\t\t\t\t\t\t\t\tconst bare = suf.replace(/^\\./, '');\n\t\t\t\t\t\t\t\t\tif (host === bare || host.endsWith('.' + bare)) return true;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t\treturn false;\n\t\t\t\t\t}\n\t\t\t\t\tif (USER_NO_PROXY && __fp_match(USER_NO_PROXY_ARRAY, host)) return 'DIRECT';\n\t\t\t\t\tif (USER_ONLY_PROXY && USER_OWN_PROXY && USER_OWN_PROXY_STRING) {\n\t\t\t\t\t\tif (__fp_match(USER_ONLY_PROXY_ARRAY, host)) return USER_OWN_PROXY_STRING;\n\t\t\t\t\t\treturn 'DIRECT';\n\t\t\t\t\t}\n\t\t\t\t\tif (USER_ADD_PROXY && USER_OWN_PROXY && USER_OWN_PROXY_STRING) {\n\t\t\t\t\t\tif (__fp_match(USER_ADD_PROXY_ARRAY, host)) return USER_OWN_PROXY_STRING;\n\t\t\t\t\t}\n\t\t\t\t\tif (USER_ALL_PROXY && USER_OWN_PROXY && USER_OWN_PROXY_STRING) {\n\t\t\t\t\t\treturn USER_OWN_PROXY_STRING;\n\t\t\t\t\t}\n\t\t\t\t`;

    pac = pac.replace(/(\/\*\*[\w\s]+\*\*\/)([\w\s\S]*?)(\/\*\*[\w\s]+\*\*\/)/gi, `$1${injected}$3`);
    return pac;
  }

  async function disableProxy() {
    try { await new Promise((resolve) => chrome.proxy.settings.clear({}, resolve)); } catch {}
    setBadge('');
    setIcon('icon-disabled.png', 'FastProxy: выкл');
  }

  async function applyProxyFromState() {
    try {
      if (!(await hasAllUrls())) {
        await disableProxy();
        return;
      }
      const st = await storage.get([
        'isEnabled', 'pac', 'icon', 'cloudflare', 'user_proxy', 'user_proxy_type', 'user_proxy_http', 'user_proxy_port',
        'noProxy', 'onlyProxy', 'addProxy', 'allProxy', 'noProxyDomains', 'onlyProxyDomains', 'addProxyDomains'
      ]);

      if (!st.isEnabled) {
        await disableProxy();
        return;
      }
      if (!st.pac || typeof st.pac !== 'string' || st.pac.length < 10) {
        await disableProxy();
        return;
      }

      const session = await new Promise((resolve) => {
        try { chrome.storage.session.get('browserStarted', resolve); } catch { resolve({}); }
      });
      const pac = buildPac(st.pac, st, session || {});
      try { await chrome.storage.session.set({ browserStarted: true }); } catch {}

      const config = { mode: 'pac_script', pacScript: { data: pac, mandatory: false } };
      await new Promise((resolve) => chrome.proxy.settings.set({ value: config, scope: 'regular' }, resolve));

      const level = await getControlLevel();
      if (level === 'controlled_by_this_extension' || level === 'controllable_by_this_extension') {
        errBadge = false;
        if (st.icon) { setBadge('•', '#2ee6a6'); } else { setBadge(''); }
        setIcon('icon-enabled.png', 'FastProxy: вкл');
      } else if (level === 'controlled_by_other_extensions') {
        errBadge = true;
        setIcon('icon-disabled.png', 'FastProxy: конфликт');
        setBadge('!', '#f21a1a');
        try { await new Promise((resolve) => chrome.proxy.settings.clear({}, resolve)); } catch {}
      } else {
        // unknown, still show enabled icon optimistically
        if (st.icon) { setBadge('•', '#2ee6a6'); } else { setBadge(''); }
        setIcon('icon-enabled.png', 'FastProxy: вкл');
      }
    } catch (e) {
      // keep silent
    }
  }

  function normalizeAuthEntry(str) {
    // format "domain:username:password"
    const s = String(str || '');
    const idx1 = s.indexOf(':');
    if (idx1 === -1) return null;
    const idx2 = s.indexOf(':', idx1 + 1);
    if (idx2 === -1) return null;
    return {
      domain: s.slice(0, idx1),
      username: s.slice(idx1 + 1, idx2),
      password: s.slice(idx2 + 1)
    };
  }

  async function onAuthRequired(details, callback) {
    try {
      const st = await storage.get(['auth']);
      const authList = Array.isArray(st.auth) ? st.auth : [];
      const parsed = authList.map((a) => normalizeAuthEntry(a && a.c ? a.c : a)).filter(Boolean);
      if (details && details.isProxy) {
        const host = details.challenger && details.challenger.host;
        const match = parsed.find((x) => x.domain === host) || (parsed.length === 1 ? parsed[0] : null);
        if (match) {
          callback({ authCredentials: { username: match.username, password: match.password } });
          return;
        }
      }
    } catch {}
    try { callback(); } catch {}
  }

  function onMessage(msg, sender, sendResponse) {
    (async () => {
      try {
        if (!msg || typeof msg !== 'object') return;
        if (msg.apply === 'rebuild') {
          await applyProxyFromState();
          try { sendResponse({ ok: true }); } catch {}
          return;
        }
        if (msg.apply === 'err') {
          const level = await getControlLevel();
          try { sendResponse({ ext: level }); } catch {}
          return;
        }
        if (msg.getState) {
          const st = await storage.get(null);
          try { sendResponse({ ok: true, state: st }); } catch {}
          return;
        }
      } catch (e) {
        try { sendResponse({ ok: false, error: String(e && e.message || e) }); } catch {}
      }
    })();
    return true;
  }

  async function onAlarm(alarm) {
    if (!alarm || !alarm.name) return;
    if (alarm.name === 'refresh') {
      await updateConfig(false);
    }
  }

  async function onInstalled(details) {
    try {
      if (details && details.reason === 'install') {
        const url = pickBrowserStartPage();
        try { await chrome.tabs.create({ url }); } catch {}
      }
    } catch {}
  }

  async function onStartup() {
    try {
      await applyProxyFromState();
    } catch {}
  }

  async function onPermissionsRemoved(p) {
    try {
      if (p && Array.isArray(p.origins) && p.origins.includes('<all_urls>')) {
        await storage.set({ isEnabled: false });
        await disableProxy();
        setIcon('icon-disabled.png', 'FastProxy: нет доступа');
        try { chrome.action.disable(); } catch {}
        try { await chrome.tabs.create({ url: 'common/error.html' }); } catch {}
        await applyDnr({ addRules: [] });
      }
    } catch {}
  }

  async function onPermissionsAdded(p) {
    try {
      if (p && Array.isArray(p.origins) && p.origins.includes('<all_urls>')) {
        try { chrome.action.enable(); } catch {}
        await storage.set({ isEnabled: true });
        await updateConfig(true);
      }
    } catch {}
  }

  async function onProxySettingsChanged(details) {
    try {
      const st = await storage.get(['isEnabled']);
      if (!st.isEnabled) return;
      if (details && details.levelOfControl === 'controlled_by_other_extensions') {
        errBadge = true;
        setIcon('icon-disabled.png', 'FastProxy: конфликт');
        setBadge('!', '#f21a1a');
        try { await new Promise((resolve) => chrome.proxy.settings.clear({}, resolve)); } catch {}
      }
      if (details && details.levelOfControl === 'controllable_by_this_extension') {
        // Re-apply our proxy if we were enabled
        await applyProxyFromState();
      }
      if (details && details.levelOfControl === 'controlled_by_this_extension') {
        errBadge = false;
        setBadge('');
        setIcon('icon-enabled.png', 'FastProxy: вкл');
      }
    } catch {}
  }

  async function ensureDefaults() {
    const manifest = chrome.runtime.getManifest();
    const defaults = {
      time: 60,
      config: [
        'https://c1.onlineconfig.top/chrome/config.txt',
        'https://c2.onlineconfig.top/chrome/config.txt'
      ],
      ctime: utc0(),
      dtime: utc0(),
      start: now(),
      uid: `xxxxxxxx-xxxx-xxxx-xxxx-xxxx-v.${manifest.version}`.replace(/x/g, () => {
        const r = (Math.random() * 16) | 0;
        return r.toString(16);
      }),
      isEnabled: true,
      icon: true,
      cloudflare: false,
      user_proxy: false,
      user_proxy_type: 'PROXY',
      user_proxy_http: '',
      user_proxy_port: '',
      userDomains: false,
      noProxy: false,
      onlyProxy: false,
      addProxy: false,
      allProxy: false,
      noProxyDomains: [],
      onlyProxyDomains: [],
      addProxyDomains: [],
      version: manifest.version
    };

    const current = await storage.get(Object.keys(defaults));
    const toSet = {};
    for (const [k, v] of Object.entries(defaults)) {
      if (current[k] === undefined) toSet[k] = v;
    }
    // Always refresh version
    toSet.version = manifest.version;
    if (Object.keys(toSet).length) await storage.set(toSet);
  }

  function setupAlarms() {
    try {
      chrome.alarms.clear('refresh', () => {
        chrome.alarms.create('refresh', { periodInMinutes: 10, delayInMinutes: 1 });
      });
    } catch {}
  }

  function registerListeners() {
    try { chrome.runtime.onInstalled.addListener(onInstalled); } catch {}
    try { chrome.runtime.onStartup.addListener(onStartup); } catch {}
    try { chrome.runtime.onMessage.addListener(onMessage); } catch {}
    try { chrome.alarms.onAlarm.addListener(onAlarm); } catch {}
    try { chrome.permissions.onRemoved.addListener(onPermissionsRemoved); } catch {}
    try { chrome.permissions.onAdded.addListener(onPermissionsAdded); } catch {}
    try { chrome.proxy.settings.onChange.addListener(onProxySettingsChanged); } catch {}

    try {
      chrome.webRequest.onAuthRequired.addListener(
        (details, callback) => { onAuthRequired(details, callback); },
        { urls: ['<all_urls>'] },
        ['asyncBlocking']
      );
    } catch (e) {
      // Some builds may not support asyncBlocking in same way; try without
      try {
        chrome.webRequest.onAuthRequired.addListener(
          (details, callback) => { onAuthRequired(details, callback); },
          { urls: ['<all_urls>'] },
          ['blocking']
        );
      } catch {}
    }
  }

  async function init() {
    registerListeners();
    setupAlarms();
    await ensureDefaults();
    try { chrome.runtime.setUninstallURL('https://fastproxy.online/'); } catch {}

    if (!(await hasAllUrls())) {
      try { await chrome.tabs.create({ url: 'common/error.html' }); } catch {}
      try { chrome.action.disable(); } catch {}
      await disableProxy();
      return;
    }

    // Apply current state quickly, then refresh config in background
    await applyProxyFromState();
    updateConfig(false);
  }

  init();
})();



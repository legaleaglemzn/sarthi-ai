const CACHE_NAME = 'asr-smart-junior-v10';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const DB_NAME = 'ASR_EJunior_Vault';
const DB_VERSION = 2;

let swTasks = [];
let swSettings = { courtBriefTime: '17:00', reminderSound: 'bell' };
let swNotifiedKeys = new Set();
let swTimers = [];

// ==================== INDEXEDDB HELPER INSIDE SERVICE WORKER ====================
function openSwDB() {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('bare_acts')) db.createObjectStore('bare_acts', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('case_docs')) db.createObjectStore('case_docs', { keyPath: 'docId' });
        if (!db.objectStoreNames.contains('reminders_sync')) db.createObjectStore('reminders_sync', { keyPath: 'key' });
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => resolve(null);
    } catch (err) {
      resolve(null);
    }
  });
}

async function swDbGet(key) {
  const db = await openSwDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('reminders_sync', 'readonly');
      const req = tx.objectStore('reminders_sync').get(key);
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function swDbPut(key, value) {
  const db = await openSwDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('reminders_sync', 'readwrite');
      tx.objectStore('reminders_sync').put({ key, value });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) { resolve(false); }
  });
}

// ==================== DATE & REMINDER MATCHING HELPERS ====================
function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseIso(str) {
  if (!str || !str.includes('-')) return new Date();
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function fmtTime12(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return '9:00 AM';
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}
function isTaskDueToday(t, now) {
  const iso = fmtDate(now);
  if (t.repeat === 'daily') return true;
  if (t.repeat === 'workdays') return now.getDay() !== 0;
  if (t.repeat === 'weekly') return parseIso(t.date).getDay() === now.getDay();
  if (t.repeat === 'monthly') return parseIso(t.date).getDate() === now.getDate();
  return t.date === iso;
}

async function hydrateSwState() {
  const savedTasks = await swDbGet('tasks');
  const savedSettings = await swDbGet('settings');
  const savedNotified = await swDbGet('notified');
  if (Array.isArray(savedTasks)) swTasks = savedTasks;
  if (savedSettings && typeof savedSettings === 'object') swSettings = { ...swSettings, ...savedSettings };
  if (Array.isArray(savedNotified)) swNotifiedKeys = new Set(savedNotified.slice(-200));
}

async function markNotified(key) {
  swNotifiedKeys.add(key);
  await swDbPut('notified', [...swNotifiedKeys].slice(-200));
}

// ==================== SHOW ANDROID TRAY NOTIFICATION + TRIGGER BELL ====================
async function showTrayNotification(title, body, taskId = null, tagKey = null) {
  const isSilent = swSettings.reminderSound === 'mute';
  const opts = {
    body: body || 'ASR Smart Junior Reminder',
    icon: './icon-192.png',
    badge: './icon-192.png',
    vibrate: [220, 100, 220, 100, 280],
    tag: tagKey || ('asr-notif-' + Date.now()),
    renotify: true,
    requireInteraction: true,
    silent: isSilent,
    data: { taskId, title, body, url: './index.html' },
    actions: taskId ? [
      { action: 'done', title: 'Done (पूरा)' },
      { action: 'snooze', title: 'Snooze 10m' }
    ] : []
  };

  try {
    await self.registration.showNotification(title, opts);
  } catch (e) {
    // Fallback without actions if browser restricts actions
    delete opts.actions;
    try { await self.registration.showNotification(title, opts); } catch (e2) {}
  }

  // Notify any active/minimized app tab to chime the Gentle Temple Bell sound
  try {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      c.postMessage({ type: 'REMINDER_FIRED', title, body, taskId, tagKey });
    }
  } catch (e) {}
}

// ==================== CHECK DUE & SCHEDULE UPCOMING REMINDERS ====================
async function checkAndScheduleReminders() {
  await hydrateSwState();
  swTimers.forEach((id) => clearTimeout(id));
  swTimers = [];

  const now = new Date();
  const today = fmtDate(now);
  const nowMs = now.getTime();
  const nowMins = now.getHours() * 60 + now.getMinutes();

  // 1. Check & schedule each pending task
  for (const t of swTasks) {
    if (!t || t.status !== 'pending') continue;
    if (t.repeat !== 'once' && t.lastCompletedDate === today) continue;
    if (!isTaskDueToday(t, now)) continue;

    const [th, tm] = (t.time || '09:00').split(':').map(Number);
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), th || 0, tm || 0, 0, 0);
    const diffMs = target.getTime() - nowMs;
    const key = `t_${t.id}_${today}_${t.time || '09:00'}`;

    if (swNotifiedKeys.has(key)) continue;

    const labelBody = t.court
      ? `${t.title} (${t.court}) — ${fmtTime12(t.time || '09:00')}`
      : `${t.title} — ${fmtTime12(t.time || '09:00')}`;

    // If due right now or missed within last 30 minutes -> fire immediately!
    if (diffMs <= 1500 && diffMs >= -30 * 60 * 1000) {
      await markNotified(key);
      await showTrayNotification('ASR Smart Junior Reminder', labelBody, t.id, key);
    } else if (diffMs > 1500 && diffMs <= 60 * 60 * 1000) {
      // Exact millisecond timer inside SW for anything due within next 60 minutes
      const timerId = setTimeout(async () => {
        await hydrateSwState();
        if (swNotifiedKeys.has(key)) return;
        const fresh = swTasks.find((x) => x.id === t.id);
        if (!fresh || fresh.status !== 'pending') return;
        await markNotified(key);
        await showTrayNotification('ASR Smart Junior Reminder', labelBody, t.id, key);
      }, diffMs);
      swTimers.push(timerId);
    }
  }

  // 2. Daily 2:00 PM Pending-Date Check
  if (nowMins >= 840 && nowMins <= 870 && !swNotifiedKeys.has('2pm_' + today)) {
    const pendingCount = swTasks.filter((t) => t.status === 'pending' && t.repeat === 'once' && t.type !== 'expiry' && t.date <= today).length;
    if (pendingCount > 0) {
      await markNotified('2pm_' + today);
      await showTrayNotification('2:00 PM Pending Court Dates', `${pendingCount} मुकदमे की अगली तारीख भरना बाकी है।`, null, '2pm_' + today);
    }
  }

  // 3. Daily Cause List Briefing Time
  const [bh, bm] = (swSettings.courtBriefTime || '17:00').split(':').map(Number);
  const briefMins = (bh || 17) * 60 + (bm || 0);
  if (nowMins >= briefMins && nowMins <= briefMins + 20 && !swNotifiedKeys.has('brief_' + today)) {
    await markNotified('brief_' + today);
    await showTrayNotification('Daily Cause List Briefing', 'आगामी 7 कार्य-दिवसों की कोर्ट सूची देखें — Rajvardhan And Associates', null, 'brief_' + today);
  }
}

// ==================== LIFECYCLE EVENTS ====================
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== 'asr-share-temp').map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => checkAndScheduleReminders())
  );
});

// ==================== MESSAGES FROM APP.JS ====================
self.addEventListener('message', (e) => {
  const msg = e.data || {};

  if (msg.type === 'SYNC_REMINDERS') {
    e.waitUntil((async () => {
      if (Array.isArray(msg.tasks)) { swTasks = msg.tasks; await swDbPut('tasks', swTasks); }
      if (msg.settings) { swSettings = { ...swSettings, ...msg.settings }; await swDbPut('settings', swSettings); }
      await checkAndScheduleReminders();
    })());
    return;
  }

  if (msg.type === 'SHOW_NOW') {
    e.waitUntil(showTrayNotification(msg.title || 'ASR Smart Junior', msg.body || '', msg.taskId || null, msg.tag || null));
    return;
  }

  if (msg.type === 'TEST_DELAYED') {
    const delayMs = Math.min(30000, Math.max(2000, Number(msg.delayMs || 5000)));
    e.waitUntil(new Promise((resolve) => {
      setTimeout(async () => {
        await showTrayNotification(
          'ASR Smart Junior — Background Test',
          'बधाई हो! फोन के ड्रॉप-डाउन नोटिफिकेशन मेनू में रिमाइंडर सही तरह से आ गया है।',
          null,
          'asr-test-' + Date.now()
        );
        resolve();
      }, delayMs);
    }));
    return;
  }

  if (msg.type === 'HEARTBEAT_CHECK') {
    e.waitUntil(checkAndScheduleReminders());
  }
});

// Periodic Background Sync (when supported by Chrome Android)
self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'asr-reminder-check') {
    e.waitUntil(checkAndScheduleReminders());
  }
});

// ==================== NOTIFICATION TRAY CLICK & ACTION BUTTONS ====================
self.addEventListener('notificationclick', (e) => {
  const action = e.action;
  const data = e.notification.data || {};
  e.notification.close();

  if (action === 'snooze' && data.taskId) {
    // Reschedule 10 minutes later directly from the drop-down notification!
    e.waitUntil(new Promise((resolve) => {
      setTimeout(async () => {
        await showTrayNotification('Snoozed Reminder (10 Min)', data.body || data.title, data.taskId, 'snooze-' + Date.now());
        resolve();
      }, 10 * 60 * 1000);
    }));
    return;
  }

  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (action === 'done' && data.taskId) {
      for (const c of list) {
        c.postMessage({ type: 'MARK_TASK_DONE', taskId: data.taskId });
      }
      return;
    }
    for (const client of list) {
      if ('focus' in client) return client.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow('./index.html');
  })());
});

// ==================== FETCH + SHARE TARGET ====================
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  if (e.request.method === 'POST' && url.searchParams.get('shared') === '1') {
    e.respondWith((async () => {
      try {
        const formData = await e.request.formData();
        const sharedText = [formData.get('title'), formData.get('text'), formData.get('url')].filter(Boolean).join('\n');
        const files = formData.getAll('media').filter((f) => f && typeof f.arrayBuffer === 'function');
        const cache = await caches.open('asr-share-temp');
        const oldKeys = await cache.keys();
        await Promise.all(oldKeys.map((k) => cache.delete(k)));

        await cache.put('/_shared_text', new Response(sharedText || ''));
        const meta = [];
        for (let i = 0; i < files.length; i++) {
          const f = files[i];
          const key = `/_shared_file_${i}`;
          meta.push({ key, name: f.name || `shared_${i + 1}`, type: f.type || 'application/octet-stream' });
          await cache.put(key, new Response(f, { headers: { 'Content-Type': f.type || 'application/octet-stream' } }));
        }
        await cache.put('/_shared_meta', new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } }));
      } catch (err) {}
      return Response.redirect('./index.html?fromShare=1', 303);
    })());
    return;
  }

  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

/* ==========================================================================
   ASR SMART JUNIOR — ENTERPRISE 3D + LIVE CLOUD ENGINE (v40.0 — STEP A + B)
   Creation Of Rajvardhan And Associates
   - Step A: 3D Tilt/Gyro, 180° 3D Flip Visiting Cards (4 Designs + vCard QR),
             Soft Haptics, UPI QR in Statements, 1-Tap Court Drafts & Vakalatnama,
             Sec. 4 Limitation Act Holiday-Aware Calculator
   - Step B: Chamber Encrypted Cloud Sync Engine (Mobile <-> Laptop + Instant
             Auto-Updating Client Companion PWA `client.html` + Zero-Config Snapshot)
   - Preserves: 5 Themes, Temple Bell + SW Tray Alerts, Client Dropdown + Misc,
                Bulk 50-100 Case Dictation, 2:00 PM Coral Alert, 1-Sec Streaming AI
   ========================================================================== */

// ==================== 1. CRISP SVG ICONS & HAPTICS ====================
const SVG = {
  cal: '<svg class="ico-svg sm" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4"/><path d="M8 2.5v4"/><path d="M3 10h18"/></svg>',
  clock: '<svg class="ico-svg sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  wa: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L3 21l1.95-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
  phone: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  pin: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  court: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M8 21h8"/><path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7z"/><path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7z"/></svg>',
  user: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  bell: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  folder: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
  file: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z"/><path d="M14 2.5v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
  edit: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  check: '<svg class="ico-svg sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  trash: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/></svg>',
  more: '<svg class="ico-svg sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
  globe: '<svg class="ico-svg sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13 13 0 0 1 0 18"/><path d="M12 3a13 13 0 0 0 0 18"/></svg>',
  download: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>',
  book: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  wallet: '<svg class="ico-svg sm" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M16 12h5.5"/></svg>',
  history: '<svg class="ico-svg sm" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
  phoneApp: '<svg class="ico-svg sm" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
  mic: '<svg class="ico-svg" viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><path d="M12 17.5V21.5"/><path d="M8.5 21.5h7"/></svg>',
  stop: '<svg class="ico-svg" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};

function hapticTap(ms = 12) {
  if (settings && settings.reminderSound === 'mute') return;
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}

function renderQrInto(el, dataText) {
  if (!el || !dataText) return;
  try {
    if (typeof window.qrcode === 'function') {
      const qr = window.qrcode(0, 'M');
      qr.addData(dataText);
      qr.make();
      el.innerHTML = qr.createImgTag(4, 2);
      return;
    }
  } catch (e) {}
  el.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=4&data=${encodeURIComponent(dataText)}" alt="QR Code" />`;
}

// ==================== 2. SAFE STORAGE & DATA MIGRATION ====================
const memFallback = {};
var assocSession = null;
function getScopedStoreKey(k) {
  if (assocSession && assocSession.isAssociate && k !== 'asr_v27_assoc_session_vault' && k !== 'asr_v27_principal_marker') {
    const pfx = assocSession.mode === 'independent' ? 'indep_' : 'assoc_sb_';
    return pfx + (assocSession.assocId || 'tmp') + '_' + k;
  }
  return k;
}
function storeGet(k, defVal) {
  const safeKey = getScopedStoreKey(k);
  try { const v = localStorage.getItem(safeKey); return v !== null ? JSON.parse(v) : defVal; }
  catch (e) { return (safeKey in memFallback) ? memFallback[safeKey] : defVal; }
}
let _safeVaultMirrorTm = null;
const _CRITICAL_VAULT_KEYS = new Set(['sarthi_v3_tasks', 'asr_v5_fees', 'asr_v5_expenses', 'asr_v8_cashbook', 'asr_v27_associates', 'asr_v18_portfolios', 'asr_v28_perm_audit', 'sarthi_v3_settings', 'asr_v7_directory', 'asr_v25_trash']);

function storeSet(k, val) {
  const safeKey = getScopedStoreKey(k);
  memFallback[safeKey] = val;
  try { localStorage.setItem(safeKey, JSON.stringify(val)); } catch (e) {}
  if (_CRITICAL_VAULT_KEYS.has(k) && (!assocSession || assocSession.mode === 'independent')) {
    clearTimeout(_safeVaultMirrorTm);
    _safeVaultMirrorTm = setTimeout(() => { mirrorChamberToSafeVault(true); }, 900);
  }
}

function getSafeVaultMirrorKey() {
  if (assocSession && assocSession.isAssociate && assocSession.mode === 'independent' && assocSession.assocId) {
    return 'chamber_safe_mirror_indep_' + assocSession.assocId;
  }
  return 'chamber_safe_mirror_principal';
}

async function mirrorChamberToSafeVault(silent = true) {
  try {
    if (assocSession && assocSession.isAssociate && assocSession.mode !== 'independent') return false;
    const snap = {
      savedAt: new Date().toISOString(),
      tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays,
      chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog, settings
    };
    await dbPut('reminders_sync', { key: getSafeVaultMirrorKey(), value: snap });
    if (!silent) showToast('✔ सेफ़्टी वॉल्ट (IndexedDB Mirror) तुरंत अपडेट व सुरक्षित हो गया!');
    return true;
  } catch (e) {
    if (!silent) showToast('सेफ़्टी वॉल्ट सिंक त्रुटि: ' + e.message);
    return false;
  }
}

async function autoRecoverFromSafeVaultIfNeeded() {
  try {
    if (assocSession && assocSession.isAssociate && assocSession.mode !== 'independent') return;
    // Only auto-recover if localStorage tasks + fees + expenses are completely empty!
    if ((tasks && tasks.length) || (feeLedger && feeLedger.length) || (associates && associates.length)) return;
    const rec = await dbGet('reminders_sync', getSafeVaultMirrorKey());
    const snap = rec && rec.value ? rec.value : null;
    if (!snap) return;
    const hasBackupData = (Array.isArray(snap.tasks) && snap.tasks.length) || (Array.isArray(snap.feeLedger) && snap.feeLedger.length) || (Array.isArray(snap.associates) && snap.associates.length);
    if (!hasBackupData) return;

    if (Array.isArray(snap.tasks)) { tasks = snap.tasks; storeSet('sarthi_v3_tasks', tasks); }
    if (Array.isArray(snap.feeLedger)) { feeLedger = snap.feeLedger; storeSet('asr_v5_fees', feeLedger); }
    if (Array.isArray(snap.expenseLedger)) { expenseLedger = snap.expenseLedger; storeSet('asr_v5_expenses', expenseLedger); }
    if (Array.isArray(snap.cashbook)) { cashbook = snap.cashbook; storeSet('asr_v8_cashbook', cashbook); }
    if (Array.isArray(snap.customActs)) { customActs = snap.customActs; storeSet('asr_v5_custom_acts', customActs); }
    if (Array.isArray(snap.chamberDirectory)) { chamberDirectory = snap.chamberDirectory; storeSet('asr_v7_directory', chamberDirectory); }
    if (snap.localHolidays) { localHolidays = snap.localHolidays; storeSet('asr_v5_local_holidays', localHolidays); }
    if (snap.clientPortfolios) { clientPortfolios = snap.clientPortfolios; storeSet('asr_v18_portfolios', clientPortfolios); }
    if (Array.isArray(snap.trashBin)) { trashBin = snap.trashBin; storeSet('asr_v25_trash', trashBin); }
    if (!assocSession && Array.isArray(snap.associates)) { associates = snap.associates; storeSet('asr_v27_associates', associates); }
    if (Array.isArray(snap.permanentAuditLog)) { mergePermanentAuditLogs(snap.permanentAuditLog); }
    renderDashboard(); renderDiary(); renderAccountsAll(); refreshClientDropdowns(); updateAssocCountBadge();
    showToast('🛡 सेफ़्टी वॉल्ट से आपका चैंबर डेटा ऑटो-रिकवर कर लिया गया!');
  } catch (e) {}
}

let _persistentStorageGranted = null;
async function requestPersistentBrowserStorage() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      const already = await navigator.storage.persisted();
      _persistentStorageGranted = already ? true : await navigator.storage.persist();
    }
  } catch (e) {}
}
requestPersistentBrowserStorage();

let settings = storeGet('sarthi_v3_settings', {
  brandName: 'ASR Smart Junior',
  provider: 'auto',
  apiKey: '',
  groqKey: '',
  orKey: '',
  model: 'gemini-flash-latest',
  customModel: '',
  groqModel: 'auto',
  groqDiscovered: [],
  courtBriefTime: '17:00',
  vcAdvName: 'Adv. Ankur S. Rajvardhan',
  vcRole: 'Advocate • Criminal, Civil & Revenue Law',
  vcPhone: '',
  vcUpi: '',
  vcAddr: 'District & Sessions Court, Muzaffarnagar & Jansath',
  vcDesign: 1,
  reminderSound: 'bell',
  theme: 'quantum',
  fontScale: '1',
  fontFamily: 'poppins',
  adminPin: '',
  isLocked: false,
  discoveredModels: [],
  ghToken: '',
  ghUsername: '',
  ghChamberGistId: '',
  smartTyping: true,
  waWebhookUrl: ''
});

if (['gemini-3.8-flash', 'gemini-4-hydrogen'].includes(settings.model)) settings.model = 'gemini-2.5-flash';
if (!settings.brandName || settings.brandName.includes('E-Junior') || settings.brandName.includes('सारथी')) settings.brandName = 'ASR Smart Junior';
const _oldThemeMap = { ivory: 'arctic', jade: 'champagne', obsidian: 'quantum', carbon: 'quantum', emerald: 'midnight', velvet: 'nebula', dark: 'midnight', light: 'arctic' };
if (_oldThemeMap[settings.theme]) settings.theme = _oldThemeMap[settings.theme];
if (!['arctic', 'champagne', 'midnight', 'quantum', 'nebula'].includes(settings.theme)) settings.theme = 'quantum';
if (!settings.fontFamily) settings.fontFamily = 'poppins';
if (typeof settings.smartTyping !== 'boolean') settings.smartTyping = true;
if (typeof settings.waWebhookUrl !== 'string') settings.waWebhookUrl = '';
if (typeof settings.orKey !== 'string') settings.orKey = '';
if (!settings.provider) settings.provider = 'auto';
if (!settings.groqModel) settings.groqModel = 'auto';
if (!settings.fontScale) settings.fontScale = '1';
if (!settings.vcAdvName) settings.vcAdvName = 'Adv. Ankur S. Rajvardhan';
if (!settings.vcRole) settings.vcRole = 'Advocate • Criminal, Civil & Revenue Law';
if (!settings.vcAddr) settings.vcAddr = 'District & Sessions Court, Muzaffarnagar & Jansath';
if (!settings.vcDesign) settings.vcDesign = 1;
if (!settings.reminderSound) settings.reminderSound = 'bell';
if (typeof settings.vcUpi !== 'string') settings.vcUpi = '';
if (typeof settings.ghToken !== 'string') settings.ghToken = '';
if (typeof settings.ghUsername !== 'string') settings.ghUsername = '';
if (typeof settings.ghChamberGistId !== 'string') settings.ghChamberGistId = '';
storeSet('sarthi_v3_settings', settings);

let tasks = storeGet('sarthi_v3_tasks', []);
let feeLedger = storeGet('asr_v5_fees', []);
let expenseLedger = storeGet('asr_v5_expenses', []);
let cashbook = storeGet('asr_v8_cashbook', []);
let customActs = storeGet('asr_v5_custom_acts', []);
let localHolidays = storeGet('asr_v5_local_holidays', {});
let chamberDirectory = storeGet('asr_v7_directory', []);
let chatHistory = storeGet('sarthi_v3_chat', []);
let waSentMap = storeGet('asr_v8_wa_sent', {});
let notifiedHistory = storeGet('asr_v10_notified', {});

let activeTab = 'home', diaryFilter = 'all', actCategoryFilter = 'all', diarySearchQuery = '', focusedCaseId = null;
let modalTaskId = null, editTaskId = null, activeFeePayId = null, activeCaseDocsId = null, pendingBareActId = null;
let sharedFilesBuffer = [], deferredInstallPrompt = null, savedPdfIds = new Set(), bulkParsedCases = [];
let calMonth = 0, selectedCalIso = '2027-01-26', pageTimers = [];
let activeClientShareCaseId = null, clientShareMode = 'single', activeOfficialMsgCaseId = null, portfolioDirty = false, _pfDebounce = null, editFeeId = null, quickCaseFeeId = null;
let clientPortfolios = storeGet('asr_v18_portfolios', {});
let trashBin = storeGet('asr_v25_trash', []);
let todaySortMode = storeGet('asr_v25_today_sort', 'time');
let activeWitnessCaseId = null, activeVnCaseId = null, vnRecorder = null, vnStream = null, vnChunks = [], vnTimerInt = null, vnSeconds = 0;
let homeSubView = 'dashboard', homeStatsFilter = 'all', advInboxSseList = [];
let associates = storeGet('asr_v27_associates', []);
let permanentAuditLog = storeGet('asr_v28_perm_audit', []);
let statsActorFilter = 'all', statsCategoryFilter = 'all';
let assocSseSource = null, principalAssocSseList = [];
let editingAssocId = null, sharingAssocId = null, assocCloudParams = null, assocPinUnlocked = false;
let assocActionLastTsMap = storeGet('asr_v27_assoc_ts', {});
let ntfyLastTsMap = storeGet('asr_v18_ntfy_ts', {});
let homeCaseScope = 'today';
let diaryViewMode = storeGet('asr_v40_diary_view', 'table');
let expandedCaseIds = new Set();
let activePeshiParchiCaseId = null;
let activePeshiParchiDataUrl = '';
let activePeshiClientIdx = 0;
let disposingCaseId = null;
let mobileStatsCol = 'principal';
let statsSharedAssocFilter = 'all';
let statsIndepAssocFilter = 'all';
let parchiSentMap = storeGet('asr_v29_parchi_sent', {});
let _assocSyncTimer = null;
let mediaRecorder = null, audioChunks = [], activeStream = null;

const MAX_ASSOCIATES = 60;
const ASSOC_GIST_FILE = 'associate.json';
const ASSOC_SESSION_CACHE = 'asr-assoc-session-v1';
const ASSOC_SESSION_KEY = '/_asr_assoc_session.json';

// ALL 26 GRANULAR PERMISSIONS (12 VISIBILITY + 14 ACTION RIGHTS — 100% ENFORCED IN UI + LOGIC + CLOUD FILTER!)
const ASSOC_PERMS_DEF = [
  // --- A. क्या देख सकते हैं (12 VISIBILITY RIGHTS) ---
  { key: 'view_dashboard',     group: 'view',   label: 'होम डैशबोर्ड व 7-दिन की सूची देखना',              desc: 'आज की पेशी सूची, आने वाले 7 दिन और 2:00 PM अलर्ट दिखेंगे।' },
  { key: 'view_cases',         group: 'view',   label: 'केस डायरी और मुकदमों की सूची देखना',              desc: 'Cases टैब और सभी मुकदमों का विवरण, धारा, थाना व इतिहास दिखेंगे।' },
  { key: 'view_client_phones', group: 'view',   label: 'क्लाइंट व विपक्षी के मोबाइल नंबर देखना',           desc: 'बंद रखने पर मोबाइल नंबर व सीधा कॉल/WA डेटा पूरी तरह छिपा रहेगा।' },
  { key: 'view_fees',          group: 'view',   label: 'फीस का हिसाब (तय / जमा / बकाया) देखना',           desc: 'बंद रखने पर फीस डेटा सहयोगी के फोन में भेजा ही नहीं जाएगा।' },
  { key: 'view_expenses',      group: 'view',   label: 'निजी केस खर्चा (हाजिरी माफी, नकल आदि) देखना',     desc: 'बंद रखने पर खर्चे का खाता पूरी तरह अदृश्य रहेगा।' },
  { key: 'view_cashbook',      group: 'view',   label: 'चैंबर कैशबुक (दैनिक आमदनी / दफ़्तर खर्चा) देखना', desc: 'बंद रखने पर दफ़्तर की आमदनी व खर्चा पूरी तरह छिपा रहेगा।' },
  { key: 'view_stats',         group: 'view',   label: 'क्लाइंट स्टैटिस्टिक्स (इंस्टॉल / विज़िट) देखना',   desc: 'होम का स्टैटिस्टिक्स टैब और केस कार्ड पर इंस्टॉल स्टेटस दिखेंगे।' },
  { key: 'view_analytics',     group: 'view',   label: 'मासिक चैंबर एनालिटिक्स व ग्राफ़ देखना',            desc: 'मासिक केस व कोर्ट-वार कार्यभार रिपोर्ट दिखेंगी।' },
  { key: 'view_messages',      group: 'view',   label: 'क्लाइंट के गुप्त संदेश, RSVP व भेंट अनुरोध देखना',  desc: 'बंद रखने पर गुप्त चैट व RSVP पूरी तरह छिपे रहेंगे।' },
  { key: 'view_library',       group: 'view',   label: 'Bare Acts, IPC↔BNS व 2027 कैलेंडर देखना',         desc: 'Acts & Cal टैब और ऑफलाइन कैलकुलेटर उपलब्ध रहेंगे।' },
  { key: 'view_directory',     group: 'view',   label: 'चैंबर व कोर्ट डायरेक्टरी देखना',                   desc: 'पेशकार, क्लर्क व अधिवक्ता डायरेक्टरी दिखेगी।' },
  { key: 'view_files_notes',   group: 'view',   label: 'केस फाइल लॉकर, गवाह सूची व वॉइस नोट देखना',       desc: 'केस कार्ड पर Files, Witnesses और Voice Note दिखेंगे।' },

  // --- B. क्या कार्य कर सकते हैं (14 ACTION RIGHTS) ---
  { key: 'act_update_date',      group: 'action', label: 'अगली तारीख, स्तर व आदेश सारांश चढ़ाना (Next Date)', desc: 'तारीख अपडेट करते ही आपके मास्टर ऐप व क्लाइंट पोर्टल पर लाइव सिंक होगा।' },
  { key: 'act_add_case',         group: 'action', label: 'नया मुकदमा जोड़ना (Add Case & Bulk OCR)',          desc: 'नया केस या डायरी फोटो OCR से केस दर्ज कर सकेंगे।' },
  { key: 'act_edit_case',        group: 'action', label: 'पुराना मुकदमा एडिट करना (Edit / Done / Restore)',  desc: 'केस नाम, धारा, थाना, मुलजिम व स्टेटस बदल सकेंगे।' },
  { key: 'act_delete_case',      group: 'action', label: 'मुकदमा डिलीट करना व Recycle Bin (Trash)',          desc: 'केस को Trash में भेजने व Restore करने का अधिकार।' },
  { key: 'act_share_portal',     group: 'action', label: 'क्लाइंट पोर्टल लिंक व WhatsApp रिमाइंडर भेजना',    desc: 'क्लाइंट को लाइव पोर्टल लिंक, QR व तारीख का WhatsApp भेज सकेंगे।' },
  { key: 'act_manage_portfolio', group: 'action', label: 'मल्टी-केस पोर्टफोलियो (3–7+ केस) मैनेज करना',      desc: 'Multi-Case पोर्टफोलियो व्यू और शेयरिंग।' },
  { key: 'act_add_fee',          group: 'action', label: 'नई फीस दर्ज करना / किश्त चढ़ाना (+ Receive)',       desc: 'केस की फीस या नई किश्त दर्ज करके लाइव सिंक कर सकेंगे।' },
  { key: 'act_edit_fee',         group: 'action', label: 'पुरानी फीस एडिट या डिलीट करना',                    desc: 'दर्ज की गई फीस में सुधार या हटाने का अधिकार।' },
  { key: 'act_manage_expense',   group: 'action', label: 'केस खर्चा जोड़ना / Paid-Due / डिलीट करना',         desc: 'हाजिरी माफी, नकल आदि खर्चे दर्ज व अपडेट कर सकेंगे।' },
  { key: 'act_manage_cashbook',  group: 'action', label: 'चैंबर कैशबुक में एंट्री जोड़ना / हटाना',           desc: 'दैनिक आमदनी व दफ़्तर खर्चा दर्ज कर सकेंगे।' },
  { key: 'act_send_notice',      group: 'action', label: 'क्लाइंट को गुप्त नोटिस भेजना व भेंट उत्तर देना',     desc: 'आधिकारिक संदेश भेज सकेंगे व भेंट अनुरोध स्वीकृत कर सकेंगे।' },
  { key: 'act_manage_witness',   group: 'action', label: 'गवाह (PW/DW/IO) जोड़ना व स्थिति बदलना',            desc: 'गवाह सूची में नाम जोड़ना व जिरह स्थिति अपडेट करना।' },
  { key: 'act_manage_files',     group: 'action', label: 'केस फाइल अपलोड व ऑफलाइन वॉइस नोट रिकॉर्ड करना',    desc: 'केस लॉकर में फोटो/PDF सेव व वॉइस नोट रिकॉर्ड करना।' },
  { key: 'act_use_ai',           group: 'action', label: 'AI Smart Junior चैट व Doc Scan उपयोग करना',        desc: 'AI चैट भी केवल उन्हीं अधिकारों तक सीमित रहेगी जो टिक किए हैं।' }
];

const ASSOC_PRESETS = {
  clerk: {
    view_dashboard: true, view_cases: true, view_client_phones: false, view_fees: false, view_expenses: false, view_cashbook: false,
    view_stats: false, view_analytics: false, view_messages: false, view_library: true, view_directory: true, view_files_notes: false,
    act_update_date: true, act_add_case: false, act_edit_case: false, act_delete_case: false, act_share_portal: true, act_manage_portfolio: false,
    act_add_fee: false, act_edit_fee: false, act_manage_expense: false, act_manage_cashbook: false, act_send_notice: false, act_manage_witness: false, act_manage_files: false, act_use_ai: false
  },
  active: {
    view_dashboard: true, view_cases: true, view_client_phones: true, view_fees: false, view_expenses: false, view_cashbook: false,
    view_stats: true, view_analytics: false, view_messages: true, view_library: true, view_directory: true, view_files_notes: true,
    act_update_date: true, act_add_case: true, act_edit_case: true, act_delete_case: false, act_share_portal: true, act_manage_portfolio: true,
    act_add_fee: false, act_edit_fee: false, act_manage_expense: false, act_manage_cashbook: false, act_send_notice: true, act_manage_witness: true, act_manage_files: true, act_use_ai: false
  },
  senior: {
    view_dashboard: true, view_cases: true, view_client_phones: true, view_fees: true, view_expenses: true, view_cashbook: false,
    view_stats: true, view_analytics: true, view_messages: true, view_library: true, view_directory: true, view_files_notes: true,
    act_update_date: true, act_add_case: true, act_edit_case: true, act_delete_case: false, act_share_portal: true, act_manage_portfolio: true,
    act_add_fee: true, act_edit_fee: false, act_manage_expense: true, act_manage_cashbook: false, act_send_notice: true, act_manage_witness: true, act_manage_files: true, act_use_ai: true
  }
};

// ==================== 3. INDEXEDDB VAULT (v2) ====================
let vaultDB = null;
function openVaultDB() {
  return new Promise((resolve) => {
    if (vaultDB) { resolve(vaultDB); return; }
    if (!('indexedDB' in window)) { resolve(null); return; }
    const req = indexedDB.open('ASR_EJunior_Vault', 3);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('bare_acts')) db.createObjectStore('bare_acts', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('case_docs')) db.createObjectStore('case_docs', { keyPath: 'docId' });
      if (!db.objectStoreNames.contains('reminders_sync')) db.createObjectStore('reminders_sync', { keyPath: 'key' });
      if (!db.objectStoreNames.contains('voice_notes')) db.createObjectStore('voice_notes', { keyPath: 'vnId' });
    };
    req.onsuccess = (e) => { vaultDB = e.target.result; resolve(vaultDB); };
    req.onerror = () => resolve(null);
  });
}
async function dbPut(s, o) { const db = await openVaultDB(); if (!db) return false; return new Promise(r => { const tx = db.transaction(s, 'readwrite'); tx.objectStore(s).put(o); tx.oncomplete = () => r(true); tx.onerror = () => r(false); }); }
async function dbGet(s, k) { const db = await openVaultDB(); if (!db) return null; return new Promise(r => { const req = db.transaction(s, 'readonly').objectStore(s).get(k); req.onsuccess = () => r(req.result || null); req.onerror = () => r(null); }); }
async function dbGetAll(s) { const db = await openVaultDB(); if (!db) return []; return new Promise(r => { const req = db.transaction(s, 'readonly').objectStore(s).getAll(); req.onsuccess = () => r(req.result || []); req.onerror = () => r([]); }); }
async function dbDelete(s, k) { const db = await openVaultDB(); if (!db) return false; return new Promise(r => { const tx = db.transaction(s, 'readwrite'); tx.objectStore(s).delete(k); tx.oncomplete = () => r(true); tx.onerror = () => r(false); }); }

// ==================== 4. 2027 HC CALENDAR & SEC. 4 WORKING-DAY LOGIC ====================
const HC_2027_HOLIDAYS = {
  '2027-01-14': 'Makar Sankranti (मकर संक्रांति)',
  '2027-01-26': 'Republic Day (गणतंत्र दिवस)',
  '2027-02-11': 'Basant Panchami* (बसंत पंचमी)',
  '2027-03-06': 'Maha Shivaratri* (महाशिवरात्रि)',
  '2027-03-10': 'Eid-ul-Fitr* (ईद-उल-फ़ित्र)',
  '2027-03-21': 'Holika Dahan* (होलिका दहन)',
  '2027-03-22': 'Holi / Dhulendi* (होली अवकाश)',
  '2027-03-26': 'Good Friday (गुड फ्राइडे)',
  '2027-04-14': 'Dr. B.R. Ambedkar Jayanti (अंबेडकर जयंती)',
  '2027-04-15': 'Ram Navami* (राम नवमी)',
  '2027-04-19': 'Mahavir Jayanti* (महावीर जयंती)',
  '2027-05-17': 'Eid-ul-Zuha / Bakrid* (ईद-उल-अज़हा)',
  '2027-05-20': 'Buddha Purnima* (बुद्ध पूर्णिमा)',
  '2027-06-16': 'Muharram* (मोहर्रम)',
  '2027-08-15': 'Independence Day (स्वतंत्रता दिवस)',
  '2027-08-17': 'Raksha Bandhan* (रक्षाबंधन)',
  '2027-08-25': 'Shri Krishna Janmashtami* (जन्माष्टमी)',
  '2027-10-02': 'Mahatma Gandhi Jayanti (गांधी जयंती)',
  '2027-10-09': 'Mahanavami / 2nd Sat* (महानवमी)',
  '2027-10-10': 'Vijayadashami / Dussehra* (विजयादशमी)',
  '2027-10-28': 'Narak Chaturdashi* (छोटी दीपावली)',
  '2027-10-29': 'Deepawali* (दीपावली)',
  '2027-10-30': 'Govardhan Puja* (गोवर्धन पूजा)',
  '2027-10-31': 'Bhai Dooj* (भाई दूज)',
  '2027-11-14': 'Guru Nanak Jayanti* (गुरु नानक जयंती)',
  '2027-12-25': 'Christmas Day (क्रिसमस)'
};

function getHolidayInfo(isoDate) {
  if (!isoDate) return null;
  const d = parseLocalDate(isoDate), reasons = [];
  if (localHolidays[isoDate]) reasons.push(`Local Holiday: ${localHolidays[isoDate]}`);
  if (HC_2027_HOLIDAYS[isoDate]) reasons.push(HC_2027_HOLIDAYS[isoDate]);
  if (d.getDay() === 0) reasons.push('Sunday (रविवार)');
  if (d.getDay() === 6 && d.getDate() >= 8 && d.getDate() <= 14) reasons.push('Second Saturday (द्वितीय शनिवार)');
  if (reasons.length) return { isHoliday: true, reason: reasons.join(' • ') };
  if (d.getFullYear() === 2027 && d.getMonth() === 5) return { isHoliday: false, summerCivilNote: 'June Civil Court Summer Vacation (Criminal Courts Open)' };
  return null;
}
function isCourtWorkingDay(d) { const info = getHolidayInfo(formatDateObj(d)); return !(info && info.isHoliday); }
function checkDateHolidayBanner(inputId, warnBoxId) {
  const iso = document.getElementById(inputId).value, box = document.getElementById(warnBoxId);
  if (!box) return;
  const info = getHolidayInfo(iso);
  if (info && info.isHoliday) {
    box.innerHTML = `<div class="alert-box alert-red" style="padding:10px 13px; font-size:0.86rem;"><b>Court Holiday (${niceDate(iso)}):</b> ${escapeHtml(info.reason)}<br><small>अस्वीकरण: अंतिम समय में माननीय उच्च न्यायालय द्वारा परिवर्तन संभव है—ताज़ा पुष्टि न्यायालय से करें।</small></div>`;
  } else if (info && info.summerCivilNote) {
    box.innerHTML = `<div class="alert-box alert-violet" style="padding:9px 13px; font-size:0.86rem;">${escapeHtml(info.summerCivilNote)}</div>`;
  } else { box.innerHTML = ''; }
}
function isDateUpdatePending(t) {
  if (!t || t.status !== 'pending' || t.repeat !== 'once' || t.type === 'expiry') return false;
  const today = todayStr(0);
  if (t.date < today) return true;
  if (t.date === today && new Date().getHours() >= 14) return true;
  return false;
}

// ==================== 5. 18 MAJOR BARE ACTS + IPC↔BNS ====================
const MAJOR_BARE_ACTS = [
  { id: 'bns_2023', cat: 'criminal', en: 'Bharatiya Nyaya Sanhita (BNS), 2023', hi: 'भारतीय न्याय संहिता, 2023', q: 'Bharatiya Nyaya Sanhita 2023 Hindi PDF official indiacode' },
  { id: 'bnss_2023', cat: 'criminal', en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023', hi: 'भारतीय नागरिक सुरक्षा संहिता, 2023', q: 'Bharatiya Nagarik Suraksha Sanhita 2023 Hindi PDF official indiacode' },
  { id: 'bsa_2023', cat: 'criminal', en: 'Bharatiya Sakshya Adhiniyam (BSA), 2023', hi: 'भारतीय साक्ष्य अधिनियम, 2023', q: 'Bharatiya Sakshya Adhiniyam 2023 Hindi PDF official indiacode' },
  { id: 'ipc_1860', cat: 'criminal', en: 'Indian Penal Code (IPC), 1860', hi: 'भारतीय दंड संहिता, 1860', q: 'Indian Penal Code 1860 Hindi PDF official indiacode' },
  { id: 'crpc_1973', cat: 'criminal', en: 'Code of Criminal Procedure (CrPC), 1973', hi: 'दंड प्रक्रिया संहिता, 1973', q: 'Code of Criminal Procedure 1973 Hindi PDF official indiacode' },
  { id: 'iea_1872', cat: 'criminal', en: 'Indian Evidence Act, 1872', hi: 'भारतीय साक्ष्य अधिनियम, 1872', q: 'Indian Evidence Act 1872 Hindi PDF official indiacode' },
  { id: 'cpc_1908', cat: 'civil', en: 'Code of Civil Procedure (CPC), 1908', hi: 'सिविल प्रक्रिया संहिता, 1908', q: 'Code of Civil Procedure 1908 Hindi PDF official indiacode' },
  { id: 'tpa_1882', cat: 'civil', en: 'Transfer of Property Act (TPA), 1882', hi: 'संपत्ति अंतरण अधिनियम, 1882', q: 'Transfer of Property Act 1882 Hindi PDF official indiacode' },
  { id: 'sra_1963', cat: 'civil', en: 'Specific Relief Act (SRA), 1963', hi: 'विनिर्दिष्ट अनुतोष अधिनियम, 1963', q: 'Specific Relief Act 1963 Hindi PDF official indiacode' },
  { id: 'ica_1872', cat: 'civil', en: 'Indian Contract Act, 1872', hi: 'भारतीय संविदा अधिनियम, 1872', q: 'Indian Contract Act 1872 Hindi PDF official indiacode' },
  { id: 'lim_1963', cat: 'civil', en: 'Limitation Act, 1963', hi: 'परिसीमा अधिनियम, 1963', q: 'Limitation Act 1963 Hindi PDF official indiacode' },
  { id: 'hma_1955', cat: 'civil', en: 'Hindu Marriage Act, 1955', hi: 'हिंदू विवाह अधिनियम, 1955', q: 'Hindu Marriage Act 1955 Hindi PDF official indiacode' },
  { id: 'ni_1881', cat: 'special', en: 'Negotiable Instruments Act, 1881', hi: 'परक्राम्य लिखत अधिनियम, 1881', q: 'Negotiable Instruments Act 1881 Hindi PDF official indiacode' },
  { id: 'ndps_1985', cat: 'special', en: 'NDPS Act, 1985', hi: 'स्वापक औषधि एवं मनःप्रभावी पदार्थ अधिनियम, 1985', q: 'NDPS Act 1985 Hindi PDF official indiacode' },
  { id: 'arms_1959', cat: 'special', en: 'Arms Act, 1959', hi: 'आयुध अधिनियम, 1959', q: 'Arms Act 1959 Hindi PDF official indiacode' },
  { id: 'dv_2005', cat: 'special', en: 'Domestic Violence Act, 2005', hi: 'घरेलू हिंसा से महिला संरक्षण अधिनियम, 2005', q: 'Protection of Women from Domestic Violence Act 2005 Hindi PDF indiacode' },
  { id: 'mv_1988', cat: 'special', en: 'Motor Vehicles Act, 1988', hi: 'मोटर यान अधिनियम, 1988', q: 'Motor Vehicles Act 1988 Hindi PDF official indiacode' },
  { id: 'uprc_2006', cat: 'special', en: 'UP Revenue Code, 2006', hi: 'उत्तर प्रदेश राजस्व संहिता, 2006', q: 'Uttar Pradesh Revenue Code 2006 Hindi PDF official' }
];

const SECTION_CONVERTER = [
  // ---- IPC <-> BNS (Bharatiya Nyaya Sanhita, 2023) — Complete Trial Court Master Table ----
  ['IPC 34', 'BNS 3(5)', 'Common Intention (सामान्य आशय)'],
  ['IPC 107', 'BNS 45', 'Abetment of a Thing (दुष्प्रेरण)'],
  ['IPC 109', 'BNS 49', 'Punishment of Abetment (दुष्प्रेरण का दंड)'],
  ['IPC 114', 'BNS 54', 'Abettor Present When Offence Committed'],
  ['IPC 120B', 'BNS 61(2)', 'Criminal Conspiracy (आपराधिक षड्यंत्र)'],
  ['IPC 143', 'BNS 189(2)', 'Unlawful Assembly (विधिविरुद्ध जमाव)'],
  ['IPC 147', 'BNS 191(2)', 'Rioting (बलवा)'],
  ['IPC 148', 'BNS 191(3)', 'Rioting with Deadly Weapon (घातक आयुध से बलवा)'],
  ['IPC 149', 'BNS 190', 'Unlawful Assembly — Common Object (सामान्य उद्देश्य)'],
  ['IPC 153A', 'BNS 196', 'Promoting Enmity Between Groups'],
  ['IPC 160', 'BNS 194(2)', 'Affray (दंगा)'],
  ['IPC 186', 'BNS 221', 'Obstructing Public Servant (लोक सेवक के कार्य में बाधा)'],
  ['IPC 188', 'BNS 223', 'Disobedience to Public Servant Order'],
  ['IPC 201', 'BNS 238', 'Causing Disappearance of Evidence (साक्ष्य मिटाना)'],
  ['IPC 272', 'BNS 274', 'Adulteration of Food or Drink (खाद्य अपमिश्रण)'],
  ['IPC 273', 'BNS 275', 'Sale of Noxious Food or Drink (अपायकर खाद्य विक्रय)'],
  ['IPC 279', 'BNS 281', 'Rash Driving on Public Way (लापरवाही से वाहन चलाना)'],
  ['IPC 294', 'BNS 296', 'Obscene Acts & Songs'],
  ['IPC 295A', 'BNS 299', 'Outraging Religious Feelings'],
  ['IPC 302', 'BNS 103(1)', 'Punishment for Murder (हत्या का दंड)'],
  ['IPC 304', 'BNS 105', 'Culpable Homicide not amounting to Murder (गैर-इरादतन हत्या)'],
  ['IPC 304A', 'BNS 106(1)', 'Causing Death by Negligence (उपेक्षा से मृत्यु)'],
  ['IPC 304B', 'BNS 80', 'Dowry Death (दहेज मृत्यु)'],
  ['IPC 306', 'BNS 108', 'Abetment of Suicide (आत्महत्या का दुष्प्रेरण)'],
  ['IPC 307', 'BNS 109(1)', 'Attempt to Murder (हत्या का प्रयास)'],
  ['IPC 308', 'BNS 110', 'Attempt to Commit Culpable Homicide'],
  ['IPC 323', 'BNS 115(2)', 'Voluntarily Causing Hurt (स्वेच्छया उपहति / मारपीट)'],
  ['IPC 324', 'BNS 118(1)', 'Hurt by Dangerous Weapon (खतरनाक हथियार से चोट)'],
  ['IPC 325', 'BNS 117(2)', 'Voluntarily Causing Grievous Hurt (घोर उपहति)'],
  ['IPC 326', 'BNS 118(2)', 'Grievous Hurt by Dangerous Weapon'],
  ['IPC 326A', 'BNS 124(1)', 'Acid Attack (तेज़ाब हमला)'],
  ['IPC 332', 'BNS 121(1)', 'Voluntarily Causing Hurt to Public Servant'],
  ['IPC 333', 'BNS 121(2)', 'Grievous Hurt to Public Servant'],
  ['IPC 336/337/338', 'BNS 125', 'Act Endangering Life or Personal Safety'],
  ['IPC 341', 'BNS 126(2)', 'Wrongful Restraint (सदोष अवरोध)'],
  ['IPC 342', 'BNS 127(2)', 'Wrongful Confinement (सदोष परिरोध)'],
  ['IPC 352', 'BNS 131', 'Assault or Criminal Force'],
  ['IPC 353', 'BNS 132', 'Assault on Public Servant (लोक सेवक पर हमला)'],
  ['IPC 354', 'BNS 74', 'Outraging Modesty of Woman (लज्जा भंग)'],
  ['IPC 354A', 'BNS 75', 'Sexual Harassment (यौन उत्पीड़न)'],
  ['IPC 354B', 'BNS 76', 'Disrobing Woman'],
  ['IPC 354C', 'BNS 77', 'Voyeurism'],
  ['IPC 354D', 'BNS 78', 'Stalking (पीछा करना)'],
  ['IPC 363', 'BNS 137(2)', 'Punishment for Kidnapping (व्यपहरण)'],
  ['IPC 364', 'BNS 140(1)', 'Kidnapping in Order to Murder'],
  ['IPC 364A', 'BNS 140(2)', 'Kidnapping for Ransom (फिरौती हेतु अपहरण)'],
  ['IPC 365', 'BNS 140(3)', 'Kidnapping with Intent to Secretly Confine'],
  ['IPC 366', 'BNS 87', 'Kidnapping / Abducting Woman to Compel Marriage'],
  ['IPC 370', 'BNS 143', 'Trafficking of Person'],
  ['IPC 376', 'BNS 64(1)', 'Punishment for Rape (बलात्कार)'],
  ['IPC 376(3)/AB', 'BNS 65', 'Rape of Minor Girl'],
  ['IPC 376D', 'BNS 70(1)', 'Gang Rape (सामूहिक बलात्कार)'],
  ['IPC 379', 'BNS 303(2)', 'Punishment for Theft (चोरी)'],
  ['IPC 380', 'BNS 305', 'Theft in Dwelling House (घर में चोरी)'],
  ['IPC 381', 'BNS 306', 'Theft by Clerk or Servant'],
  ['IPC 384', 'BNS 308(2)', 'Punishment for Extortion (उद्यापन / रंगदारी)'],
  ['IPC 392', 'BNS 309(4)', 'Punishment for Robbery (लूट)'],
  ['IPC 394', 'BNS 309(6)', 'Voluntarily Causing Hurt in Robbery'],
  ['IPC 395', 'BNS 310(2)', 'Punishment for Dacoity (डकैती)'],
  ['IPC 396', 'BNS 310(3)', 'Dacoity with Murder'],
  ['IPC 397', 'BNS 311', 'Robbery or Dacoity with Attempt to Cause Death'],
  ['IPC 398', 'BNS 312', 'Attempt to Commit Robbery/Dacoity Armed'],
  ['IPC 406', 'BNS 316(2)', 'Criminal Breach of Trust (आपराधिक न्यासभंग)'],
  ['IPC 409', 'BNS 316(5)', 'Criminal Breach of Trust by Public Servant / Banker'],
  ['IPC 411', 'BNS 317(2)', 'Dishonestly Receiving Stolen Property (चोरी का माल)'],
  ['IPC 419', 'BNS 319(2)', 'Cheating by Personation'],
  ['IPC 420', 'BNS 318(4)', 'Cheating & Dishonestly Inducing Delivery (धोखाधड़ी)'],
  ['IPC 427', 'BNS 324(4)', 'Mischief Causing Damage (रिष्टि / नुकसान)'],
  ['IPC 436', 'BNS 326(g)', 'Mischief by Fire / Arson (आगजनी)'],
  ['IPC 447', 'BNS 329(3)', 'Criminal Trespass (आपराधिक अतिचार)'],
  ['IPC 448', 'BNS 329(4)', 'House Trespass (गृह अतिचार)'],
  ['IPC 452', 'BNS 333', 'House-Trespass After Preparation for Hurt (घर में घुसकर मारपीट)'],
  ['IPC 457', 'BNS 331(4)', 'Lurking House-Trespass / House-Breaking by Night'],
  ['IPC 465', 'BNS 336(2)', 'Punishment for Forgery (कूट रचना)'],
  ['IPC 467', 'BNS 338', 'Forgery of Valuable Security / Will'],
  ['IPC 468', 'BNS 336(3)', 'Forgery for Purpose of Cheating'],
  ['IPC 471', 'BNS 340(2)', 'Using Forged Document as Genuine'],
  ['IPC 494', 'BNS 82(1)', 'Marrying Again During Lifetime of Spouse (द्विविवाह)'],
  ['IPC 498A', 'BNS 85', 'Cruelty by Husband or Relatives (दहेज उत्पीड़न / क्रूरता)'],
  ['IPC 499/500', 'BNS 356', 'Defamation (मानहानि)'],
  ['IPC 504', 'BNS 352', 'Intentional Insult to Provoke Breach of Peace (गाली-गलौज)'],
  ['IPC 505', 'BNS 353', 'Statements Conducing to Public Mischief'],
  ['IPC 506', 'BNS 351(2)', 'Criminal Intimidation (जान से मारने की धमकी)'],
  ['IPC 509', 'BNS 79', 'Word/Gesture Insulting Modesty of Woman'],
  ['IPC 511', 'BNS 62', 'Attempt to Commit Offences (अपराध का प्रयत्न)'],
  ['New Offence', 'BNS 69', 'Sexual Intercourse by Deceitful Means / False Promise of Marriage'],
  ['New Offence', 'BNS 103(2)', 'Mob Lynching (मॉब लिंचिंग)'],
  ['New Offence', 'BNS 111', 'Organised Crime (संगठित अपराध)'],
  ['New Offence', 'BNS 112', 'Petty Organised Crime'],
  ['New Offence', 'BNS 304', 'Snatching (झपटमारी / चेन स्नेचिंग)'],

  // ---- CrPC <-> BNSS (Bharatiya Nagarik Suraksha Sanhita, 2023) — Complete Procedural Master Table ----
  ['CrPC 41', 'BNSS 35(1)', 'When Police May Arrest Without Warrant'],
  ['CrPC 41A', 'BNSS 35(3)', 'Notice of Appearance Before Police (41A नोटिस)'],
  ['CrPC 41B', 'BNSS 36', 'Procedure of Arrest & Arrest Memo'],
  ['CrPC 50', 'BNSS 47', 'Grounds of Arrest to be Informed'],
  ['CrPC 57', 'BNSS 58', 'Person Arrested Not to be Detained > 24 Hours'],
  ['CrPC 91', 'BNSS 94', 'Summons to Produce Document / Electronic Record'],
  ['CrPC 107', 'BNSS 126', 'Security for Keeping the Peace (शांति भंग)'],
  ['CrPC 108', 'BNSS 127', 'Security for Good Behaviour (Seditious Matters)'],
  ['CrPC 109', 'BNSS 128', 'Security for Good Behaviour from Suspected Persons'],
  ['CrPC 110', 'BNSS 129', 'Security from Habitual Offenders'],
  ['CrPC 111', 'BNSS 130', 'Order to be Made (Show Cause Notice)'],
  ['CrPC 116(3)', 'BNSS 135(3)', 'Interim Bond Pending Inquiry'],
  ['CrPC 125', 'BNSS 144', 'Order for Maintenance of Wives, Children & Parents (भरण-पोषण)'],
  ['CrPC 126', 'BNSS 145', 'Procedure for Maintenance'],
  ['CrPC 128', 'BNSS 147', 'Enforcement of Order of Maintenance (वसूली वारंट)'],
  ['CrPC 133', 'BNSS 152', 'Conditional Order for Removal of Public Nuisance'],
  ['CrPC 144', 'BNSS 163', 'Power to Issue Order in Urgent Cases of Nuisance'],
  ['CrPC 145', 'BNSS 164', 'Dispute Concerning Land or Water (भूमि विवाद)'],
  ['CrPC 151', 'BNSS 170', 'Arrest to Prevent Cognizable Offences (शांति भंग गिरफ्तारी)'],
  ['CrPC 154', 'BNSS 173', 'Information in Cognizable Cases (FIR)'],
  ['CrPC 155', 'BNSS 174', 'Information as to Non-Cognizable Cases (NCR)'],
  ['CrPC 156(3)', 'BNSS 175(3)', 'Magistrate Order for Police Investigation (थाने को FIR आदेश)'],
  ['CrPC 156(3) / 154(3)', 'BNSS 173(4)', 'Application to SP / Magistrate for FIR Registration'],
  ['CrPC 157', 'BNSS 176', 'Procedure for Investigation'],
  ['CrPC 160', 'BNSS 179', 'Police Power to Require Attendance of Witnesses'],
  ['CrPC 161', 'BNSS 180', 'Examination of Witnesses by Police (पुलिस बयान)'],
  ['CrPC 164', 'BNSS 183', 'Recording of Confessions & Statements by Magistrate (164 बयान)'],
  ['CrPC 167', 'BNSS 187', 'Remand & Default Statutory Bail (रिमांड व डिफ़ॉल्ट बेल)'],
  ['CrPC 169', 'BNSS 189', 'Release of Accused When Evidence Deficient'],
  ['CrPC 170', 'BNSS 190', 'Cases to be Sent to Magistrate When Evidence Sufficient'],
  ['CrPC 172', 'BNSS 192', 'Diary of Proceedings in Investigation (केस डायरी)'],
  ['CrPC 173', 'BNSS 193', 'Report of Police Officer / Charge Sheet / Final Report'],
  ['CrPC 174', 'BNSS 194', 'Police to Enquire & Report on Suicide / Panchayatnama'],
  ['CrPC 190', 'BNSS 210', 'Cognizance of Offences by Magistrates (संज्ञान)'],
  ['CrPC 195', 'BNSS 215', 'Prosecution for Contempt / False Evidence'],
  ['CrPC 197', 'BNSS 218', 'Prosecution of Judges and Public Servants (अभियोजन स्वीकृति)'],
  ['CrPC 200', 'BNSS 223', 'Examination of Complainant (परिवादी का बयान)'],
  ['CrPC 202', 'BNSS 225', 'Postponement of Issue of Process (202 गवाह बयान)'],
  ['CrPC 203', 'BNSS 226', 'Dismissal of Complaint (परिवाद खारिज)'],
  ['CrPC 204', 'BNSS 227', 'Issue of Process / Summoning Order (तलबी आदेश)'],
  ['CrPC 205', 'BNSS 228', 'Magistrate May Dispense with Personal Attendance'],
  ['CrPC 207', 'BNSS 230', 'Supply of Police Report & Documents to Accused (नकल प्रपत्र)'],
  ['CrPC 209', 'BNSS 232', 'Commitment of Case to Court of Session (सत्र सुपुर्दगी)'],
  ['CrPC 210', 'BNSS 233', 'Procedure When Complaint Case & Police Investigation Exist'],
  ['CrPC 227', 'BNSS 250', 'Discharge in Sessions Trial (सत्र न्यायालय से उन्मोचन)'],
  ['CrPC 228', 'BNSS 251', 'Framing of Charge in Sessions Trial (आरोप विरचन)'],
  ['CrPC 239', 'BNSS 262', 'Discharge by Magistrate in Warrant Case (उन्मोचन)'],
  ['CrPC 240', 'BNSS 263', 'Framing of Charge by Magistrate'],
  ['CrPC 245', 'BNSS 268', 'Discharge in Complaint Warrant Case'],
  ['CrPC 311', 'BNSS 348', 'Power to Summon / Recall Material Witness (गवाह पुनः तलब)'],
  ['CrPC 313', 'BNSS 351', 'Power to Examine the Accused (अभियुक्त का बयान 313)'],
  ['CrPC 317', 'BNSS 355', 'Exemption from Personal Attendance (हाजिरी माफी)'],
  ['CrPC 319', 'BNSS 358', 'Power to Proceed Against Additional Accused (अतिरिक्त अभियुक्त तलब)'],
  ['CrPC 320', 'BNSS 359', 'Compounding of Offences (समझौता / शमन)'],
  ['CrPC 321', 'BNSS 360', 'Withdrawal from Prosecution'],
  ['CrPC 340', 'BNSS 379', 'Procedure in Cases Mentioned in Sec. 195 (झूठी गवाही)'],
  ['CrPC 357', 'BNSS 395', 'Order to Pay Compensation (प्रतिकर)'],
  ['CrPC 374', 'BNSS 415', 'Appeals from Convictions (दोषसिद्धि के विरुद्ध अपील)'],
  ['CrPC 378', 'BNSS 419', 'Appeal in Case of Acquittal'],
  ['CrPC 389', 'BNSS 430', 'Suspension of Sentence Pending Appeal & Bail'],
  ['CrPC 397', 'BNSS 438', 'Calling for Records / Criminal Revision (दांडिक पुनरीक्षण)'],
  ['CrPC 401', 'BNSS 442', 'High Court Powers of Revision'],
  ['CrPC 436', 'BNSS 478', 'Bail in Bailable Offences (जमानतीय अपराध में जमानत)'],
  ['CrPC 437', 'BNSS 480', 'Bail by Magistrate in Non-Bailable Offence'],
  ['CrPC 438', 'BNSS 482', 'Anticipatory Bail (अग्रिम जमानत)'],
  ['CrPC 439', 'BNSS 483', 'Special Powers of Sessions / High Court Regarding Bail'],
  ['CrPC 451', 'BNSS 497', 'Order for Custody & Disposal / Vehicle Superdari (सुपुर्दगी)'],
  ['CrPC 457', 'BNSS 503', 'Procedure by Police Upon Seizure of Property (माल रिलीज)'],
  ['CrPC 482', 'BNSS 528', 'Saving of Inherent Powers of High Court (हाईकोर्ट क्वैशिंग)'],

  // ---- IEA <-> BSA (Bharatiya Sakshya Adhiniyam, 2023) ----
  ['IEA 25/26/27', 'BSA 23', 'Confession to Police & Discovery Statement'],
  ['IEA 32', 'BSA 26', 'Dying Declaration (मृत्युकालिक कथन)'],
  ['IEA 45', 'BSA 39', 'Opinion of Experts (विशेषज्ञ राय)'],
  ['IEA 65B', 'BSA 63', 'Admissibility of Electronic Records / 63(4) Certificate'],
  ['IEA 137', 'BSA 142', 'Examination-in-Chief (मुख्य परीक्षा)'],
  ['IEA 138', 'BSA 143', 'Order of Examinations / Cross-Examination (जिरह)'],
  ['IEA 145', 'BSA 148', 'Cross-Examination as to Previous Statements'],
  ['IEA 165', 'BSA 168', 'Judge Power to Put Questions']
];

// INTELLIGENT EXACT-SERIAL BNS<->IPC, BNSS<->CrPC & BSA<->IEA CONVERSION LOOKUP MAPS
const LEGAL_MAPS = (() => {
  const bns2ipc = {}, ipc2bns = {}, bnss2crpc = {}, crpc2bnss = {}, bsa2iea = {}, iea2bsa = {};
  const addPair = (map, k, dst, desc) => {
    const cleanK = String(k || '').trim().toUpperCase();
    if (!cleanK) return;
    if (!map[cleanK]) map[cleanK] = { dst, desc };
    const baseK = cleanK.replace(/\(.*$/, '').trim();
    if (baseK && baseK !== cleanK && !map[baseK]) map[baseK] = { dst, desc };
  };
  for (const [oldS, newS, desc] of SECTION_CONVERTER) {
    const oM = oldS.match(/^(IPC|CrPC|IEA)\s+(.+)$/i);
    const nM = newS.match(/^(BNS|BNSS|BSA)\s+(.+)$/i);
    if (nM) {
      const nAct = nM[1].toUpperCase(), nNum = nM[2].trim();
      const oNum = oM ? oM[2].trim() : oldS;
      if (nAct === 'BNS') { addPair(bns2ipc, nNum, oNum, desc); if (oM) addPair(ipc2bns, oNum, nNum, desc); }
      else if (nAct === 'BNSS') { addPair(bnss2crpc, nNum, oNum, desc); if (oM) addPair(crpc2bnss, oNum, nNum, desc); }
      else if (nAct === 'BSA') { addPair(bsa2iea, nNum, oNum, desc); if (oM) addPair(iea2bsa, oNum, nNum, desc); }
    }
  }
  // Explicit high-frequency sub-section aliases for courtroom accuracy
  const extraBns = {
    '103': ['302', 'Murder (हत्या)'], '103(1)': ['302', 'Murder (हत्या)'], '103(2)': ['Mob Lynching (New)', 'Mob Lynching'],
    '106': ['304A', 'Death by Negligence'], '109': ['307', 'Attempt to Murder (हत्या का प्रयास)'], '109(1)': ['307', 'Attempt to Murder'],
    '115': ['323', 'Voluntarily Causing Hurt (मारपीट)'], '115(2)': ['323', 'Voluntarily Causing Hurt (मारपीट)'],
    '117': ['325', 'Grievous Hurt (घोर उपहति)'], '117(2)': ['325', 'Grievous Hurt'],
    '118': ['324/326', 'Hurt by Weapon'], '118(1)': ['324', 'Hurt by Dangerous Weapon'], '118(2)': ['326', 'Grievous Hurt by Weapon'],
    '126(2)': ['341', 'Wrongful Restraint'], '127(2)': ['342', 'Wrongful Confinement'], '137(2)': ['363', 'Kidnapping'],
    '189': ['143', 'Unlawful Assembly'], '189(2)': ['143', 'Unlawful Assembly'], '190': ['149', 'Common Object'],
    '191(2)': ['147', 'Rioting (बलवा)'], '191(3)': ['148', 'Rioting with Weapon'],
    '303': ['379', 'Theft (चोरी)'], '303(2)': ['379', 'Theft (चोरी)'], '308': ['384', 'Extortion'], '308(2)': ['384', 'Extortion'],
    '309': ['392', 'Robbery (लूट)'], '309(4)': ['392', 'Robbery (लूट)'], '310': ['395', 'Dacoity'], '310(2)': ['395', 'Dacoity'],
    '316': ['406', 'Criminal Breach of Trust'], '316(2)': ['406', 'Criminal Breach of Trust'], '316(5)': ['409', 'CBT by Banker/Public Servant'],
    '318': ['420', 'Cheating (धोखाधड़ी)'], '318(4)': ['420', 'Cheating (धोखाधड़ी)'],
    '324': ['427', 'Mischief (नुकसान)'], '324(2)': ['427', 'Mischief'], '324(4)': ['427', 'Mischief'],
    '329(3)': ['447', 'Criminal Trespass'], '329(4)': ['448', 'House Trespass'],
    '331(4)': ['457', 'House-Breaking by Night'], '332(C)': ['452', 'House-Trespass'], '333': ['452', 'House-Trespass for Hurt'],
    '336(2)': ['465', 'Forgery'], '336(3)': ['468', 'Forgery for Cheating'], '338': ['467', 'Forgery of Valuable Security'], '340(2)': ['471', 'Using Forged Document'],
    '351': ['506', 'Criminal Intimidation (धमकी)'], '351(2)': ['506', 'Criminal Intimidation (धमकी)'], '351(3)': ['506', 'Threat to Cause Death'],
    '352': ['504', 'Intentional Insult (गाली-गलौज)'], '85': ['498A', 'Cruelty by Husband/Relatives'], '86': ['498A', 'Cruelty Definition'],
    '64': ['376', 'Rape'], '64(1)': ['376', 'Rape'], '70': ['376D', 'Gang Rape'], '3(5)': ['34', 'Common Intention'], '61(2)': ['120B', 'Criminal Conspiracy']
  };
  Object.entries(extraBns).forEach(([k, [d, desc]]) => { bns2ipc[k] = { dst: d, desc }; });

  const extraBnss = {
    '35': ['41', 'Arrest Without Warrant'], '35(3)': ['41A', 'Notice of Appearance'], '144': ['125', 'Maintenance (भरण-पोषण)'],
    '173': ['154', 'FIR'], '173(4)': ['156(3)', 'Magistrate/SP FIR Application'], '174': ['155', 'NCR'],
    '175': ['156', 'Police Investigation'], '175(3)': ['156(3)', 'Magistrate Order for Investigation'],
    '180': ['161', 'Police Statement'], '183': ['164', 'Magistrate Statement'], '187': ['167', 'Remand & Default Bail'],
    '193': ['173', 'Charge Sheet / Final Report'], '210': ['190', 'Cognizance'], '223': ['200', 'Complainant Exam'],
    '225': ['202', 'Inquiry u/s 202'], '226': ['203', 'Dismissal of Complaint'], '227': ['204', 'Summoning Order'],
    '230': ['207', 'Supply of Copies'], '232': ['209', 'Committal to Sessions'], '233': ['210', 'Complaint + Police Case'],
    '250': ['227', 'Sessions Discharge'], '251': ['228', 'Sessions Charge'], '262': ['239', 'Magistrate Discharge'],
    '348': ['311', 'Recall Witness'], '351': ['313', 'Accused Statement'], '355': ['317', 'Haziri Mafi / Exemption'],
    '358': ['319', 'Summon Additional Accused'], '359': ['320', 'Compounding'], '438': ['397', 'Criminal Revision'],
    '478': ['436', 'Bailable Bail'], '480': ['437', 'Magistrate Bail'], '482': ['438', 'Anticipatory Bail'],
    '483': ['439', 'Sessions / HC Bail'], '497': ['451', 'Vehicle / Property Superdari'], '503': ['457', 'Release of Seized Property'],
    '528': ['482', 'High Court Inherent Power / Quashing']
  };
  Object.entries(extraBnss).forEach(([k, [d, desc]]) => { bnss2crpc[k] = { dst: d, desc }; });
  bsa2iea['63'] = { dst: '65B', desc: 'Electronic Evidence Certificate' };
  bsa2iea['63(4)'] = { dst: '65B(4)', desc: 'Electronic Evidence Certificate' };

  return { bns2ipc, ipc2bns, bnss2crpc, crpc2bnss, bsa2iea, iea2bsa };
})();

// CORE STRICT ONE-WAY SERIAL CONVERTER:
// ONLY converts BNS -> IPC and BNSS -> CrPC in exact serial order!
// Old IPC / CrPC / IEA / Special Act cases are NEVER converted or cluttered!
function convertLegalSectionsSerial(rawSecStr, allowReverseForChat = false) {
  const raw = String(rawSecStr || '').trim();
  if (!raw) return null;

  // For case displays (allowReverseForChat === false):
  // If user ALREADY wrote IPC/CrPC alongside BNS/BNSS (e.g. "302 IPC / 103 BNS"), or if it's purely old IPC/CrPC, DO NOT convert!
  if (!allowReverseForChat) {
    const hasBns = /\bbns\b|न्याय संहिता/i.test(raw) || /\b(?:115\(2\)|117\(2\)|118\([12]\)|351\([23]\)|318\(4\)|316\(2\)|303\(2\)|309\(4\)|310\(2\)|336\([23]\)|340\(2\)|103\([12]\)|109\(1\)|191\([23]\)|3\(5\)|61\(2\))\b/i.test(raw);
    const hasBnss = /\bbnss\b|नागरिक सुरक्षा/i.test(raw) || /\b(?:173\(4\)|175\(3\)|35\(3\))\b/i.test(raw);
    if (!hasBns && !hasBnss) return null;
  }

  const clauses = raw.split(/(?:\s+(?:and|&|with|r\/w|read with|तथा|एवं|व)\s+|\s*[;|+]\s*)/i).filter(Boolean);
  const groups = [];
  const allDetailed = [];

  const detectClauseAct = (text) => {
    const low = text.toLowerCase();
    // Skip Special Acts completely
    if (/(ni\s*act|138\s*ni|pocso|ndps|arms\s*act|dp\s*act|dowry|sc\/?st|gangster|excise|up\s*rev|uprc|cpc|mv\s*act|dv\s*act|fssai|it\s*act|gambling|cow|gohatya)/i.test(low)
        && !/\b(bns|bnss)\b/i.test(low)) {
      return 'SPECIAL';
    }
    if (/\bbnss\b|नागरिक सुरक्षा/i.test(low)) return 'BNSS';
    if (/\bbns\b|न्याय संहिता/i.test(low)) return 'BNS';
    if (/\bcr\.?p\.?c\.?\b|दंड प्रक्रिया/i.test(low)) return allowReverseForChat ? 'CRPC' : 'OLD_SKIP';
    if (/\bi\.?p\.?c\.?\b|भा\.?द\.?वि\.?|भारतीय दंड/i.test(low)) return allowReverseForChat ? 'IPC' : 'OLD_SKIP';
    if (/\bbsa\b|साक्ष्य अधिनियम\s*2023/i.test(low)) return allowReverseForChat ? 'BSA' : 'OLD_SKIP';
    if (/\biea\b|evidence/i.test(low)) return allowReverseForChat ? 'IEA' : 'OLD_SKIP';
    // Auto-detect unmistakable BNS/BNSS subsection patterns when user didn't type "BNS"/"BNSS"
    if (/\b(?:115\(2\)|117\(2\)|118\([12]\)|351\([23]\)|318\(4\)|316\(2\)|303\(2\)|309\(4\)|310\(2\)|336\([23]\)|340\(2\)|103\([12]\)|109\(1\)|191\([23]\)|3\(5\)|61\(2\))\b/i.test(text)) return 'BNS';
    if (/\b(?:173\(4\)|175\(3\)|35\(3\))\b/i.test(text)) return 'BNSS';
    return null;
  };

  const globalAct = detectClauseAct(raw);

  for (const cl of clauses) {
    const actMatches = [...cl.matchAll(/\b(BNSS|BNS|BSA|CR\.?P\.?C\.?|I\.?P\.?C\.?|IEA)\b/gi)];
    // If same slash-separated clause already pairs IPC and BNS manually (e.g. "302 IPC / 103 BNS"), skip in case display
    if (!allowReverseForChat && cl.includes('/') && /\b(i\.?p\.?c\.?|cr\.?p\.?c\.?)\b/i.test(cl) && /\b(bns|bnss)\b/i.test(cl)) {
      continue;
    }
    const subParts = (actMatches.length >= 2 && cl.includes('/')) ? cl.split(/\s*\/\s*/) : [cl];

    for (const part of subParts) {
      let act = detectClauseAct(part);
      if (act === 'SPECIAL' || act === 'OLD_SKIP') continue;
      if (!act) act = (globalAct && globalAct !== 'SPECIAL' && globalAct !== 'OLD_SKIP') ? globalAct : null;
      if (!act) continue;

      let mapObj = null, targetAct = '', dirLabel = '';
      if (act === 'BNS')  { mapObj = LEGAL_MAPS.bns2ipc;   targetAct = 'IPC';  dirLabel = 'पुरानी IPC'; }
      else if (act === 'BNSS') { mapObj = LEGAL_MAPS.bnss2crpc; targetAct = 'CrPC'; dirLabel = 'पुरानी CrPC'; }
      else if (allowReverseForChat && act === 'BSA')  { mapObj = LEGAL_MAPS.bsa2iea;   targetAct = 'IEA';  dirLabel = 'पुरानी IEA'; }
      else if (allowReverseForChat && act === 'IPC')  { mapObj = LEGAL_MAPS.ipc2bns;   targetAct = 'BNS';  dirLabel = 'नई BNS'; }
      else if (allowReverseForChat && act === 'CRPC') { mapObj = LEGAL_MAPS.crpc2bnss; targetAct = 'BNSS'; dirLabel = 'नई BNSS'; }
      else if (allowReverseForChat && act === 'IEA')  { mapObj = LEGAL_MAPS.iea2bsa;   targetAct = 'BSA';  dirLabel = 'नई BSA'; }
      if (!mapObj) continue;

      const secTokens = [];
      const tokRe = /\b(\d{1,3}[A-Za-z]?(?:\([0-9A-Za-z]+\))?)\b/g;
      let tm;
      while ((tm = tokRe.exec(part)) !== null) {
        const tok = tm[1];
        if (/^(18|19|20)\d{2}$/.test(tok)) continue;
        secTokens.push(tok);
      }
      if (!secTokens.length) continue;

      const converted = [];
      for (const tok of secTokens) {
        const up = tok.toUpperCase();
        const base = up.replace(/\(.*$/, '');
        const hit = mapObj[up] || mapObj[base] || null;
        if (hit) {
          converted.push({ src: tok, srcAct: act, dst: hit.dst, targetAct, desc: hit.desc });
          allDetailed.push({ src: tok, srcAct: act, dst: hit.dst, targetAct, desc: hit.desc });
        }
      }
      if (converted.length) {
        groups.push({
          srcAct: act,
          targetAct,
          dirLabel,
          serialOnly: converted.map(x => x.dst).join(', ') + ' ' + targetAct,
          pairedOnly: converted.map(x => `${x.src}→${x.dst}`).join(', '),
          items: converted
        });
      }
    }
  }

  if (!groups.length) return null;

  const mergedByTarget = [];
  for (const g of groups) {
    const existing = mergedByTarget.find(x => x.targetAct === g.targetAct && x.srcAct === g.srcAct);
    if (existing) {
      existing.items.push(...g.items);
      existing.serialOnly = existing.items.map(x => x.dst).join(', ') + ' ' + existing.targetAct;
      existing.pairedOnly = existing.items.map(x => `${x.src}→${x.dst}`).join(', ');
    } else {
      mergedByTarget.push({ ...g, items: [...g.items] });
    }
  }

  return {
    groups: mergedByTarget,
    allDetailed,
    compactBadge: mergedByTarget.map(g => `${g.targetAct}: ${g.items.map(x => x.dst).join(', ')}`).join(' | '),
    serialText: mergedByTarget.map(g => `${g.dirLabel} (क्रमशः): ${g.serialOnly}`).join('  •  '),
    pairedText: mergedByTarget.map(g => `${g.srcAct}→${g.targetAct}: ${g.pairedOnly}`).join('  |  ')
  };
}

function updateLiveSectionConvPreview(inputId, previewId) {
  const inp = document.getElementById(inputId);
  const box = document.getElementById(previewId);
  if (!inp || !box) return;
  const conv = convertLegalSectionsSerial(inp.value, false);
  if (!conv) {
    box.classList.remove('show');
    box.innerHTML = '';
    return;
  }
  const pairsHtml = conv.allDetailed.map(x =>
    `<span class="sec-pair-chip">${escapeHtml(x.srcAct)} ${escapeHtml(x.src)} → <b>${escapeHtml(x.dst)} ${escapeHtml(x.targetAct)}</b></span>`
  ).join('');
  box.innerHTML = `
    <div class="sec-conv-head">⚖️ क्रमशः पुरानी धारा (मूल BNS/BNSS बिना बदले): ${escapeHtml(conv.serialText)}</div>
    <div class="sec-conv-pairs">${pairsHtml}</div>`;
  box.classList.add('show');
}

// ==================== 6. 3D TILT + THEMES + FONT + EXIT GUARD ====================
const THEME_META = {
  quantum:   { label: 'Ivory Pearl — Sunrise Peach & Lavender Glass', bar: '#E5E0FA' },
  arctic:    { label: 'Rose Quartz — Cute Sakura & Lilac Glass', bar: '#FCE0EC' },
  champagne: { label: 'Mint Sorbet — Pastel Mint & Cream Glass', bar: '#D5F5EA' },
  midnight:  { label: 'Sky Macaron — Baby Sky & Cloud Lilac Glass', bar: '#D5E8FF' },
  nebula:    { label: 'Peach Blossom — Apricot & Rose Gold Glass', bar: '#FDE5D4' }
};

const FONT_META = {
  poppins:  { label: 'Poppins Modern', css: "'Poppins', 'Noto Sans Devanagari', sans-serif", head: "'Poppins', 'Noto Sans Devanagari', sans-serif", canvas: "'Poppins', 'Noto Sans Devanagari', sans-serif" },
  outfit:   { label: 'Outfit + Mukta', css: "'Outfit', 'Mukta', 'Noto Sans Devanagari', sans-serif", head: "'Outfit', 'Mukta', sans-serif", canvas: "'Outfit', 'Mukta', sans-serif" },
  manrope:  { label: 'Manrope + Hind', css: "'Manrope', 'Hind', 'Noto Sans Devanagari', sans-serif", head: "'Manrope', 'Hind', sans-serif", canvas: "'Manrope', 'Hind', sans-serif" },
  baloo:    { label: 'Baloo 2 Soft Rounded', css: "'Baloo 2', 'Plus Jakarta Sans', sans-serif", head: "'Baloo 2', 'Plus Jakarta Sans', sans-serif", canvas: "'Baloo 2', sans-serif" },
  playfair: { label: 'Playfair + Tiro Hindi (Royal)', css: "'Tiro Devanagari Hindi', 'Playfair Display', Georgia, serif", head: "'Playfair Display', 'Tiro Devanagari Hindi', Georgia, serif", canvas: "'Playfair Display', 'Tiro Devanagari Hindi', Georgia, serif" }
};

function getActiveCanvasFont() {
  const f = FONT_META[settings.fontFamily] || FONT_META.poppins;
  return f.canvas;
}

function applyAppFont() {
  const fk = FONT_META[settings.fontFamily] ? settings.fontFamily : 'poppins';
  const f = FONT_META[fk];
  document.documentElement.style.setProperty('--app-font', f.css);
  document.documentElement.style.setProperty('--app-head-font', f.head);
  document.querySelectorAll('.font-opt-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-font') === fk));
}

function setAppFont(fontKey) {
  if (!FONT_META[fontKey]) return;
  hapticTap(10);
  settings.fontFamily = fontKey;
  storeSet('sarthi_v3_settings', settings);
  applyAppFont();
  if (activePeshiParchiCaseId && document.getElementById('peshiParchiModal')?.classList.contains('open')) {
    refreshPeshiParchiPreview();
  }
  if (!isSharedAssociateMode()) {
    recordPrincipalAudit('admin', `आधुनिक फॉंट बदला: ${FONT_META[fontKey].label}`, null, '');
    autoSyncToCloud(null, null, { type: 'refresh', at: new Date().toISOString() });
  }
  showToast(`✨ फॉंट लागू: ${FONT_META[fontKey].label} (App + पेशी पर्ची + क्लाइंट पोर्टल)`);
}

function showToast(msg) {
  const box = document.getElementById('toastBox');
  box.textContent = msg; box.style.display = 'block';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { box.style.display = 'none'; }, 3500);
}

function applyTheme() {
  const t = THEME_META[settings.theme] ? settings.theme : 'quantum';
  document.body.classList.remove('theme-arctic', 'theme-champagne', 'theme-midnight', 'theme-quantum', 'theme-carbon', 'theme-nebula', 'theme-jade', 'theme-obsidian', 'theme-emerald', 'theme-velvet');
  if (t !== 'quantum') document.body.classList.add('theme-' + t);
  const metaEl = document.querySelector('meta[name="theme-color"]');
  if (metaEl && THEME_META[t]) metaEl.setAttribute('content', THEME_META[t].bar);
  document.querySelectorAll('.theme-swatch').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-theme') === t));
}
function setTheme(themeKey) {
  if (!THEME_META[themeKey]) return;
  hapticTap(10);
  settings.theme = themeKey; storeSet('sarthi_v3_settings', settings); applyTheme();
  if (!isSharedAssociateMode()) recordPrincipalAudit('admin', `थीम बदली: ${THEME_META[themeKey].label}`, null, '');
  showToast('Theme: ' + THEME_META[themeKey].label);
}
function openThemeModal() { applyTheme(); applyAppFont(); openModal('themeModal'); }

function applyFontSize() {
  document.documentElement.style.setProperty('--font-scale', settings.fontScale || '1');
  const sel = document.getElementById('fontSizeSelect'); if (sel) sel.value = settings.fontScale || '1';
  const btn = document.getElementById('fontBtn');
  if (btn) btn.textContent = settings.fontScale === '1.2' ? 'A++' : settings.fontScale === '1.1' ? 'A+' : 'A';
}
function setFontSize(val) { settings.fontScale = val; storeSet('sarthi_v3_settings', settings); applyFontSize(); showToast('Font size updated.'); }
function cycleFontSize() { hapticTap(8); const o = ['1', '1.1', '1.2']; setFontSize(o[(o.indexOf(settings.fontScale || '1') + 1) % o.length]); }

// Subtle 3D Pointer Tilt on KPI Cards
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-3d');
  const applyTilt = (card, clientX, clientY) => {
    const r = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
    const py = Math.max(0, Math.min(1, (clientY - r.top) / Math.max(1, r.height)));
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 14;
    card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    card.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px) scale(1.015)`;
  };
  cards.forEach(card => {
    card.addEventListener('pointermove', (e) => applyTilt(card, e.clientX, e.clientY));
    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) applyTilt(card, e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    const reset = () => { card.style.transform = ''; };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointerup', reset);
    card.addEventListener('touchend', reset);
  });

  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (ev) => {
      if (ev.gamma === null || ev.beta === null) return;
      const gx = Math.max(-10, Math.min(10, ev.gamma * 0.25));
      const gy = Math.max(-10, Math.min(10, (ev.beta - 45) * 0.18));
      cards.forEach(card => {
        if (!card.matches(':active')) {
          card.style.transform = `perspective(900px) rotateX(${(-gy).toFixed(1)}deg) rotateY(${gx.toFixed(1)}deg)`;
        }
      });
    }, { passive: true });
  }
}

let allowRealExit = false;
function pushBackGuard() { try { history.pushState({ asrGuard: Date.now() }, ''); } catch (e) {} }
window.addEventListener('load', () => { pushBackGuard(); init3DTilt(); });
window.addEventListener('popstate', () => {
  if (allowRealExit) return;
  if (document.getElementById('chatSheetBg').classList.contains('open')) { closeChatSheet(); pushBackGuard(); return; }
  const openM = document.querySelector('.modal-bg.open');
  if (openM && openM.id !== 'exitConfirmModal') { openM.classList.remove('open'); pushBackGuard(); return; }
  if (activeTab !== 'home') { openTab('home', document.querySelectorAll('nav button')[0]); pushBackGuard(); return; }
  document.getElementById('exitConfirmModal').classList.add('open');
});
function stayInApp() { document.getElementById('exitConfirmModal').classList.remove('open'); pushBackGuard(); }
function confirmExitApp() { allowRealExit = true; document.getElementById('exitConfirmModal').classList.remove('open'); history.go(-2); setTimeout(() => window.close(), 150); }

// ==================== 7. DUAL-LAYER PHONE NOTIFICATION & TEMPLE BELL ENGINE ====================
const RUNNING_APP_VERSION = 40;
let _swRefreshing = false;
async function checkForSilentAdvAppUpdate(isResume = false) {
  if (_swRefreshing || !navigator.onLine) return;
  try {
    const res = await fetch('./sw.js?cb=' + Date.now(), { cache: 'no-store' });
    if (res && res.ok) {
      const txt = await res.text();
      const m = txt.match(/const\s+APP_VERSION\s*=\s*(\d+)/);
      const serverVer = m ? Number(m[1]) : 0;
      if (serverVer > RUNNING_APP_VERSION) {
        _swRefreshing = true;
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.filter(k => k !== 'asr-client-session-v1' && k !== 'asr-assoc-session-v1' && k !== 'asr-share-temp').map(k => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) await reg.update().catch(() => {});
        }
        location.reload();
        return;
      }
    }
  } catch (e) {}
  if (isResume && 'serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then(r => { if (r) r.update().catch(() => {}); }).catch(() => {});
  }
}

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (_swRefreshing) return;
    _swRefreshing = true;
    location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(async (reg) => {
    try { reg.update(); } catch (e) {}
    try {
      if ('periodicSync' in reg) {
        const st = await navigator.permissions.query({ name: 'periodic-background-sync' });
        if (st.state === 'granted') await reg.periodicSync.register('asr-reminder-check', { minInterval: 15 * 60 * 1000 });
      }
    } catch (e) {}
  }).catch(() => {});

  navigator.serviceWorker.addEventListener('message', (ev) => {
    const data = ev.data || {};
    if (data.type === 'NEW_VERSION_ACTIVATED' && Number(data.version || 0) > RUNNING_APP_VERSION && !_swRefreshing) {
      _swRefreshing = true; location.reload(); return;
    }
    if (data.type === 'REMINDER_FIRED') {
      playReminderSound();
      if (data.tagKey) { notifiedHistory[data.tagKey] = true; storeSet('asr_v10_notified', notifiedHistory); }
    } else if (data.type === 'MARK_TASK_DONE' && data.taskId) {
      markDone(Number(data.taskId));
    }
  });
}

function isRunningStandalonePWA() {
  return Boolean(window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
}

function updateAssocInstallUi() {
  const installed = isRunningStandalonePWA();
  const b1 = document.getElementById('assocBarInstallBtn');
  const b2 = document.getElementById('assocCardInstallBtn');
  if (b1) b1.style.display = installed ? 'none' : 'inline-flex';
  if (b2) {
    if (installed) {
      b2.textContent = '✔ ऐप इंस्टॉल है';
      b2.disabled = true;
    } else {
      b2.textContent = deferredInstallPrompt ? '📲 1-टैप ऐप इंस्टॉल करें' : '📲 फोन में ऐप इंस्टॉल करें';
      b2.disabled = false;
    }
  }
}

async function triggerAssociateAppInstall() {
  hapticTap(12);
  if (isAssociateMode() && assocCloudParams && assocSession) {
    await persistAssocSessionVault(assocCloudParams, {
      assocId: assocSession.assocId,
      name: assocSession.name,
      mode: assocSession.mode || 'shared',
      revoked: Boolean(assocSession.revoked)
    });
  }
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const res = await deferredInstallPrompt.userChoice;
      if (res && res.outcome === 'accepted') {
        showToast('✔ ऐप आपके फोन की होम स्क्रीन पर इंस्टॉल हो रहा है!');
        const ib = document.getElementById('installBanner');
        if (ib) ib.style.display = 'none';
        deferredInstallPrompt = null;
        updateAssocInstallUi();
        return;
      }
    } catch (e) {}
  }
  const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent || '');
  const body = document.getElementById('pwaInstallHelpBody');
  if (body) {
    body.innerHTML = isIOS
      ? `<div class="alert-box alert-blue" style="margin-bottom:8px;"><b>iPhone / Safari में ऐप इंस्टॉल करने के 3 आसान चरण:</b></div>
         <ol style="padding-left:20px; margin:0;">
           <li>नीचे Safari बार में <b>Share (⬆️)</b> बटन दबाएँ।</li>
           <li>थोड़ा नीचे स्क्रॉल करके <b>"Add to Home Screen"</b> चुनें।</li>
           <li>ऊपर दाईं ओर <b>Add</b> दबाएँ — आपका चैंबर ऐप तुरंत होम स्क्रीन पर आ जाएगा!</li>
         </ol>`
      : `<div class="alert-box alert-green" style="margin-bottom:8px;"><b>Android Chrome में ऐप इंस्टॉल करने के 3 आसान चरण:</b></div>
         <ol style="padding-left:20px; margin:0;">
           <li>Chrome ब्राउज़र में सबसे ऊपर दाईं ओर <b>तीन डॉट (⋮)</b> दबाएँ।</li>
           <li>मेनू में <b>"Install app"</b> या <b>"Add to Home screen"</b> पर टैप करें।</li>
           <li><b>Install</b> दबाएँ — 3 सेकंड में यह पूरा ऐप आपके फोन की होम स्क्रीन पर आइकन बनकर इंस्टॉल हो जाएगा और आपका सारा चैंबर डेटा सुरक्षित रहेगा!</li>
         </ol>`;
  }
  openModal('pwaInstallHelpModal');
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); deferredInstallPrompt = e;
  document.getElementById('installBanner').style.display = 'flex';
  document.getElementById('installBtn').onclick = () => triggerAssociateAppInstall();
  updateAssocInstallUi();
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  const ib = document.getElementById('installBanner');
  if (ib) ib.style.display = 'none';
  updateAssocInstallUi();
});

let sharedAudioCtx = null;
function unlockAudioEngine() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AC();
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
  } catch (e) {}
}
window.addEventListener('pointerdown', unlockAudioEngine, { once: true });

function playReminderSound(forceType = null) {
  const mode = forceType || settings.reminderSound || 'bell';
  if (mode === 'mute') return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ctx = sharedAudioCtx || new AC();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    if (mode === 'chime') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), t0 = now + i * 0.13;
        osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.001, t0); gain.gain.linearRampToValueAtTime(0.11, t0 + 0.02); gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.55);
        osc.connect(gain); gain.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.6);
      });
    } else {
      const strikes = [0, 0.72], partials = [{ ratio: 1.0, amp: 0.16, decay: 2.2 }, { ratio: 2.0, amp: 0.08, decay: 1.6 }, { ratio: 2.76, amp: 0.045, decay: 1.2 }, { ratio: 4.07, amp: 0.022, decay: 0.8 }];
      strikes.forEach((offset, sIdx) => {
        const t0 = now + offset, scale = sIdx === 0 ? 1 : 0.65;
        partials.forEach((p) => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(587.33 * p.ratio, t0);
          gain.gain.setValueAtTime(0.0005, t0); gain.gain.linearRampToValueAtTime(p.amp * scale, t0 + 0.015); gain.gain.exponentialRampToValueAtTime(0.0004, t0 + p.decay);
          osc.connect(gain); gain.connect(ctx.destination); osc.start(t0); osc.stop(t0 + p.decay + 0.05);
        });
      });
    }
  } catch (e) {}
}

async function ensureNotificationPermission(silent = false) {
  unlockAudioEngine();
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') { if (!silent) showToast('Chrome Settings → Notifications में Allow करें।'); return 'denied'; }
  try {
    const res = await Notification.requestPermission();
    if (res === 'granted' && !silent) showToast('Phone Notifications enabled!');
    return res;
  } catch (e) { return 'default'; }
}

function updateAdvNotifBar() {
  const bar = document.getElementById('advNotifBar'); if (!bar) return;
  bar.style.display = ('Notification' in window && Notification.permission === 'default') ? 'flex' : 'none';
}
async function enableAdvocateNotifications() {
  const perm = await ensureNotificationPermission(false);
  updateAdvNotifBar();
  if (perm === 'granted') {
    await fireSystemNotification('नोटिफिकेशन सक्रिय — राजवर्धन एंड एसोसिएट्स', 'अब क्लाइंट के हर संदेश, RSVP और भेंट अनुरोध का तुरंत अलर्ट आपके फोन में आएगा।', null, 'adv-notif-on-' + Date.now());
  }
}

async function syncRemindersToSW() {
  try {
    await dbPut('reminders_sync', { key: 'tasks', value: tasks });
    await dbPut('reminders_sync', { key: 'settings', value: { courtBriefTime: settings.courtBriefTime || '17:00', reminderSound: settings.reminderSound || 'bell' } });
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready, target = reg.active || navigator.serviceWorker.controller;
      if (target) target.postMessage({ type: 'SYNC_REMINDERS', tasks, settings: { courtBriefTime: settings.courtBriefTime || '17:00', reminderSound: settings.reminderSound || 'bell' } });
    }
  } catch (e) {}
  scheduleExactPageTimers();
}

async function fireSystemNotification(title, body, taskId = null, tagKey = null) {
  playReminderSound();
  if (navigator.vibrate) { try { navigator.vibrate([200, 90, 200, 90, 260]); } catch (e) {} }
  if (tagKey) { notifiedHistory[tagKey] = true; storeSet('asr_v10_notified', notifiedHistory); }
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.active) { reg.active.postMessage({ type: 'SHOW_NOW', title, body, taskId, tag: tagKey || ('asr-' + Date.now()) }); return true; }
      }
      new Notification(title, { body, icon: './icon-192.png' }); return true;
    }
  } catch (e) {}
  return false;
}

async function testPhoneNotification() {
  unlockAudioEngine();
  const perm = await ensureNotificationPermission(false);
  playReminderSound();
  if (perm !== 'granted') { showToast('फोन के Chrome → Site Settings → Notifications में Allow करें!'); return; }
  await fireSystemNotification('ASR Smart Junior — Temple Bell Active', 'यह नोटिफिकेशन फोन के ड्रॉप-डाउन मेनू में आ गया है। 5 सेकंड बाद बैकग्राउंड टेस्ट आएगा।', null, 'asr-test-now-' + Date.now());
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.active) { reg.active.postMessage({ type: 'TEST_DELAYED', delayMs: 5000 }); showToast('घंटी बजी! 5 सेकंड के लिए ऐप मिनिमाइज़ करें — ड्रॉप-डाउन में टेस्ट आएगा।'); return; }
    }
  } catch (e) {}
  showToast('Notification sent to phone drop-down menu!');
}

function scheduleExactPageTimers() {
  pageTimers.forEach((id) => clearTimeout(id)); pageTimers = [];
  const now = new Date(), today = todayStr(0), nowMs = now.getTime();
  for (const t of tasks) {
    if (!t || t.status !== 'pending') continue;
    if (t.repeat !== 'once' && t.lastCompletedDate === today) continue;
    if (!isTaskDueOnDate(t, now)) continue;
    const [th, tm] = (t.time || '09:00').split(':').map(Number);
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), th || 0, tm || 0, 0, 0);
    const diffMs = target.getTime() - nowMs, key = `t_${t.id}_${today}_${t.time || '09:00'}`;
    if (notifiedHistory[key]) continue;
    const subtitle = t.court ? `${t.title} (${t.court}) — ${formatTime12(t.time || '09:00')}` : `${t.title} — ${formatTime12(t.time || '09:00')}`;
    if (diffMs <= 1500 && diffMs >= -30 * 60 * 1000) {
      fireSystemNotification('ASR Smart Junior Reminder', subtitle, t.id, key);
    } else if (diffMs > 1500 && diffMs <= 6 * 60 * 60 * 1000) {
      pageTimers.push(setTimeout(() => {
        if (notifiedHistory[key]) return;
        const fresh = tasks.find(x => x.id === t.id);
        if (!fresh || fresh.status !== 'pending') return;
        fireSystemNotification('ASR Smart Junior Reminder', subtitle, t.id, key);
      }, diffMs));
    }
  }
}

function checkDueRemindersNow() {
  const now = new Date(), hhmm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`, today = todayStr(0);
  if (hhmm === '14:00' && !notifiedHistory['2pm_' + today]) {
    renderDashboard(); renderDemandAndQueues(); renderDiary();
    const pendingCnt = tasks.filter(isDateUpdatePending).length;
    if (pendingCnt > 0) fireSystemNotification('2:00 PM Pending Court Dates', `${pendingCnt} मुकदमे की अगली तारीख भरना बाकी है।`, null, '2pm_' + today);
  }
  const briefTime = settings.courtBriefTime || '17:00';
  if (hhmm === briefTime && !notifiedHistory['brief_' + today]) {
    fireSystemNotification(`${formatTime12(briefTime)} Cause List`, getCourtListPlainText().slice(0, 180), null, 'brief_' + today);
  }
  scheduleExactPageTimers();
  try { if ('serviceWorker' in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: 'HEARTBEAT_CHECK' }); } catch (e) {}
}
setInterval(checkDueRemindersNow, 15000);
setTimeout(() => checkForSilentAdvAppUpdate(false), 2000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { checkForSilentAdvAppUpdate(true); renderDashboard(); renderDemandAndQueues(); checkDueRemindersNow(); pollAllClientInboxes(); if (homeSubView === 'stats') renderHomeStatsTab(); } });

// ==================== 8. CHAMBER CLOUD SYNC, E2E ENCRYPTION, MULTI-CASE PORTFOLIO & TWO-WAY OFFICIAL MESSAGING ====================
const CHAMBER_GIST_FILE = 'asr_smart_junior_chamber_db.json';
const CLIENT_GIST_FILE = 'case.json';
const PORTFOLIO_GIST_FILE = 'portfolio.json';
const RELAY_BASE = 'https://ntfy.sh';

function isCloudConfigured() {
  return Boolean(cleanKey(settings.ghToken));
}

function updateCloudBadge(ok = null) {
  const badge = document.getElementById('cloudStatusBadge'), dot = document.getElementById('headerCloudDot');
  const live = ok !== null ? ok : isCloudConfigured();
  if (badge) {
    badge.textContent = live ? 'Cloud Active' : 'Local Mode';
    badge.className = 'pill-tag ' + (live ? 'saved' : '');
  }
  if (dot) dot.classList.toggle('live', live);
}

function randomHex(len = 24) {
  const arr = new Uint8Array(Math.ceil(len / 2));
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
  else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('').slice(0, len);
}

function ensureCaseSecurityKeys(t) {
  let changed = false;
  if (!t.encKey) { t.encKey = randomHex(32); changed = true; }
  if (!t.channelId) { t.channelId = 'asrv18_' + randomHex(18); changed = true; }
  if (!Array.isArray(t.officialMessages)) { t.officialMessages = []; changed = true; }
  if (changed) storeSet('sarthi_v3_tasks', tasks);
  return t;
}

// TRUE END-TO-END AES-256-GCM ENCRYPTION (Web Crypto API with safe fallback)
async function deriveAesKey(hexSecret) {
  const raw = new TextEncoder().encode(String(hexSecret || 'asr-chamber-key'));
  const hash = await crypto.subtle.digest('SHA-256', raw);
  return crypto.subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
function bytesToB64(bytes) {
  let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function b64ToBytes(b64) {
  const bin = atob(b64);
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
async function e2eEncryptObj(obj, hexSecret) {
  const plain = JSON.stringify(obj);
  try {
    if (window.crypto && window.crypto.subtle) {
      const key = await deriveAesKey(hexSecret);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plain));
      return JSON.stringify({ e2e: 2, iv: bytesToB64(iv), ct: bytesToB64(new Uint8Array(ct)) });
    }
  } catch (e) {}
  return JSON.stringify({ e2e: 1, b64: encodeBase64Utf8(plain) });
}
async function e2eDecryptObj(cipherStr, hexSecret) {
  if (!cipherStr) return null;
  try {
    const env = typeof cipherStr === 'string' ? JSON.parse(cipherStr) : cipherStr;
    if (!env) return null;
    if (env.e2e === 2 && env.iv && env.ct && window.crypto && window.crypto.subtle) {
      const key = await deriveAesKey(hexSecret);
      const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(env.iv) }, key, b64ToBytes(env.ct));
      return JSON.parse(new TextDecoder().decode(pt));
    }
    if (env.e2e === 1 && env.b64) {
      const bin = atob(env.b64.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
    }
  } catch (e) {}
  return null;
}

// Instant Real-Time Encrypted Push to Client(s) via CORS-Open Relay
async function pushEncryptedSignalToClient(channelId, encKey, eventObj) {
  if (!channelId || !encKey) return;
  try {
    const cipher = await e2eEncryptObj(eventObj, encKey);
    await fetch(`${RELAY_BASE}/${encodeURIComponent(channelId + '_c')}`, {
      method: 'POST',
      body: cipher
    });
  } catch (e) {}
}

function ghHeaders() {
  return {
    'Authorization': `Bearer ${cleanKey(settings.ghToken)}`,
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
}

async function ghApiFetch(url, options = {}) {
  const res = await fetchWithTimeout(url, { ...options, headers: { ...ghHeaders(), ...(options.headers || {}) } }, 15000);
  if (!res.ok) {
    let em = '';
    try { const j = await res.json(); em = j?.message || ''; } catch (e) {}
    if (res.status === 401) throw new Error('Cloud Sync Token गलत या एक्सपायर है — कृपया सही टोकन पेस्ट करें।');
    if (res.status === 403 || res.status === 404) throw new Error(`Cloud Sync अनुमति त्रुटि (${res.status}): कृपया टोकन की अनुमति जाँचें। ${em}`);
    throw new Error(`Cloud Sync Error (${res.status}): ${em}`);
  }
  return res.json();
}

function buildChamberSnapshotObj() {
  return {
    version: 18,
    updatedAt: new Date().toISOString(),
    tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays, chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog,
    vcAdvName: settings.vcAdvName, vcRole: settings.vcRole, vcPhone: settings.vcPhone, vcUpi: settings.vcUpi, vcAddr: settings.vcAddr, fontFamily: settings.fontFamily || 'poppins'
  };
}

async function findExistingChamberGistId() {
  if (settings.ghChamberGistId) {
    try {
      const g = await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(settings.ghChamberGistId)}`);
      if (g && g.files && g.files[CHAMBER_GIST_FILE]) return g.id;
    } catch (e) {}
  }
  const list = await ghApiFetch('https://api.github.com/gists?per_page=100');
  if (Array.isArray(list)) {
    const match = list.find(g => g && g.files && g.files[CHAMBER_GIST_FILE]);
    if (match && match.id) {
      settings.ghChamberGistId = match.id;
      storeSet('sarthi_v3_settings', settings);
      return match.id;
    }
  }
  return '';
}

async function saveChamberToGitHub() {
  const content = JSON.stringify(buildChamberSnapshotObj());
  let gid = await findExistingChamberGistId();
  if (gid) {
    await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(gid)}`, {
      method: 'PATCH',
      body: JSON.stringify({ files: { [CHAMBER_GIST_FILE]: { content } } })
    });
    return gid;
  }
  const created = await ghApiFetch('https://api.github.com/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: 'ASR Smart Junior — Private Chamber Database (Rajvardhan And Associates)',
      public: false,
      files: { [CHAMBER_GIST_FILE]: { content } }
    })
  });
  settings.ghChamberGistId = created.id;
  storeSet('sarthi_v3_settings', settings);
  return created.id;
}


// ==================== 8A. DETERMINISTIC CASE-TO-FEE LINKING & LIVE SYNC ====================
function normalizeMatchStr(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function getFeesForCase(t) {
  if (!t) return [];
  const tId = Number(t.id);
  const tTitle = normalizeMatchStr(t.title);
  const tPerson = normalizeMatchStr(t.person);
  const tPh = cleanPhone(t.phone);
  return feeLedger.filter(f => {
    if (!f) return false;
    // 1. If fee is explicitly linked to a specific caseId, honor that exact link!
    if (f.caseId) return Number(f.caseId) === tId;
    // 2. Otherwise match by exact title or client person name or phone
    const fc = normalizeMatchStr(f.client);
    if (fc && ((tTitle && fc === tTitle) || (tPerson && fc === tPerson))) return true;
    if (tPh && tPh.length >= 10 && cleanPhone(f.phone) === tPh) return true;
    return false;
  });
}

function getFeeSummaryForCase(t) {
  const myFees = getFeesForCase(t);
  const feeTotal = myFees.reduce((s, f) => s + Number(f.totalFee || 0), 0);
  const feeRec = myFees.reduce((s, f) => s + Number(f.receivedFee || 0), 0);
  const feeDue = Math.max(0, feeTotal - feeRec);
  const feePayments = myFees.flatMap(f =>
    (f.payments && f.payments.length)
      ? f.payments.map(p => ({ date: p.date, amt: Number(p.amt || 0), mode: p.mode || 'Cash' }))
      : (Number(f.receivedFee || 0) > 0 ? [{ date: f.date, amt: Number(f.receivedFee), mode: f.mode || 'Cash' }] : [])
  ).slice(-12);
  return { myFees, feeTotal, feeRec, feeDue, feePayments };
}

function findCasesMatchingFee(caseId, clientName, phone) {
  const matched = new Map();
  if (caseId) {
    const exact = tasks.find(x => Number(x.id) === Number(caseId) && x.type === 'court');
    if (exact) matched.set(exact.id, exact);
  }
  const low = normalizeMatchStr(clientName);
  const ph = cleanPhone(phone);
  for (const t of tasks) {
    if (t.type !== 'court') continue;
    const tt = normalizeMatchStr(t.title), tp = normalizeMatchStr(t.person);
    if (low && ((tt && (tt === low || tt.includes(low) || low.includes(tt))) || (tp && (tp === low || tp.includes(low) || low.includes(tp))))) {
      matched.set(t.id, t);
    } else if (ph && ph.length >= 10 && cleanPhone(t.phone) === ph) {
      matched.set(t.id, t);
    }
  }
  return [...matched.values()];
}

// INSTANT LIVE FEE PUSH TO ALL MATCHING CASE GISTS + MULTI-CASE PORTFOLIOS + CLIENT DROP-DOWN NOTIFICATION!
async function syncFeeUpdateToClients(caseId = null, clientName = null, phone = null) {
  const telSync = document.getElementById('telSyncState');
  if (!isCloudConfigured()) {
    if (telSync) { telSync.textContent = 'Local Only'; telSync.className = 'tel-chip'; }
    showToast('फीस सेव हुई! क्लाइंट पोर्टल पर लाइव अपडेट हेतु Settings → Admin Vault में Cloud Sync चालू करें।');
    return;
  }
  if (telSync) { telSync.textContent = 'Syncing Fees...'; telSync.className = 'tel-chip'; }
  const matchedCases = findCasesMatchingFee(caseId, clientName, phone);
  let syncedCount = 0;

  try {
    // 1. Update every matching single case gist + fire instant encrypted fee_update push with live amounts!
    for (const c of matchedCases) {
      ensureCaseSecurityKeys(c);
      const sum = getFeeSummaryForCase(c);
      const feeEvt = {
        type: 'fee_update',
        caseId: String(c.id),
        caseTitle: c.title,
        feeTotal: sum.feeTotal,
        feeRec: sum.feeRec,
        feeDue: sum.feeDue,
        feePayments: sum.feePayments,
        at: new Date().toISOString()
      };
      if (c.clientGistId) {
        await publishCaseGistToGitHub(c, false);
        syncedCount++;
      }
      await pushEncryptedSignalToClient(c.channelId, c.encKey, feeEvt);
      await syncPortfoliosContainingCase(c.id, feeEvt);
    }

    // 2. Safety net: if no exact case matched (e.g., renamed client or deleted fee), refresh all live shared gists & portfolios!
    if (!matchedCases.length) {
      for (const c of tasks.filter(x => x.type === 'court' && x.clientGistId)) {
        await publishCaseGistToGitHub(c, false);
        syncedCount++;
      }
      for (const [pKey, pf] of Object.entries(clientPortfolios || {})) {
        if (pf && pf.gistId && Array.isArray(pf.caseIds) && pf.caseIds.length) {
          await publishPortfolioToGitHub(pKey, pf.caseIds, pf.pin || '', false);
          await pushEncryptedSignalToClient(pf.channelId, pf.encKey, { type: 'refresh', at: new Date().toISOString() });
        }
      }
    }

    await saveChamberToGitHub();
    updateCloudBadge(true);
    updateTelemetryStrip();
    showToast(`✔ फीस अपडेट + क्लाइंट पोर्टल लाइव सिंक हो गया!`);
  } catch (e) {
    if (telSync) { telSync.textContent = 'Sync Retry'; telSync.className = 'tel-chip'; }
    showToast('फीस लोकल सेव हुई — क्लाउड सिंक त्रुटि: ' + e.message);
  }
}

async function forceSyncAllPortalsNow() {
  if (!requirePrincipalOnly()) return;
  if (!isCloudConfigured()) { showToast('पहले Settings → Admin Vault में Cloud Sync Token कनेक्ट करें।'); return; }
  showToast('सभी लाइव क्लाइंट पोर्टल सिंक किए जा रहे हैं...');
  try {
    await saveChamberToGitHub();
    let cnt = 0;
    for (const c of tasks.filter(x => x.type === 'court' && x.clientGistId)) {
      await publishCaseGistToGitHub(c, false);
      const sum = getFeeSummaryForCase(c);
      await pushEncryptedSignalToClient(c.channelId, c.encKey, { type: 'fee_update', caseId: String(c.id), caseTitle: c.title, feeTotal: sum.feeTotal, feeRec: sum.feeRec, feeDue: sum.feeDue, feePayments: sum.feePayments, at: new Date().toISOString() });
      cnt++;
    }
    for (const [pKey, pf] of Object.entries(clientPortfolios || {})) {
      if (pf && pf.gistId && Array.isArray(pf.caseIds) && pf.caseIds.length) {
        await publishPortfolioToGitHub(pKey, pf.caseIds, pf.pin || '', false);
        await pushEncryptedSignalToClient(pf.channelId, pf.encKey, { type: 'refresh', at: new Date().toISOString() });
        cnt++;
      }
    }
    updateCloudBadge(true);
    updateTelemetryStrip();
    showToast(`✔ ${cnt} लाइव पोर्टल व चैंबर डेटा सफलतापूर्वक सिंक हो गए!`);
  } catch (e) {
    showToast('Sync Error: ' + e.message);
  }
}

async function buildClientCaseItem(t, overrideEncKey = null) {
  ensureCaseSecurityKeys(t);
  // STRICT CLIENT PRIVACY: ONLY Professional Fees (Total, Paid, Balance Due) — ZERO Case Expenses!
  const { feeTotal, feeRec, feeDue, feePayments } = getFeeSummaryForCase(t);

  const encKeyToUse = overrideEncKey || t.encKey;
  const encMsgs = await e2eEncryptObj((t.officialMessages || []).slice(-40), encKeyToUse);
  const coList = (t.coParties || '').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);

  return {
    caseId: String(t.id),
    token: t.clientGistId || ('c_' + t.id),
    channelId: t.channelId,
    pin: t.clientPin || '',
    firm: isIndependentChamber() ? (settings.brandName || settings.vcAdvName || 'Advocate Chamber') : 'Rajvardhan & Associates',
    fontFamily: settings.fontFamily || 'poppins',
    advName: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
    advRole: settings.vcRole || 'Criminal, Civil & Revenue Law Specialist',
    advPhone: settings.vcPhone || '',
    advAddr: settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath',
    upi: settings.vcUpi || '',
    title: t.title || '',
    court: t.court || '',
    caseNo: t.caseNo || '',
    section: t.section || '',
    policeStation: t.policeStation || '',
    crimeNo: t.crimeNo || '',
    stage: t.stage || '',
    date: t.date || '',
    time: t.time || '10:30',
    person: t.person || '',
    coParties: coList,
    history: (t.history || []).slice(-18),
    hideFees: Boolean(t.hideFeesOnPortal),
    feeTotal: t.hideFeesOnPortal ? 0 : feeTotal,
    feeRec: t.hideFeesOnPortal ? 0 : feeRec,
    feeDue: t.hideFeesOnPortal ? 0 : feeDue,
    feePayments: t.hideFeesOnPortal ? [] : feePayments,
    lastOrderSummary: t.lastOrderSummary || ((t.history && t.history.length) ? (t.history[t.history.length - 1].orderSummary || '') : ''),
    latestAppt: (Array.isArray(t.apptRequests) && t.apptRequests.length) ? t.apptRequests[0] : null,
    latestRsvp: t.attendanceRsvp || null,
    disposed: Boolean(t.status === 'disposed' || t.disposed),
    disposalDate: t.disposalDate || '',
    disposalType: t.disposalType || '',
    disposalNotes: t.disposalNotes || '',
    encMsgs,
    updatedAt: new Date().toISOString()
  };
}

async function publishCaseGistToGitHub(t, createIfMissing = false) {
  if (!isCloudConfigured() || !t) return '';
  ensureCaseSecurityKeys(t);
  const payload = await buildClientCaseItem(t);
  const content = JSON.stringify(payload);

  if (t.clientGistId) {
    try {
      await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(t.clientGistId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ files: { [CLIENT_GIST_FILE]: { content } } })
      });
      return t.clientGistId;
    } catch (e) {
      if (!createIfMissing) throw e;
    }
  }
  if (!createIfMissing) return '';

  const created = await ghApiFetch('https://api.github.com/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: `Live Case Portal — ${t.title || 'Case'} (Rajvardhan & Associates)`,
      public: false,
      files: { [CLIENT_GIST_FILE]: { content } }
    })
  });
  t.clientGistId = created.id;
  storeSet('sarthi_v3_tasks', tasks);
  return created.id;
}

// MULTI-CASE PORTFOLIO PUBLISHER (SUPPORTS 3, 4, 5, 7+ CASES SHARED SEAMLESSLY ACROSS EVERY LINKED CASE!)
function getCasePartiesList(t) {
  if (!t) return [];
  const raw = [t.person, ...(String(t.coParties || '').split(/[,;\n|]+/))].map(s => String(s || '').trim()).filter(Boolean);
  const seen = new Set(), out = [];
  for (const name of raw) {
    const low = name.toLowerCase();
    if (!seen.has(low)) { seen.add(low); out.push(name); }
  }
  return out;
}

function findExistingPortfolioKeyForCase(caseId) {
  const cid = Number(caseId);
  const t = tasks.find(x => x.id === cid);
  if (t && t.portfolioKey && clientPortfolios[t.portfolioKey] && Array.isArray(clientPortfolios[t.portfolioKey].caseIds) && clientPortfolios[t.portfolioKey].caseIds.includes(cid)) {
    return t.portfolioKey;
  }
  for (const [k, pf] of Object.entries(clientPortfolios || {})) {
    if (pf && Array.isArray(pf.caseIds) && pf.caseIds.includes(cid)) return k;
  }
  return 'casepf_' + String(cid);
}

function getPortfolioKeyForCase(t) {
  return findExistingPortfolioKeyForCase(t.id);
}

function syncPortfolioMembershipAcrossTasks(pKey, exactIds) {
  const idSet = new Set(exactIds.map(Number));
  tasks.forEach(x => {
    if (idSet.has(x.id)) {
      x.portfolioKey = pKey;
      x.savedPortfolioIds = [...exactIds];
    } else if (x.portfolioKey === pKey) {
      x.portfolioKey = '';
      x.savedPortfolioIds = [x.id];
    }
  });
  storeSet('sarthi_v3_tasks', tasks);
}

async function publishPortfolioToGitHub(pKey, caseIds, pin = '', createIfMissing = false) {
  if (!isCloudConfigured()) return '';
  let pf = clientPortfolios[pKey] || { gistId: '', encKey: randomHex(32), channelId: 'asrv22pf_' + randomHex(16), caseIds: [] };
  const exactIds = [...new Set((caseIds || []).map(Number).filter(id => tasks.some(x => x.id === id)))];
  if (!exactIds.length) return '';
  pf.caseIds = exactIds;
  pf.pin = pin !== undefined ? pin : (pf.pin || '');
  const matchedCases = exactIds.map(id => tasks.find(x => x.id === id)).filter(Boolean);
  pf.label = matchedCases[0]?.person || matchedCases[0]?.title || 'Client Portfolio';

  const items = [];
  for (const c of matchedCases) {
    ensureCaseSecurityKeys(c);
    const item = await buildClientCaseItem(c, c.encKey);
    item.caseKeyEnc = await e2eEncryptObj({ encKey: c.encKey, channelId: c.channelId }, pf.encKey);
    items.push(item);
  }

  const portfolioPayload = {
    isPortfolio: true,
    portfolioId: pKey,
    pin: pf.pin || '',
    firm: isIndependentChamber() ? (settings.brandName || settings.vcAdvName || 'Advocate Chamber') : 'Rajvardhan & Associates',
    fontFamily: settings.fontFamily || 'poppins',
    advName: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
    advRole: settings.vcRole || 'Criminal, Civil & Revenue Law Specialist',
    advPhone: settings.vcPhone || '',
    advAddr: settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath',
    upi: (settings.vcUpi || '').trim(),
    channelId: pf.channelId,
    cases: items,
    updatedAt: new Date().toISOString()
  };

  const content = JSON.stringify(portfolioPayload);
  if (pf.gistId) {
    try {
      await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(pf.gistId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ files: { [PORTFOLIO_GIST_FILE]: { content } } })
      });
      clientPortfolios[pKey] = pf;
      storeSet('asr_v18_portfolios', clientPortfolios);
      syncPortfolioMembershipAcrossTasks(pKey, exactIds);
      return pf.gistId;
    } catch (e) { if (!createIfMissing) throw e; }
  }
  if (!createIfMissing) return '';

  const created = await ghApiFetch('https://api.github.com/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: `Client Multi-Case Portal (${exactIds.length} Cases) — Rajvardhan & Associates`,
      public: false,
      files: { [PORTFOLIO_GIST_FILE]: { content } }
    })
  });
  pf.gistId = created.id;
  clientPortfolios[pKey] = pf;
  storeSet('asr_v18_portfolios', clientPortfolios);
  syncPortfolioMembershipAcrossTasks(pKey, exactIds);
  return created.id;
}

async function syncPortfoliosContainingCase(caseId, pushEvent = null) {
  if (!isCloudConfigured()) return;
  for (const [pKey, pf] of Object.entries(clientPortfolios || {})) {
    if (pf && pf.gistId && Array.isArray(pf.caseIds) && pf.caseIds.includes(Number(caseId))) {
      try {
        await publishPortfolioToGitHub(pKey, pf.caseIds, pf.pin || '', false);
        if (pushEvent) await pushEncryptedSignalToClient(pf.channelId, pf.encKey, pushEvent);
      } catch (e) {}
    }
  }
}

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

let _cloudSyncQueue = Promise.resolve();
function autoSyncToCloud(changedCaseId = null, changedClientName = null, pushEvent = null) {
  if (!isCloudConfigured()) return;
  _cloudSyncQueue = _cloudSyncQueue.then(async () => {
    try {
      if (changedCaseId) {
        const c = tasks.find(x => x.id === changedCaseId);
        if (c && c.type === 'court') {
          ensureCaseSecurityKeys(c);
          if (c.clientGistId) await publishCaseGistToGitHub(c, false);
          await syncPortfoliosContainingCase(c.id, pushEvent);
          if (pushEvent) await pushEncryptedSignalToClient(c.channelId, c.encKey, pushEvent);
        }
      }
      if (changedClientName) {
        const low = changedClientName.trim().toLowerCase();
        const matchingCases = tasks.filter(t => t.type === 'court' && ((t.person || '').trim().toLowerCase() === low || (t.title || '').trim().toLowerCase() === low));
        for (const c of matchingCases) {
          ensureCaseSecurityKeys(c);
          if (c.clientGistId) await publishCaseGistToGitHub(c, false);
          await syncPortfoliosContainingCase(c.id, pushEvent);
          if (pushEvent) await pushEncryptedSignalToClient(c.channelId, c.encKey, pushEvent);
        }
      }
      await saveChamberToGitHub();
      updateCloudBadge(true);
      scheduleSyncAllAssociates();
    } catch (e) {}
  });
}

async function connectAndSyncCloud() {
  if (!requirePrincipalOnly()) return;
  hapticTap(15);
  settings.ghToken = cleanKey(document.getElementById('ghTokenInput').value);
  storeSet('sarthi_v3_settings', settings);

  const diag = document.getElementById('cloudDiagBox'); diag.style.display = 'block';
  if (!settings.ghToken) { diag.innerHTML = 'कृपया ऊपर अपना Cloud Sync Token पेस्ट करें।'; return; }
  diag.innerHTML = 'क्लाउड सर्वर से कनेक्ट किया जा रहा है और सारा डेटा सिंक हो रहा है...';

  try {
    const user = await ghApiFetch('https://api.github.com/user');
    settings.ghUsername = user.login || '';
    storeSet('sarthi_v3_settings', settings);

    await saveChamberToGitHub();

    const sharedCases = tasks.filter(t => t.type === 'court' && t.clientGistId);
    for (const c of sharedCases) {
      await publishCaseGistToGitHub(c, false);
    }
    for (const [pKey, pf] of Object.entries(clientPortfolios || {})) {
      if (pf && pf.gistId && Array.isArray(pf.caseIds) && pf.caseIds.length) {
        await publishPortfolioToGitHub(pKey, pf.caseIds, pf.pin || '', false);
      }
    }

    updateCloudBadge(true);
    diag.innerHTML = `<b style="color:var(--ok);">Chamber Cloud Sync चालू हो गया!</b><br>सारा चैंबर डेटा व ${sharedCases.length} लाइव क्लाइंट पोर्टल सिंक हो गए। अब अगली तारीख, फीस या आधिकारिक संदेश बदलते ही क्लाइंट के VIP पोर्टल में अपने आप अपडेट व नोटिफिकेशन पहुँचेगा।`;
    showToast('Chamber Cloud Sync Active!');
  } catch (e) {
    updateCloudBadge(false);
    diag.innerHTML = `<b style="color:var(--danger);">कनेक्शन त्रुटि:</b> ${escapeHtml(e.message)}`;
  }
}

async function pullFromCloud() {
  if (!requirePrincipalOnly()) return;
  settings.ghToken = cleanKey(document.getElementById('ghTokenInput').value);
  storeSet('sarthi_v3_settings', settings);

  const diag = document.getElementById('cloudDiagBox'); diag.style.display = 'block';
  if (!settings.ghToken) { diag.innerHTML = 'पहले अपना Cloud Sync Token पेस्ट करें।'; return; }
  diag.innerHTML = 'क्लाउड से ताज़ा चैंबर डेटा लाया जा रहा है...';

  try {
    const user = await ghApiFetch('https://api.github.com/user');
    settings.ghUsername = user.login || '';
    const gid = await findExistingChamberGistId();
    if (!gid) { diag.innerHTML = 'क्लाउड पर अभी कोई सिंक किया हुआ चैंबर डेटा नहीं मिला। पहले मुख्य डिवाइस से "Connect & Sync Now" दबाएँ।'; return; }

    const gist = await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(gid)}`);
    const fObj = gist?.files?.[CHAMBER_GIST_FILE];
    if (!fObj) { diag.innerHTML = 'चैंबर डेटा फाइल नहीं मिली।'; return; }
    let rawTxt = fObj.content || '';
    if (fObj.truncated && fObj.raw_url) {
      const rRes = await fetchWithTimeout(fObj.raw_url, {}, 15000);
      rawTxt = await rRes.text();
    }
    const obj = JSON.parse(rawTxt);
    if (Array.isArray(obj.tasks)) { tasks = obj.tasks; storeSet('sarthi_v3_tasks', tasks); }
    if (Array.isArray(obj.feeLedger)) { feeLedger = obj.feeLedger; storeSet('asr_v5_fees', feeLedger); }
    if (Array.isArray(obj.expenseLedger)) { expenseLedger = obj.expenseLedger; storeSet('asr_v5_expenses', expenseLedger); }
    if (Array.isArray(obj.cashbook)) { cashbook = obj.cashbook; storeSet('asr_v8_cashbook', cashbook); }
    if (Array.isArray(obj.customActs)) { customActs = obj.customActs; storeSet('asr_v5_custom_acts', customActs); }
    if (Array.isArray(obj.chamberDirectory)) { chamberDirectory = obj.chamberDirectory; storeSet('asr_v7_directory', chamberDirectory); }
    if (obj.localHolidays) { localHolidays = obj.localHolidays; storeSet('asr_v5_local_holidays', localHolidays); }
    if (obj.clientPortfolios) { clientPortfolios = obj.clientPortfolios; storeSet('asr_v18_portfolios', clientPortfolios); }
    if (Array.isArray(obj.trashBin)) { trashBin = obj.trashBin; storeSet('asr_v25_trash', trashBin); }
    if (Array.isArray(obj.associates)) { associates = obj.associates; storeSet('asr_v27_associates', associates); }
    if (Array.isArray(obj.permanentAuditLog)) { mergePermanentAuditLogs(obj.permanentAuditLog); }
    purgeExpiredTrash(); connectAdvocateLiveInboxStream(); connectPrincipalAssociateStream(); updateAssocCountBadge();
    if (obj.vcAdvName) settings.vcAdvName = obj.vcAdvName;
    if (obj.vcPhone) settings.vcPhone = obj.vcPhone;
    if (obj.vcUpi) settings.vcUpi = obj.vcUpi;
    if (obj.vcAddr) settings.vcAddr = obj.vcAddr;
    if (obj.fontFamily && FONT_META[obj.fontFamily]) { settings.fontFamily = obj.fontFamily; applyAppFont(); }
    storeSet('sarthi_v3_settings', settings);

    refreshClientDropdowns(); renderDashboard(); renderClientInboxBanner(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); renderAccountsAll(); renderBareActs(); render2027Calendar();
    syncRemindersToSW(); updateCloudBadge(true);
    diag.innerHTML = `<b style="color:var(--ok);">क्लाउड से सारा चैंबर डेटा इस डिवाइस पर आ गया!</b>`;
    showToast('Cloud Data Synced to Device!');
  } catch (e) {
    diag.innerHTML = `<b style="color:var(--danger);">Pull Failed:</b> ${escapeHtml(e.message)}`;
  }
}

function getBaseSiteUrl() {
  return location.href.split('?')[0].split('#')[0].replace(/index\.html$/i, '');
}

function updateShareUpiWarning() {
  const box = document.getElementById('csUpiWarn');
  if (!box) return;
  const upi = (document.getElementById('csUpiInput')?.value || settings.vcUpi || '').trim();
  if (!upi) {
    box.innerHTML = `<div class="alert-box alert-red" style="padding:8px 12px; font-size:0.79rem; margin-bottom:10px;"><b>UPI ID खाली है!</b> ऊपर अपनी UPI ID (जैसे <code>98xxxx@ybl</code>) भर दें तभी क्लाइंट पोर्टल में स्कैन होने वाला पेमेंट QR कोड दिखाई देगा।</div>`;
  } else {
    box.innerHTML = '';
  }
}

function onShareUpiChange() {
  const val = (document.getElementById('csUpiInput')?.value || '').trim();
  settings.vcUpi = val;
  storeSet('sarthi_v3_settings', settings);
  const sEl = document.getElementById('vcUpi'); if (sEl) sEl.value = val;
  updateShareUpiWarning();
  portfolioDirty = true;
  scheduleShareAutoPublish();
}

function onShareHideFeesToggle() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  const hideChk = document.getElementById('csHideFeesChk');
  t.hideFeesOnPortal = Boolean(hideChk && hideChk.checked);
  storeSet('sarthi_v3_tasks', tasks);
  portfolioDirty = true;
  rebuildClientShareLink();
  scheduleShareAutoPublish();
  showToast(t.hideFeesOnPortal ? 'इस केस के पोर्टल लिंक पर फीस छिपा दी गई है।' : 'इस केस के पोर्टल लिंक पर फीस अब दिखेगी।');
}

function onSharePinChange() {
  portfolioDirty = true;
  rebuildClientShareLink();
  scheduleShareAutoPublish();
}

function renderShareAccusedBanner(t) {
  const box = document.getElementById('csAccusedBanner');
  if (!box || !t) return;
  const parties = getCasePartiesList(t);
  if (parties.length > 1) {
    box.innerHTML = `<div class="alert-box alert-blue" style="padding:10px 12px; font-size:0.8rem; margin:0;">
      <b>15–20+ मुलजिम / सह-अभियुक्त सपोर्ट (${parties.length} पक्षकार दर्ज):</b> ${escapeHtml(parties.slice(0, 8).join(', '))}${parties.length > 8 ? ` + ${parties.length - 8} अन्य` : ''}<br>
      <small>यही <b>1 लिंक</b> सभी ${parties.length} मुलजिमों को (या उनके WhatsApp ग्रुप में) भेजें — हर मुलजिम अपने फोन में अपना नाम चुनकर लाइव तारीख व नोटिस देख व पढ़ सकेगा।</small>
    </div>`;
  } else {
    box.innerHTML = `<div class="alert-box alert-blue" style="padding:9px 12px; font-size:0.79rem; margin:0;">
      <b>Multi-Accused Support (15–20+ मुलजिम):</b> यदि इस केस में 15–20 मुलजिम हैं, तो <b>Edit Case</b> में सभी के नाम डाल दें और यही <b>1 लिंक</b> सबके WhatsApp ग्रुप में भेज दें।
    </div>`;
  }
}

async function openClientShareModal(caseId, forceMode = null) {
  if (!requirePerm('act_share_portal')) return;
  const t = tasks.find(x => x.id === caseId); if (!t) return;
  hapticTap(10);
  ensureCaseSecurityKeys(t);
  activeClientShareCaseId = caseId;
  portfolioDirty = false;

  const pKey = findExistingPortfolioKeyForCase(caseId);
  const pf = clientPortfolios[pKey];
  const pfIds = (pf && Array.isArray(pf.caseIds))
    ? pf.caseIds.map(Number).filter(id => tasks.some(x => x.id === id))
    : [];
  const validSaved = pfIds.length > 1
    ? [...new Set(pfIds)]
    : (Array.isArray(t.savedPortfolioIds) ? [...new Set(t.savedPortfolioIds.map(Number).filter(id => tasks.some(x => x.id === id)))] : []);

  if (forceMode === 'portfolio' || forceMode === 'single') clientShareMode = forceMode;
  else clientShareMode = validSaved.length > 1 ? 'portfolio' : 'single';

  document.getElementById('csCaseName').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}${t.section ? ' • u/s ' + t.section : ''}`;
  document.getElementById('csPinInput').value = (clientShareMode === 'portfolio' && pf && pf.pin) ? pf.pin : (t.clientPin || '');
  const hideChk = document.getElementById('csHideFeesChk');
  if (hideChk) hideChk.checked = Boolean(t.hideFeesOnPortal);
  const upiInp = document.getElementById('csUpiInput');
  if (upiInp) upiInp.value = settings.vcUpi || '';
  updateShareUpiWarning();
  renderShareAccusedBanner(t);

  renderPortfolioPicker(t, validSaved);
  setClientShareMode(clientShareMode, true);
  openModal('clientShareModal');

  if (isCloudConfigured()) {
    await publishSingleCaseToCloud(true);
  }
}

function renderPortfolioPicker(t, preselectedIds = null) {
  const box = document.getElementById('csPortfolioPicker');
  if (!box) return;
  const savedIds = Array.isArray(preselectedIds) && preselectedIds.length
    ? preselectedIds.map(Number).filter(id => tasks.some(x => x.id === id))
    : (Array.isArray(t.savedPortfolioIds) ? t.savedPortfolioIds.map(Number).filter(id => tasks.some(x => x.id === id)) : []);
  const checkedSet = new Set(savedIds.length ? savedIds : [t.id]);
  checkedSet.add(Number(t.id));

  // Include ALL court cases (Pending first, then Completed) so client's 3, 4, 5, 7+ cases are ALL selectable!
  const otherPending = tasks.filter(x => x.type === 'court' && x.id !== t.id && x.status === 'pending');
  const otherDone = tasks.filter(x => x.type === 'court' && x.id !== t.id && x.status === 'done');
  const orderedList = [t, ...otherPending, ...otherDone];

  const selectedNamesHtml = orderedList.filter(c => checkedSet.has(c.id))
    .map((c, i) => `${i + 1}. ${escapeHtml(c.title)}`).join(' &nbsp;|&nbsp; ');

  box.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:7px;">
      <label style="margin:0;">चुने गए मुकदमे (<span id="csTickedCount">${checkedSet.size}</span>) — 3, 4, 5, 7+ कितने भी चुनें:</label>
      <div style="display:flex; gap:5px;">
        <button type="button" class="btn btn-primary btn-sm" style="padding:4px 9px; min-height:28px; font-size:0.72rem;" onclick="selectSameClientCasesInPicker()">इस क्लाइंट के सभी चुनें</button>
        <button type="button" class="btn btn-soft btn-sm" style="padding:4px 9px; min-height:28px; font-size:0.72rem;" onclick="resetPortfolioToCurrentCase()">केवल 1 केस</button>
      </div>
    </div>
    <input type="search" id="csPickerSearch" placeholder="पोर्टफोलियो में जोड़ने के लिए केस या क्लाइंट खोजें..." oninput="filterPortfolioPicker()" style="padding:8px 11px; font-size:0.84rem; margin-bottom:8px;" />
    <div id="csSelectedSummary" style="font-size:0.77rem; padding:7px 10px; border-radius:10px; background:var(--primary-soft); color:var(--primary); font-weight:700; margin-bottom:8px; line-height:1.45;">पोर्टल में दिखेंगे (${checkedSet.size}): ${selectedNamesHtml}</div>
    <div class="pf-scroll-list" id="csPickerListWrap">` +
    orderedList.map((c, idx) => {
      const searchData = escapeHtml(`${c.title} ${c.person || ''} ${c.court || ''} ${c.section || ''} ${c.policeStation || ''} ${c.crimeNo || ''} ${c.phone || ''}`.toLowerCase());
      return `<label class="portfolio-case-chk" data-search="${searchData}"><input type="checkbox" class="pf-chk" value="${c.id}" ${checkedSet.has(c.id) ? 'checked' : ''} onchange="onPortfolioCheckboxChange()" /><span>${idx === 0 ? '<b style="color:var(--primary);">[मुख्य केस #1]</b> ' : ''}${escapeHtml(c.title)}${c.person ? ' <small style="color:var(--muted);">(' + escapeHtml(c.person) + ')</small>' : ''}${c.section ? ' <small style="color:var(--primary);">• u/s ' + escapeHtml(c.section) + '</small>' : ''}${c.status === 'done' ? ' <small style="color:var(--ok);">[Decided]</small>' : ''}</span></label>`;
    }).join('') + `</div>`;
}

function filterPortfolioPicker() {
  const q = (document.getElementById('csPickerSearch')?.value || '').trim().toLowerCase();
  const toks = q ? q.split(/\s+/).filter(Boolean) : [];
  document.querySelectorAll('#csPickerListWrap .portfolio-case-chk').forEach(el => {
    const hay = el.getAttribute('data-search') || '';
    const match = !toks.length || toks.every(tk => hay.includes(tk));
    el.style.display = match ? 'flex' : 'none';
  });
}

function selectSameClientCasesInPicker() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  const pName = normalizeMatchStr(t.person), pPh = cleanPhone(t.phone);
  let matched = 0;
  document.querySelectorAll('#csPortfolioPicker .pf-chk').forEach(el => {
    const c = tasks.find(x => x.id === Number(el.value));
    if (!c) return;
    const sameId = c.id === t.id;
    const samePerson = pName && pName.length >= 2 && (normalizeMatchStr(c.person) === pName || normalizeMatchStr(c.title).includes(pName));
    const samePh = pPh && pPh.length >= 10 && cleanPhone(c.phone) === pPh;
    if (sameId || samePerson || samePh) { el.checked = true; matched++; }
  });
  onPortfolioCheckboxChange();
  showToast(matched > 1 ? `इस क्लाइंट के ${matched} मुकदमे एक साथ चुन लिए गए!` : 'समान नाम/फोन वाला अन्य केस नहीं मिला — नीचे से मैन्युअल टिक कर सकते हैं।');
}

function resetPortfolioToCurrentCase() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  document.querySelectorAll('#csPortfolioPicker .pf-chk').forEach(el => {
    el.checked = (Number(el.value) === Number(t.id));
  });
  onPortfolioCheckboxChange();
}

function getSelectedPortfolioCaseIds(t) {
  const chks = Array.from(document.querySelectorAll('#csPortfolioPicker .pf-chk:checked')).map(el => Number(el.value));
  const unique = [...new Set(chks)];
  if (!unique.length) return [Number(t.id)];
  if (unique.includes(Number(t.id))) {
    return [Number(t.id), ...unique.filter(id => id !== Number(t.id))];
  }
  return unique;
}

function onPortfolioCheckboxChange() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  const selIds = getSelectedPortfolioCaseIds(t);
  t.savedPortfolioIds = selIds;
  storeSet('sarthi_v3_tasks', tasks);

  const cntEl = document.getElementById('csTickedCount');
  if (cntEl) cntEl.textContent = String(selIds.length);
  const sumEl = document.getElementById('csSelectedSummary');
  if (sumEl) sumEl.innerHTML = `पोर्टल में दिखेंगे (${selIds.length}): ` + selIds.map((cid, i) => { const co = tasks.find(x => x.id === cid); return `${i + 1}. ${escapeHtml(co ? co.title : '')}`; }).join(' &nbsp;|&nbsp; ');
  portfolioDirty = true;

  const st = document.getElementById('csSyncStatus');
  if (st) st.textContent = isCloudConfigured()
    ? `केवल ${selIds.length} चुने हुए मुकदमे लाइव अपडेट किए जा रहे हैं...`
    : `केवल ${selIds.length} चुने हुए मुकदमे लिंक में तैयार।`;

  rebuildClientShareLink();
  scheduleShareAutoPublish();
}

function scheduleShareAutoPublish() {
  clearTimeout(_pfDebounce);
  if (!isCloudConfigured()) return;
  _pfDebounce = setTimeout(() => { publishSingleCaseToCloud(true); }, 350);
}

function setClientShareMode(mode, skipPublish = false) {
  if (mode === 'portfolio' && !requirePerm('act_manage_portfolio')) return;
  clientShareMode = mode;
  document.getElementById('csModeSingleBtn').classList.toggle('active', mode === 'single');
  document.getElementById('csModePortfolioBtn').classList.toggle('active', mode === 'portfolio');
  document.getElementById('csPortfolioPicker').style.display = mode === 'portfolio' ? 'block' : 'none';
  if (!skipPublish) portfolioDirty = true;
  rebuildClientShareLink();
  if (!skipPublish && isCloudConfigured()) scheduleShareAutoPublish();
}

async function rebuildClientShareLink() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  ensureCaseSecurityKeys(t);
  t.clientPin = document.getElementById('csPinInput').value.trim();
  const upiInp = document.getElementById('csUpiInput');
  if (upiInp) {
    settings.vcUpi = upiInp.value.trim();
    storeSet('sarthi_v3_settings', settings);
  }
  storeSet('sarthi_v3_tasks', tasks);

  const base = getBaseSiteUrl();
  let url = '';
  const ban = document.getElementById('csModeBanner');

  if (isSharedAssociateMode()) {
    const preUrl = (clientShareMode === 'portfolio' && t.portfolioShareUrl) ? t.portfolioShareUrl : (t.clientShareUrl || '');
    if (preUrl) {
      url = preUrl;
      ban.innerHTML = `<div class="alert-box alert-green" style="padding:10px 13px; font-size:0.84rem;"><b>अधिकृत लाइव क्लाइंट लिंक तैयार:</b> आप यह लाइव लिंक सीधे WhatsApp से क्लाइंट को भेज सकते हैं।</div>`;
      document.getElementById('csLinkInput').value = url;
      renderQrInto(document.getElementById('csQrBox'), url);
      return;
    }
  }
  if (clientShareMode === 'portfolio') {
    const pKey = getPortfolioKeyForCase(t);
    const pf = clientPortfolios[pKey];
    const selIds = getSelectedPortfolioCaseIds(t);
    if (isCloudConfigured() && pf && pf.gistId) {
      const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
      url = `${base}client.html?v=40&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}`;
      ban.innerHTML = `<div class="alert-box alert-green" style="padding:10px 13px; font-size:0.84rem;"><b>Multi-Case Live Portal (${selIds.length} मुकदमे एक जगह):</b> क्लाइंट को एक ही लिंक में अपने सभी <b>${selIds.length} चुने हुए मुकदमे</b> (तारीख, धारा, थाना, अपराध सं. व फीस सहित) लाइव दिखेंगे।</div>`;
    } else {
      const items = [];
      for (const cid of selIds) {
        const cObj = tasks.find(x => x.id === cid);
        if (cObj) items.push(await buildClientCaseItem(cObj));
      }
      const snap = encodeBase64Utf8(JSON.stringify({ isPortfolio: true, pin: t.clientPin || '', firm: isIndependentChamber() ? (settings.brandName || settings.vcAdvName || 'Advocate Chamber') : 'Rajvardhan & Associates', advName: settings.vcAdvName, advRole: settings.vcRole, advPhone: settings.vcPhone, advAddr: settings.vcAddr, upi: (settings.vcUpi || '').trim(), cases: items }));
      url = `${base}client.html?v=40#snap=${encodeURIComponent(snap)}`;
      ban.innerHTML = `<div class="alert-box alert-violet" style="padding:10px 13px; font-size:0.84rem;"><b>Multi-Case Link (${selIds.length} मुकदमे):</b> ${isCloudConfigured() ? 'लाइव पोर्टल सेव हो रहा है...' : 'ऑटो-अपडेट हेतु Settings → Admin Vault में Cloud Sync चालू करें।'}</div>`;
    }
  } else {
    const pCnt = getCasePartiesList(t).length;
    if (isCloudConfigured() && t.clientGistId) {
      const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
      url = `${base}client.html?v=40&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}#k=${encodeURIComponent(t.encKey)}`;
      ban.innerHTML = `<div class="alert-box alert-green" style="padding:10px 13px; font-size:0.84rem;"><b>Single Case Live Portal Active:</b> यह लिंक (${escapeHtml(t.title)}) क्लाइंट व सभी ${pCnt > 1 ? pCnt + ' मुलजिमों / पक्षकारों' : '15–20+ मुलजिमों'} के लिए लाइव सक्रिय है।</div>`;
    } else {
      const payload = await buildClientCaseItem(t);
      const snap = encodeBase64Utf8(JSON.stringify(payload));
      url = `${base}client.html?v=40#snap=${encodeURIComponent(snap)}`;
      ban.innerHTML = `<div class="alert-box alert-blue" style="padding:10px 13px; font-size:0.84rem;"><b>${isCloudConfigured() ? 'Live लिंक तैयार हो रहा है...' : 'Instant Mode Active (Single Case)'}</b></div>`;
    }
  }

  document.getElementById('csLinkInput').value = url;
  renderQrInto(document.getElementById('csQrBox'), url);
}

async function publishSingleCaseToCloud(silent = false) {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  ensureCaseSecurityKeys(t);
  t.clientPin = document.getElementById('csPinInput').value.trim();
  const upiInp = document.getElementById('csUpiInput');
  if (upiInp) {
    settings.vcUpi = upiInp.value.trim();
    const sEl = document.getElementById('vcUpi'); if (sEl) sEl.value = settings.vcUpi;
    storeSet('sarthi_v3_settings', settings);
  }
  const st = document.getElementById('csSyncStatus');
  if (clientShareMode === 'portfolio') {
    t.savedPortfolioIds = getSelectedPortfolioCaseIds(t);
  }
  storeSet('sarthi_v3_tasks', tasks);

  if (!isCloudConfigured()) {
    portfolioDirty = false;
    await rebuildClientShareLink();
    if (!silent) showToast('ऑटो-अपडेट के लिए Admin Vault में Cloud Sync चालू करें।');
    return;
  }
  if (st) st.textContent = 'लाइव पोर्टल पर सटीक डेटा अपलोड हो रहा है...';
  try {
    await publishCaseGistToGitHub(t, true);
    if (clientShareMode === 'portfolio') {
      const pKey = getPortfolioKeyForCase(t);
      const selIds = getSelectedPortfolioCaseIds(t);
      await publishPortfolioToGitHub(pKey, selIds, t.clientPin || '', true);
      if (st) st.textContent = `✔ लाइव सेव: सभी ${selIds.length} चुने हुए मुकदमे एक साथ${settings.vcUpi ? ' + UPI QR (' + settings.vcUpi + ')' : ''}`;
    } else {
      if (st) st.textContent = `✔ लाइव सेव: यह मुकदमा तैयार${settings.vcUpi ? ' + UPI QR (' + settings.vcUpi + ')' : ''}`;
    }
    await saveChamberToGitHub();
    portfolioDirty = false;
    await rebuildClientShareLink();
    updateTelemetryStrip();
    if (!silent) showToast('लाइव क्लाइंट पोर्टल अपडेट हो गया!');
  } catch (e) {
    if (st) st.textContent = 'सिंक त्रुटि: ' + e.message;
    await rebuildClientShareLink();
    if (!silent) showToast(e.message);
  }
}

async function ensureSharePublishedBeforeAction() {
  clearTimeout(_pfDebounce);
  if (portfolioDirty && isCloudConfigured()) {
    await publishSingleCaseToCloud(true);
  } else {
    await rebuildClientShareLink();
  }
}

async function sendClientLinkWA() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  const pinLine = t.clientPin ? `\nसुरक्षा पिन (Private PIN): *${t.clientPin}*` : '';
  const selCnt = clientShareMode === 'portfolio' ? getSelectedPortfolioCaseIds(t).length : 1;
  const multiNote = clientShareMode === 'portfolio' ? `आपके सभी ${selCnt} मुकदमों` : `आपके मुकदमे (*${t.title}*)`;
  const msg = `*अधिकृत डिजिटल केस पोर्टल — राजवर्धन एंड एसोसिएट्स*\nपक्षकार: ${t.person || 'संबंधित पक्षकार'}\n\n${multiNote} की लाइव नियत तिथि, संबंधित धारा, थाना, अपराध संख्या, कार्यवाही इतिहास, फीस विवरण एवं गुप्त आधिकारिक सूचना हेतु आपका निजी पोर्टल लिंक नीचे दिया जा रहा है। इसे खोलकर अपने फोन में इंस्टॉल कर लें:\n\n${link}${pinLine}\n\n— *कार्यालय: राजवर्धन एंड एसोसिएट्स*\n28, गुरु नानक मार्केट, मेन बाज़ार, जानसठ, जिला मुज़फ्फरनगर (उ.प्र.)`;
  const ph = cleanPhone(t.phone);
  window.open(ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

async function sendGroupAccusedLinkWA() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  const parties = getCasePartiesList(t);
  const pinLine = t.clientPin ? `\nसुरक्षा पिन (PIN): *${t.clientPin}*` : '';
  const msg = `*अधिकृत सामूहिक केस पोर्टल सूचना — राजवर्धन एंड एसोसिएट्स*\nमुकदमा: *${t.title}*${t.court ? ` (${t.court})` : ''}${t.section ? ` • धारा: ${t.section}` : ''}\n\nइस मुकदमे के सभी पक्षकार / सह-अभियुक्त (${parties.length > 1 ? parties.length + ' पक्षकार' : 'सभी मुलजिम'}) नीचे दिए गए *एक ही आधिकारिक लिंक* को अपने-अपने मोबाइल में खोलकर इंस्टॉल कर लें और पोर्टल के ऊपर अपना नाम चुन लें।\n\nअगली तारीख, चैंबर निर्देश एवं आधिकारिक सूचनाएँ सभी पक्षकारों को एक साथ लाइव प्राप्त होंगी:\n\n${link}${pinLine}\n\n— *कार्यालय: राजवर्धन एंड एसोसिएट्स*\n28, गुरु नानक मार्केट, मेन बाज़ार, जानसठ, जिला मुज़फ्फरनगर (उ.प्र.)`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

async function copyClientShareLink() {
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  navigator.clipboard?.writeText(link).then(() => showToast('Client Portal Link Copied!'));
}
async function previewClientApp() {
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  if (link) window.open(link, '_blank');
}

// DEDICATED MULTI-CASE PORTFOLIO MANAGER (3, 4, 5, 7+ CASES IN ONE VIEW!)
function openPortfolioManagerModal() {
  if (!requirePerm('act_manage_portfolio')) return;
  hapticTap(10);
  const courtCases = tasks.filter(x => x.type === 'court');
  const sel = document.getElementById('pmQuickCaseSelect');
  if (sel) {
    sel.innerHTML = courtCases.length
      ? courtCases.map(c => `<option value="${c.id}">${escapeHtml(c.title)}${c.person ? ' (' + escapeHtml(c.person) + ')' : ''}</option>`).join('')
      : '<option value="">पहले Cases टैब में मुकदमे दर्ज करें</option>';
  }
  renderPortfolioManagerList();
  openModal('portfolioManagerModal');
}

function launchPortfolioBuilderFromManager() {
  const sel = document.getElementById('pmQuickCaseSelect');
  const cid = Number(sel && sel.value ? sel.value : 0);
  if (!cid) { showToast('पहले कोई केस चुनें।'); return; }
  closeModal('portfolioManagerModal');
  openClientShareModal(cid, 'portfolio');
}

function renderPortfolioManagerList() {
  const box = document.getElementById('pmListBox'); if (!box) return;
  const entries = Object.entries(clientPortfolios || {}).filter(([k, pf]) => pf && Array.isArray(pf.caseIds) && pf.caseIds.length > 0);
  if (!entries.length) {
    box.innerHTML = '<p class="sub-note">अभी कोई मल्टी-केस पोर्टफोलियो नहीं बना है। ऊपर कोई मुख्य केस चुनकर <b>+ बनाएं / एडिट करें</b> दबाएँ और उस व्यक्ति के 3, 4, 5 या 7 मुकदमे टिक कर दें।</p>';
    return;
  }
  const base = getBaseSiteUrl();
  const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
  box.innerHTML = entries.map(([pKey, pf]) => {
    const validCases = pf.caseIds.map(id => tasks.find(x => x.id === Number(id))).filter(Boolean);
    if (!validCases.length) return '';
    const firstId = validCases[0].id;
    const liveUrl = pf.gistId ? `${base}client.html?v=40&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}` : '';
    return `<div class="item-card today" style="padding:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
        <b>${escapeHtml(pf.label || validCases[0].person || validCases[0].title)}</b>
        <span class="pill-tag saved">${validCases.length} मुकदमे एक लिंक में</span>
      </div>
      <div class="item-meta" style="margin-bottom:8px;">${validCases.map((c, i) => `${i + 1}. <b>${escapeHtml(c.title)}</b> (${niceDate(c.date)})`).join('<br>')}</div>
      <div class="item-actions" style="margin-top:6px; padding-top:8px;">
        <button class="btn btn-primary btn-sm" onclick="closeModal('portfolioManagerModal'); openClientShareModal(${firstId}, 'portfolio')">Edit / Add Cases</button>
        ${liveUrl ? `<button class="btn btn-outline btn-sm" onclick="window.open('${liveUrl}','_blank')">Preview</button><button class="btn btn-soft btn-sm" onclick="navigator.clipboard?.writeText('${liveUrl}').then(()=>showToast('Multi-Case Link Copied!'))">Copy Link</button>` : ''}
        <button class="btn btn-soft btn-sm" onclick="deleteSavedPortfolio('${escapeHtml(pKey)}')">${SVG.trash}</button>
      </div>
    </div>`;
  }).join('');
}

function deleteSavedPortfolio(pKey) {
  if (!confirm('इस मल्टी-केस पोर्टफोलियो लिंक को सूची से हटाएँ? (आपके केस सुरक्षित रहेंगे)')) return;
  delete clientPortfolios[pKey];
  storeSet('asr_v18_portfolios', clientPortfolios);
  tasks.forEach(x => { if (x.portfolioKey === pKey) { x.portfolioKey = ''; x.savedPortfolioIds = [x.id]; } });
  storeSet('sarthi_v3_tasks', tasks);
  renderPortfolioManagerList();
  autoSyncToCloud();
  showToast('Portfolio removed.');
}

// ==================== 8B. TWO-WAY OFFICIAL ENCRYPTED MESSAGING & READ-RECEIPT ENGINE ====================
function openOfficialMsgModal(caseId) {
  if (!requirePerm('view_messages')) return;
  const t = tasks.find(x => x.id === caseId); if (!t) return;
  hapticTap(10);
  ensureCaseSecurityKeys(t);
  activeOfficialMsgCaseId = caseId;
  t.unreadClientMsgs = 0;
  storeSet('sarthi_v3_tasks', tasks);
  document.getElementById('omCaseTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}${t.section ? ' • u/s ' + t.section : ''}`;
  document.getElementById('omInput').value = '';
  renderOfficialThread(t);
  renderClientInboxBanner();
  renderDiary();
  openModal('officialMsgModal');
  pollSingleCaseInbox(t);
}

function fillOfficialTemplate(txt) {
  hapticTap(8);
  const el = document.getElementById('omInput');
  if (el) { el.value = txt; el.focus(); }
}

function fmtShortStamp(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return `${d.getDate()} ${EN_MONTHS[d.getMonth()]}, ${formatTime12(`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`)}`;
  } catch (e) { return ''; }
}

function renderOfficialThread(t) {
  const box = document.getElementById('omThreadBox');
  if (!box) return;
  const msgs = t.officialMessages || [];
  if (!msgs.length) {
    box.innerHTML = '<p class="sub-note" style="margin:0; text-align:center;">अभी कोई आधिकारिक संदेश नहीं। नीचे से क्लाइंट / सभी मुलजिमों को प्रथम आधिकारिक सूचना भेजें।</p>';
    return;
  }
  const allParties = getCasePartiesList(t);
  box.innerHTML = msgs.map(m => {
    const isAdv = m.from === 'advocate';
    const readList = Array.isArray(m.readBy) ? m.readBy : [];
    let proofHtml = '';
    if (isAdv) {
      const readNamesLow = new Set(readList.map(r => normalizeMatchStr(r.name)));
      const unreadParties = allParties.filter(p => !readNamesLow.has(normalizeMatchStr(p)));
      if (allParties.length > 1) {
        const readStr = readList.length
          ? `<div class="read-proof-line">✔ पढ़ा (${readList.length}/${allParties.length} पक्षकार): ${readList.map(r => `${escapeHtml(r.name || 'Party')} (${fmtShortStamp(r.at)})`).join(' • ')}</div>`
          : '';
        const pendStr = unreadParties.length
          ? `<div class="read-proof-pending">⏳ पढ़ना शेष (${unreadParties.length}): ${escapeHtml(unreadParties.slice(0, 10).join(', '))}${unreadParties.length > 10 ? ` + ${unreadParties.length - 10} अन्य` : ''}</div>`
          : '';
        proofHtml = readStr + pendStr;
      } else {
        proofHtml = readList.length
          ? `<div class="read-proof-line">✔ पढ़ा व स्वीकार किया: ${readList.map(r => `${escapeHtml(r.name || 'Client')} (${fmtShortStamp(r.at)})`).join(' • ')}</div>`
          : `<div class="read-proof-pending">⏳ क्लाइंट द्वारा पढ़ा जाना शेष (Sent)</div>`;
      }
    }
    return `<div class="omsg ${isAdv ? 'adv' : 'cli'}">
      <div style="font-size:0.74rem; font-weight:800; color:${isAdv ? 'var(--primary)' : 'var(--accent)'}; margin-bottom:3px;">${isAdv ? 'अधिवक्ता महोदय (आधिकारिक सूचना)' : 'क्लाइंट / पक्षकार: ' + escapeHtml(m.sender || t.person || 'Client')}</div>
      <div>${escapeHtml(m.text).replace(/\n/g, '<br>')}</div>
      <div class="omsg-meta"><span>${fmtShortStamp(m.at)}</span><span>AES-256 Encrypted</span></div>
      ${proofHtml}
    </div>`;
  }).join('');
  box.scrollTop = box.scrollHeight;
}

async function sendOfficialNoticeToClient() {
  if (!requirePerm('act_send_notice')) return;
  const t = tasks.find(x => x.id === activeOfficialMsgCaseId); if (!t) return;
  const text = document.getElementById('omInput').value.trim();
  if (!text) { showToast('आधिकारिक संदेश लिखें।'); return; }
  hapticTap(15);
  ensureCaseSecurityKeys(t);

  const msgObj = {
    id: 'm_' + Date.now() + '_' + randomHex(4),
    from: 'advocate',
    sender: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
    text,
    at: new Date().toISOString(),
    readBy: []
  };
  t.officialMessages = t.officialMessages || [];
  t.officialMessages.push(msgObj);
  storeSet('sarthi_v3_tasks', tasks);
  document.getElementById('omInput').value = '';
  renderOfficialThread(t);

  const btn = document.getElementById('omSendBtn');
  if (btn) btn.disabled = true;
  try {
    if (isCloudConfigured()) {
      await publishCaseGistToGitHub(t, true);
      await syncPortfoliosContainingCase(t.id, { type: 'notice', caseId: String(t.id), caseTitle: t.title, msg: msgObj });
      await saveChamberToGitHub();
    }
    await pushEncryptedSignalToClient(t.channelId, t.encKey, {
      type: 'notice',
      caseId: String(t.id),
      caseTitle: t.title,
      msg: msgObj
    });
    if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_send_notice', 'send_notice', { caseId: t.id, msgObj }, `${t.title} को आधिकारिक सूचना भेजी`); } else { recordPrincipalAudit('comm', `आधिकारिक गुप्त सूचना भेजी: ${text.slice(0, 80)}`, t.id, t.title); }
    showToast('गुप्त आधिकारिक सूचना क्लाइंट को भेज दी गई!');
  } catch (e) {
    showToast('Saved locally; sync retry pending.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function copyOfficialMsgProof() {
  const t = tasks.find(x => x.id === activeOfficialMsgCaseId); if (!t) return;
  const log = `OFFICIAL ENCRYPTED COMMUNICATION RECORD — RAJVARDHAN & ASSOCIATES\nCase: ${t.title} (${t.court || '-'}, u/s ${t.section || '-'})\n\n` +
    (t.officialMessages || []).map((m, i) => {
      const who = m.from === 'advocate' ? 'Advocate Chamber' : `Client (${m.sender || t.person || 'Party'})`;
      const rd = (m.readBy && m.readBy.length) ? ` | Read Proof: ${m.readBy.map(r => `${r.name} @ ${fmtShortStamp(r.at)}`).join(', ')}` : '';
      return `${i + 1}. [${fmtShortStamp(m.at)}] ${who}: ${m.text}${rd}`;
    }).join('\n');
  navigator.clipboard?.writeText(log).then(() => showToast('Official Proof Log Copied!'));
}

function renderClientInboxBanner() {
  const box = document.getElementById('clientInboxBanner');
  if (!box) return;
  if (!hasPerm('view_messages')) { box.innerHTML = ''; return; }
  const unreadCases = tasks.filter(t => t.type === 'court' && Number(t.unreadClientMsgs || 0) > 0);
  if (!unreadCases.length) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="alert-box alert-green">
    <div style="font-weight:800; margin-bottom:7px;">नया गुप्त क्लाइंट संदेश प्राप्त (${unreadCases.reduce((s, c) => s + Number(c.unreadClientMsgs || 0), 0)})</div>
    ${unreadCases.map(c => {
      const last = (c.officialMessages || []).slice().reverse().find(m => m.from === 'client');
      return `<div style="padding:8px 0; border-top:1px dashed var(--border); display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="min-width:0;"><b>${escapeHtml(c.title)}</b> <span class="unread-dot-badge">${c.unreadClientMsgs}</span><br><small>${last ? escapeHtml((last.sender || 'Client') + ': ' + last.text.slice(0, 70)) : 'New encrypted message'}</small></div>
        <button class="btn btn-primary btn-sm" onclick="openOfficialMsgModal(${c.id})">पढ़ें / जवाब दें</button>
      </div>`;
    }).join('')}
  </div>`;
}

let _pollingInbox = false;

async function ingestDecryptedInboxEvent(t, data) {
  if (!t || !data || typeof data !== 'object') return false;
  let changed = false;
  t.officialMessages = t.officialMessages || [];

  if (data.type === 'client_msg' && data.id && data.text) {
    if (!t.officialMessages.some(m => m.id === data.id)) {
      t.officialMessages.push({
        id: data.id,
        from: 'client',
        sender: data.sender || t.person || 'Client',
        text: data.text,
        at: data.at || new Date().toISOString()
      });
      t.unreadClientMsgs = Number(t.unreadClientMsgs || 0) + 1;
      changed = true;
      recordPermanentAudit('client', data.sender || t.person || 'Client', 'case:' + t.id, 'comm', `क्लाइंट ने संदेश भेजा: ${String(data.text).slice(0, 90)}`, t.id, t.title, 'cli_msg_' + data.id);
      fireSystemNotification(
        `नया क्लाइंट संदेश — ${t.title}`,
        `${data.sender || t.person || 'Client'}: ${String(data.text).slice(0, 120)}`,
        null,
        'cli_' + data.id
      );
    }
  } else if (data.type === 'read_receipt' && data.msgId) {
    const target = t.officialMessages.find(m => m.id === data.msgId);
    if (target) {
      target.readBy = target.readBy || [];
      const who = data.reader || t.person || 'Client';
      if (!target.readBy.some(r => r.name === who)) {
        target.readBy.push({ name: who, at: data.at || new Date().toISOString() });
        changed = true;
        recordPermanentAudit('client', who, 'case:' + t.id, 'comm', `आधिकारिक सूचना पढ़कर पुष्टि की`, t.id, t.title, 'cli_rd_' + data.msgId + '_' + who);
      }
    }
  } else if (data.type === 'portal_install' && data.at) {
    t.clientStats = t.clientStats || { installs: [], views: [] };
    t.clientStats.installs = Array.isArray(t.clientStats.installs) ? t.clientStats.installs : [];
    const evId = data.id || ('inst_' + data.at);
    if (!t.clientStats.installs.some(x => x.id === evId)) {
      t.clientStats.installs.unshift({
        id: evId,
        party: data.party || t.person || 'Client',
        at: data.at,
        device: data.device || 'Mobile PWA'
      });
      // Permanent retention — never truncated
      changed = true;
      recordPermanentAudit('client', data.party || t.person || 'Client', 'case:' + t.id, 'portal', `मोबाइल में क्लाइंट ऐप इंस्टॉल किया (${data.device || 'PWA'})`, t.id, t.title, evId, data.at);
    }
  } else if (data.type === 'portal_view' && data.at) {
    t.clientStats = t.clientStats || { installs: [], views: [] };
    t.clientStats.views = Array.isArray(t.clientStats.views) ? t.clientStats.views : [];
    const evId = data.id || ('vw_' + data.at);
    if (!t.clientStats.views.some(x => x.id === evId)) {
      t.clientStats.views.unshift({
        id: evId,
        party: data.party || t.person || 'Client',
        at: data.at,
        mode: data.mode || 'Browser'
      });
      // Permanent retention — never truncated
      changed = true;
      recordPermanentAudit('client', data.party || t.person || 'Client', 'case:' + t.id, 'portal', `क्लाइंट पोर्टल टच / तारीख देखी (${data.mode || 'Browser'})`, t.id, t.title, evId, data.at);
    }
  } else if (data.type === 'attendance_rsvp' && data.at) {
    const evId = data.id || ('rsvp_' + data.at);
    if (!t.attendanceRsvp || t.attendanceRsvp.id !== evId) {
      t.attendanceRsvp = {
        id: evId,
        date: data.hearingDate || t.date || '',
        status: data.status === 'absent' ? 'absent' : 'coming',
        reason: String(data.reason || '').trim(),
        party: data.party || t.person || 'Client',
        at: data.at,
        seenByAdv: false
      };
      changed = true;
      recordPermanentAudit('client', t.attendanceRsvp.party, 'case:' + t.id, 'comm', `RSVP: ${t.attendanceRsvp.status === 'coming' ? 'कोर्ट आ रहे हैं ✔' : 'हाजिरी माफी सूचना ✖'}${t.attendanceRsvp.reason ? ' — ' + t.attendanceRsvp.reason : ''}`, t.id, t.title, evId, data.at);
      fireSystemNotification(
        `उपस्थिति सूचना (RSVP) — ${t.title}`,
        `${t.attendanceRsvp.party}: ${t.attendanceRsvp.status === 'coming' ? 'कल कोर्ट आ रहे हैं ✔' : 'नहीं आ पाएँगे (हाजिरी माफी)'}${t.attendanceRsvp.reason ? ' — ' + t.attendanceRsvp.reason : ''}`,
        null,
        'rsvp_' + evId
      );
    }
  } else if (data.type === 'appt_request' && data.id) {
    t.apptRequests = Array.isArray(t.apptRequests) ? t.apptRequests : [];
    if (!t.apptRequests.some(a => a.id === data.id)) {
      t.apptRequests.unshift({
        id: data.id,
        party: data.party || t.person || 'Client',
        date: data.date || todayStr(0),
        slot: data.slot || '4:00 PM – 6:00 PM',
        office: data.office || 'Jansath Office',
        note: String(data.note || '').trim(),
        status: 'pending',
        replyText: '',
        at: data.at || new Date().toISOString()
      });
      t.apptRequests = t.apptRequests.slice(0, 20);
      changed = true;
      recordPermanentAudit('client', data.party || t.person || 'Client', 'case:' + t.id, 'comm', `चैंबर भेंट अनुरोध: ${niceDate(data.date)} (${data.slot || ''})`, t.id, t.title, 'ap_' + data.id, data.at);
      fireSystemNotification(
        `भेंट समय अनुरोध — ${t.title}`,
        `${data.party || 'Client'} • ${niceDate(data.date)} (${data.slot || ''})`,
        null,
        'appt_' + data.id
      );
    }
  } else if (data.type === 'client_doc' && data.id && data.b64) {
    t.receivedDocIds = Array.isArray(t.receivedDocIds) ? t.receivedDocIds : [];
    if (!t.receivedDocIds.includes(data.id)) {
      t.receivedDocIds.push(data.id);
      try {
        const bytes = b64ToBytes(data.b64);
        const blob = new Blob([bytes], { type: data.mime || 'image/jpeg' });
        const docName = `[Client: ${data.party || 'Party'}] ${data.docTitle || data.fileName || 'Document.jpg'}`;
        await dbPut('case_docs', {
          docId: `clidoc_${t.id}_${data.id}`,
          caseId: t.id,
          name: docName,
          type: data.mime || 'image/jpeg',
          date: todayStr(0),
          fromClient: true,
          blob
        });
        t.recentClientDocs = Array.isArray(t.recentClientDocs) ? t.recentClientDocs : [];
        t.recentClientDocs.unshift({ id: data.id, name: docName, party: data.party || 'Client', at: data.at || new Date().toISOString(), seen: false });
        t.recentClientDocs = t.recentClientDocs.slice(0, 15);
        changed = true;
        recordPermanentAudit('client', data.party || 'Client', 'case:' + t.id, 'portal', `एन्क्रिप्टेड कागज़/फोटो अपलोड किया: ${data.docTitle || 'Photo'}`, t.id, t.title, 'cdoc_' + data.id, data.at);
        fireSystemNotification(
          `क्लाइंट दस्तावेज़ प्राप्त — ${t.title}`,
          `${data.party || 'Client'} ने एन्क्रिप्टेड कागज़/फोटो भेजा: ${data.docTitle || 'Photo'}`,
          null,
          'cdoc_' + data.id
        );
      } catch (e) {}
    }
  }
  return changed;
}

function refreshAfterInboxChange(t) {
  storeSet('sarthi_v3_tasks', tasks);
  renderClientActionBanner();
  renderClientInboxBanner();
  renderDashboard();
  renderDiary();
  if (homeSubView === 'stats') renderHomeStatsTab();
  if (document.getElementById('clientStatsModal')?.classList.contains('open')) renderClientStatsModal();
  if (activeOfficialMsgCaseId === t.id) renderOfficialThread(t);
  autoSyncToCloud(t.id);
}

async function pollSingleCaseInbox(t) {
  if (!t || !t.channelId || !t.encKey) return false;
  const since = ntfyLastTsMap[t.channelId] ? String(ntfyLastTsMap[t.channelId]) : 'all';
  try {
    const res = await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(t.channelId + '_a')}/json?poll=1&since=${encodeURIComponent(since)}`, {}, 9000);
    if (!res.ok) return false;
    const rawText = await res.text();
    if (!rawText.trim()) return false;

    let changed = false, maxTs = Number(ntfyLastTsMap[t.channelId] || 0);
    const lines = rawText.trim().split('\n');
    for (const ln of lines) {
      let row = null;
      try { row = JSON.parse(ln); } catch (e) { continue; }
      if (!row || row.event !== 'message' || !row.message) continue;
      if (row.time && Number(row.time) > maxTs) maxTs = Number(row.time);
      const data = await e2eDecryptObj(row.message, t.encKey);
      if (!data) continue;
      if (await ingestDecryptedInboxEvent(t, data)) changed = true;
    }
    if (maxTs > 0) {
      ntfyLastTsMap[t.channelId] = maxTs + 1;
      storeSet('asr_v18_ntfy_ts', ntfyLastTsMap);
    }
    if (changed) refreshAfterInboxChange(t);
    return changed;
  } catch (e) { return false; }
}

// INSTANT (<1 SEC) REAL-TIME MULTI-TOPIC SSE PUSH FOR ADVOCATE PHONE NOTIFICATIONS!
function connectAdvocateLiveInboxStream() {
  try {
    advInboxSseList.forEach(es => { try { es.close(); } catch (e) {} });
    advInboxSseList = [];
    const activeCourt = tasks.filter(t => t.type === 'court' && t.channelId && t.encKey);
    if (!activeCourt.length || typeof EventSource === 'undefined') return;

    const topicToTask = {};
    const topics = [];
    for (const c of activeCourt) {
      const top = c.channelId + '_a';
      if (!topicToTask[top]) { topicToTask[top] = c; topics.push(top); }
    }
    // Chunk into groups of 30 topics per SSE connection (ntfy supports comma-separated multi-topic SSE)
    for (let i = 0; i < topics.length; i += 30) {
      const batch = topics.slice(i, i + 30);
      const es = new EventSource(`${RELAY_BASE}/${batch.map(encodeURIComponent).join(',')}/sse`);
      es.onmessage = async (ev) => {
        try {
          const row = JSON.parse(ev.data);
          if (!row || row.event !== 'message' || !row.message || !row.topic) return;
          const t = topicToTask[row.topic];
          if (!t || !t.encKey) return;
          if (row.time) {
            ntfyLastTsMap[t.channelId] = Math.max(Number(ntfyLastTsMap[t.channelId] || 0), Number(row.time) + 1);
            storeSet('asr_v18_ntfy_ts', ntfyLastTsMap);
          }
          const data = await e2eDecryptObj(row.message, t.encKey);
          if (!data) return;
          if (await ingestDecryptedInboxEvent(t, data)) refreshAfterInboxChange(t);
        } catch (e) {}
      };
      advInboxSseList.push(es);
    }
  } catch (e) {}
}

async function pollAllClientInboxes() {
  if (_pollingInbox) return;
  _pollingInbox = true;
  try {
    const activeCourt = tasks.filter(t => t.type === 'court' && t.channelId && t.encKey);
    for (const t of activeCourt) {
      await pollSingleCaseInbox(t);
    }
  } finally {
    _pollingInbox = false;
  }
}
setInterval(() => { if (!document.hidden) pollAllClientInboxes(); }, 25000);
window.addEventListener('online', () => { pollAllClientInboxes(); connectAdvocateLiveInboxStream(); });

// ==================== 8D. CLIENT ACTION BANNER (APPOINTMENTS, RSVP & ENCRYPTED DOCS) ====================
function renderClientActionBanner() {
  const box = document.getElementById('clientActionBanner');
  if (!box) return;
  if (!hasPerm('view_messages')) { box.innerHTML = ''; return; }
  const rows = [];

  for (const c of tasks) {
    if (c.type !== 'court' || c.status === 'done') continue;

    // 1. Pending Appointment Slot Requests
    const pendAppts = (c.apptRequests || []).filter(a => a.status === 'pending');
    for (const a of pendAppts) {
      rows.push(`<div class="alert-box alert-violet" style="padding:12px 14px;">
        <div style="font-weight:800; margin-bottom:4px;">📅 चैंबर भेंट अनुरोध — ${escapeHtml(c.title)}</div>
        <div style="font-size:0.84rem; margin-bottom:8px;"><b>${escapeHtml(a.party)}</b> • ${niceDate(a.date)} • <b>${escapeHtml(a.slot)}</b> (${escapeHtml(a.office)})${a.note ? '<br>कारण: ' + escapeHtml(a.note) : ''}</div>
        <div style="display:flex; gap:7px; flex-wrap:wrap;">
          ${hasPerm('act_send_notice') ? `<button class="btn btn-primary btn-sm" onclick="respondClientAppt(${c.id},'${escapeHtml(a.id)}','approved')">✔ स्वीकृत करें</button>
          <button class="btn btn-outline btn-sm" onclick="respondClientAppt(${c.id},'${escapeHtml(a.id)}','rescheduled')">नया समय सुझाएँ</button>` : '<small style="color:var(--muted);">(केवल देखने की अनुमति)</small>'}
        </div>
      </div>`);
    }

    // 2. Unseen Attendance RSVP (Coming / Absent)
    if (c.attendanceRsvp && !c.attendanceRsvp.seenByAdv) {
      const r = c.attendanceRsvp;
      const isAbs = r.status === 'absent';
      rows.push(`<div class="alert-box ${isAbs ? 'alert-red' : 'alert-green'}" style="padding:11px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <b>${isAbs ? '✖ हाजिरी माफी सूचना (RSVP)' : '✔ कोर्ट उपस्थिति पुष्टि (RSVP)'} — ${escapeHtml(c.title)}</b><br>
            <small><b>${escapeHtml(r.party)}</b> (${niceDate(r.date || c.date)}): ${isAbs ? 'नहीं आ पाएँगे — हाजिरी माफी हेतु' : 'तारीख पर कोर्ट आ रहे हैं'}${r.reason ? ' • ' + escapeHtml(r.reason) : ''}</small>
          </div>
          <button class="btn btn-soft btn-sm" onclick="dismissRsvpAlert(${c.id})">ठीक है</button>
        </div>
      </div>`);
    }

    // 3. Unseen Encrypted Client Uploads
    const unseenDocs = (c.recentClientDocs || []).filter(d => !d.seen);
    if (unseenDocs.length) {
      rows.push(`<div class="alert-box alert-blue" style="padding:11px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <b>📎 क्लाइंट ने सुरक्षित कागज़ भेजा (${unseenDocs.length}) — ${escapeHtml(c.title)}</b><br>
            <small>${escapeHtml(unseenDocs[0].name)} • सीधे केस लॉकर में सेव हो गया</small>
          </div>
          <button class="btn btn-primary btn-sm" onclick="markClientDocsSeen(${c.id}); openCaseDocsModal(${c.id})">लॉकर खोलें</button>
        </div>
      </div>`);
    }
  }
  box.innerHTML = rows.join('');
}

function dismissRsvpAlert(caseId) {
  if (!requirePerm('act_send_notice')) return;
  const c = tasks.find(x => x.id === caseId); if (!c || !c.attendanceRsvp) return;
  c.attendanceRsvp.seenByAdv = true;
  storeSet('sarthi_v3_tasks', tasks);
  renderClientActionBanner();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_send_notice', 'dismiss_rsvp', { caseId }, `RSVP अलर्ट पूर्ण मार्क किया`); }
  else { autoSyncToCloud(caseId); }
}

function markClientDocsSeen(caseId) {
  const c = tasks.find(x => x.id === caseId); if (!c || !Array.isArray(c.recentClientDocs)) return;
  c.recentClientDocs.forEach(d => { d.seen = true; });
  storeSet('sarthi_v3_tasks', tasks);
  renderClientActionBanner();
}

async function respondClientAppt(caseId, apptId, decision) {
  if (!requirePerm('act_send_notice')) return;
  const c = tasks.find(x => x.id === caseId); if (!c) return;
  const ap = (c.apptRequests || []).find(a => a.id === apptId); if (!ap) return;
  let replyText = '';
  if (decision === 'approved') {
    replyText = `आपका भेंट समय स्वीकृत किया गया है: ${niceDate(ap.date)} (${ap.slot}, ${ap.office})। कृपया समय पर पधारें।`;
  } else {
    const alt = prompt('नया उपयुक्त दिन व समय लिखें (जैसे: कल शाम 5:00 बजे जानसठ कार्यालय):', `कल शाम 5:00 बजे (${ap.office})`);
    if (alt === null) return;
    replyText = `सुझाया गया नया भेंट समय: ${alt.trim() || 'कृपया चैंबर से पुष्टि करें'}।`;
  }
  hapticTap(14);
  ap.status = decision;
  ap.replyText = replyText;
  ap.repliedAt = new Date().toISOString();

  ensureCaseSecurityKeys(c);
  const msgObj = {
    id: 'm_ap_' + Date.now(),
    from: 'advocate',
    sender: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
    text: `[भेंट समय उत्तर] ${replyText}`,
    at: new Date().toISOString(),
    readBy: []
  };
  c.officialMessages = c.officialMessages || [];
  c.officialMessages.push(msgObj);
  storeSet('sarthi_v3_tasks', tasks);
  renderClientActionBanner();

  const pushEvt = { type: 'appt_response', caseTitle: c.title, appt: ap, msg: msgObj, at: new Date().toISOString() };
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_send_notice', 'appt_response', { caseId: c.id, apptId, decision, replyText }, `${c.title} भेंट अनुरोध उत्तर: ${decision}`); }
  else { autoSyncToCloud(c.id, null, pushEvt); }
  showToast(decision === 'approved' ? 'भेंट समय स्वीकृत व क्लाइंट को सूचित!' : 'नया समय क्लाइंट को भेज दिया गया!');
}

// ==================== 8E. WITNESS TRACKER (PW-1, PW-2, DW-1) ====================
function openWitnessModal(caseId) {
  if (!requirePerm('view_files_notes')) return;
  const c = tasks.find(x => x.id === caseId); if (!c) return;
  hapticTap(10);
  activeWitnessCaseId = caseId;
  document.getElementById('witCaseTitle').textContent = `${c.title}${c.court ? ' (' + c.court + ')' : ''}`;
  document.getElementById('witNameInput').value = '';
  document.getElementById('witNoteInput').value = '';
  renderWitnessModal();
  openModal('witnessModal');
}

function addWitnessToCase() {
  if (!requirePerm('act_manage_witness')) return;
  const c = tasks.find(x => x.id === activeWitnessCaseId); if (!c) return;
  const code = document.getElementById('witCodeSelect').value;
  const name = document.getElementById('witNameInput').value.trim();
  const status = document.getElementById('witStatusSelect').value;
  const note = document.getElementById('witNoteInput').value.trim();
  if (!name) { showToast('गवाह का नाम लिखें।'); return; }
  hapticTap(12);
  c.witnesses = Array.isArray(c.witnesses) ? c.witnesses : [];
  c.witnesses.push({ id: 'w_' + Date.now(), code, name, status, note, updatedAt: todayStr(0) });
  storeSet('sarthi_v3_tasks', tasks);
  document.getElementById('witNameInput').value = '';
  document.getElementById('witNoteInput').value = '';
  renderWitnessModal(); renderDiary();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_witness', 'sync_witnesses', { caseId: c.id, witnesses: c.witnesses }, `${c.title} में गवाह जोड़ा: ${code} ${name}`); }
  else { recordPrincipalAudit('case', `गवाह जोड़ा: ${code} — ${name} (${status})`, c.id, c.title); autoSyncToCloud(c.id); }
  showToast(`${code} (${name}) सूची में जुड़ गया!`);
}

function cycleWitnessStatus(witId) {
  if (!requirePerm('act_manage_witness')) return;
  const c = tasks.find(x => x.id === activeWitnessCaseId); if (!c || !Array.isArray(c.witnesses)) return;
  const w = c.witnesses.find(x => x.id === witId); if (!w) return;
  const order = ['Pending', 'Chief Done', 'Cross Done', 'Hostile'];
  w.status = order[(order.indexOf(w.status) + 1) % order.length];
  w.updatedAt = todayStr(0);
  hapticTap(10);
  storeSet('sarthi_v3_tasks', tasks);
  renderWitnessModal(); renderDiary();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_witness', 'sync_witnesses', { caseId: c.id, witnesses: c.witnesses }, `${c.title} गवाह स्थिति बदली: ${w.code} -> ${w.status}`); }
  else { recordPrincipalAudit('case', `गवाह स्थिति एडिट की: ${w.code} ${w.name} → ${w.status}`, c.id, c.title); autoSyncToCloud(c.id); }
}

function deleteWitness(witId) {
  if (!requirePerm('act_manage_witness')) return;
  if (!confirm('क्या आप इसे डिलीट करना चाहते हैं?')) return;
  const c = tasks.find(x => x.id === activeWitnessCaseId); if (!c || !Array.isArray(c.witnesses)) return;
  const oldW = c.witnesses.find(x => x.id === witId);
  c.witnesses = c.witnesses.filter(x => x.id !== witId);
  storeSet('sarthi_v3_tasks', tasks);
  renderWitnessModal(); renderDiary();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_witness', 'sync_witnesses', { caseId: c.id, witnesses: c.witnesses }, `${c.title} से गवाह हटाया`); }
  else { recordPrincipalAudit('case', `गवाह हटाया (डिलीट): ${oldW ? oldW.code + ' ' + oldW.name : ''}`, c.id, c.title); autoSyncToCloud(c.id); }
}

function renderWitnessModal() {
  const c = tasks.find(x => x.id === activeWitnessCaseId); if (!c) return;
  const list = Array.isArray(c.witnesses) ? c.witnesses : [];
  const doneCnt = list.filter(w => w.status === 'Cross Done' || w.status === 'Hostile').length;
  document.getElementById('witProgressSummary').innerHTML = `<b>कुल गवाह: ${list.length}</b> • जिरह/निस्तारित: <b style="color:var(--ok);">${doneCnt}</b> • शेष: <b style="color:var(--danger);">${list.length - doneCnt}</b> <small>(स्थिति बदलने के लिए स्टेटस बटन पर टैप करें)</small>`;
  const box = document.getElementById('witnessListBox');
  if (!list.length) { box.innerHTML = '<p class="sub-note">अभी कोई गवाह दर्ज नहीं है। ऊपर PW-1 / DW-1 जोड़ें।</p>'; return; }
  box.innerHTML = list.map(w => {
    const isDone = (w.status === 'Cross Done' || w.status === 'Hostile');
    return `<div class="witness-row ${isDone ? 'done' : ''}">
      <div style="min-width:0; flex:1;">
        <div style="font-weight:800; font-size:0.9rem;">${escapeHtml(w.code)} — ${escapeHtml(w.name)}</div>
        ${w.note ? `<div style="font-size:0.77rem; color:var(--muted); margin-top:2px;">${escapeHtml(w.note)}</div>` : ''}
      </div>
      <div style="display:flex; gap:5px; align-items:center; flex-shrink:0;">
        ${hasPerm('act_manage_witness')
          ? `<button type="button" class="btn ${isDone ? 'btn-primary' : 'btn-outline'} btn-sm" style="min-height:30px; padding:4px 9px; font-size:0.73rem;" onclick="cycleWitnessStatus('${escapeHtml(w.id)}')">${escapeHtml(w.status)}</button><button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:4px 7px;" onclick="deleteWitness('${escapeHtml(w.id)}')">${SVG.trash}</button>`
          : `<span class="pill-tag ${isDone ? 'saved' : ''}">${escapeHtml(w.status)}</span>`}
      </div>
    </div>`;
  }).join('');
}

// ==================== 8F. OFFLINE VOICE NOTES (30-45 SEC CHAMBER DICTATION IN INDEXEDDB) ====================
async function openVoiceNoteModal(caseId) {
  if (!requirePerm('view_files_notes')) return;
  const c = tasks.find(x => x.id === caseId); if (!c) return;
  hapticTap(10);
  activeVnCaseId = caseId;
  document.getElementById('vnCaseTitle').textContent = `${c.title}${c.court ? ' (' + c.court + ')' : ''}`;
  document.getElementById('vnLabelInput').value = '';
  document.getElementById('vnTimerDisplay').textContent = '00:00 / 00:45';
  const btn = document.getElementById('vnRecBtn');
  if (btn) { btn.textContent = '🎙 रिकॉर्डिंग शुरू करें'; btn.className = 'btn btn-primary'; }
  await renderVoiceNotesList();
  openModal('voiceNoteModal');
}

function closeVoiceNoteModal() {
  if (vnRecorder && vnRecorder.state === 'recording') {
    try { vnRecorder.stop(); } catch (e) {}
  }
  clearInterval(vnTimerInt);
  closeModal('voiceNoteModal');
}

async function toggleCaseVoiceNoteRec() {
  if (!requirePerm('act_manage_files')) return;
  const btn = document.getElementById('vnRecBtn'), timerEl = document.getElementById('vnTimerDisplay');
  if (vnRecorder && vnRecorder.state === 'recording') {
    vnRecorder.stop();
    clearInterval(vnTimerInt);
    btn.textContent = '🎙 रिकॉर्डिंग शुरू करें'; btn.className = 'btn btn-primary';
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('इस ब्राउज़र में माइक रिकॉर्डिंग उपलब्ध नहीं है।'); return;
  }
  try {
    vnStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    vnChunks = []; vnSeconds = 0;
    const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
    vnRecorder = new MediaRecorder(vnStream, { mimeType: mime });
    vnRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) vnChunks.push(e.data); };
    vnRecorder.onstop = async () => {
      clearInterval(vnTimerInt);
      try { vnStream.getTracks().forEach(tr => tr.stop()); } catch (e) {}
      if (!vnChunks.length || !activeVnCaseId) return;
      const blob = new Blob(vnChunks, { type: mime });
      const label = (document.getElementById('vnLabelInput')?.value || '').trim() || `Chamber Note (${niceDate(todayStr(0))})`;
      const vnId = `vn_${activeVnCaseId}_${Date.now()}`;
      await dbPut('voice_notes', { vnId, caseId: activeVnCaseId, label, duration: vnSeconds, date: new Date().toISOString(), mime, blob });
      const c = tasks.find(x => x.id === activeVnCaseId);
      if (c) { c.voiceNoteCount = Number(c.voiceNoteCount || 0) + 1; storeSet('sarthi_v3_tasks', tasks); renderDiary(); }
      document.getElementById('vnLabelInput').value = '';
      timerEl.textContent = '00:00 / 00:45';
      await renderVoiceNotesList();
      showToast('ऑफलाइन वॉइस नोट सेव हो गया!');
    };
    vnRecorder.start();
    btn.textContent = '⏹ रिकॉर्डिंग रोकें व सेव करें'; btn.className = 'btn btn-danger';
    timerEl.textContent = '00:00 / 00:45';
    vnTimerInt = setInterval(() => {
      vnSeconds++;
      timerEl.textContent = `00:${String(vnSeconds).padStart(2, '0')} / 00:45`;
      if (vnSeconds >= 45 && vnRecorder && vnRecorder.state === 'recording') {
        vnRecorder.stop();
        btn.textContent = '🎙 रिकॉर्डिंग शुरू करें'; btn.className = 'btn btn-primary';
      }
    }, 1000);
  } catch (e) {
    showToast('Chrome Site Settings में माइक की अनुमति दें।');
  }
}

async function renderVoiceNotesList() {
  const box = document.getElementById('vnListBox'); if (!box) return;
  const all = (await dbGetAll('voice_notes')).filter(v => Number(v.caseId) === Number(activeVnCaseId)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const c = tasks.find(x => x.id === activeVnCaseId);
  if (c && c.voiceNoteCount !== all.length) { c.voiceNoteCount = all.length; storeSet('sarthi_v3_tasks', tasks); renderDiary(); }
  if (!all.length) { box.innerHTML = '<p class="sub-note">अभी इस केस में कोई ऑफलाइन वॉइस नोट नहीं है।</p>'; return; }
  box.innerHTML = all.map(v => {
    const url = URL.createObjectURL(v.blob);
    return `<div class="vn-item">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div><b>${escapeHtml(v.label)}</b><br><small style="color:var(--muted);">${fmtStatsDateTime(v.date)} • ${v.duration || 0}s</small></div>
        ${hasPerm('act_manage_files') ? `<button class="btn btn-soft btn-sm" onclick="deleteCaseVoiceNote('${escapeHtml(v.vnId)}')">${SVG.trash}</button>` : ''}
      </div>
      <audio controls preload="none" src="${url}"></audio>
    </div>`;
  }).join('');
}

async function deleteCaseVoiceNote(vnId) {
  if (!requirePerm('act_manage_files')) return;
  if (!confirm('क्या आप इस वॉइस नोट को डिलीट करना चाहते हैं?')) return;
  await dbDelete('voice_notes', vnId);
  await renderVoiceNotesList();
  showToast('Voice note deleted.');
}

// ==================== 8G. 30-DAY RECYCLE BIN (TRASH) WITH 1-TAP RESTORE ====================
function purgeExpiredTrash() {
  const cutoff = Date.now() - 30 * 86400000;
  const before = trashBin.length;
  trashBin = (Array.isArray(trashBin) ? trashBin : []).filter(item => item && Number(item.deletedAt || 0) >= cutoff);
  if (trashBin.length !== before) storeSet('asr_v25_trash', trashBin);
  updateTrashBadge();
}

function updateTrashBadge() {
  const el = document.getElementById('trashCntBadge');
  if (el) el.textContent = trashBin.length ? `(${trashBin.length})` : '';
}

function softDeleteToTrash(kind, obj) {
  if (!obj) return;
  purgeExpiredTrash();
  trashBin.unshift({
    trashId: 'tr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    kind,
    label: kind === 'task' ? (obj.title || 'Case') : kind === 'fee' ? `Fee: ${obj.miscDetail || obj.client} (₹${obj.totalFee})` : `Exp: ${obj.head} (₹${obj.amount})`,
    deletedAt: Date.now(),
    data: obj
  });
  storeSet('asr_v25_trash', trashBin);
  updateTrashBadge();
}

function openTrashModal() {
  if (!requirePerm('act_delete_case')) return;
  hapticTap(10);
  purgeExpiredTrash();
  renderTrashModal();
  openModal('trashModal');
}

function renderTrashModal() {
  const box = document.getElementById('trashListBox'); if (!box) return;
  if (!trashBin.length) {
    box.innerHTML = '<p class="sub-note" style="text-align:center;">रिसाइकल बिन खाली है — कोई डिलीट आइटम नहीं।</p>';
    return;
  }
  box.innerHTML = trashBin.map(item => {
    const daysLeft = Math.max(1, 30 - Math.floor((Date.now() - Number(item.deletedAt || 0)) / 86400000));
    const kindTag = item.kind === 'task' ? 'मुकदमा / टास्क' : (item.kind === 'fee' ? 'फीस रिकॉर्ड' : 'खर्चा');
    return `<div class="trash-item-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div>
          <div style="font-weight:800; font-size:0.92rem;">${escapeHtml(item.label)}</div>
          <div style="font-size:0.76rem; color:var(--muted);">${kindTag} • ${fmtStatsDateTime(new Date(item.deletedAt).toISOString())} • <b style="color:var(--danger);">${daysLeft} दिन शेष</b></div>
        </div>
      </div>
      <div style="display:flex; gap:7px; margin-top:9px;">
        <button class="btn btn-primary btn-sm" onclick="restoreFromTrash('${escapeHtml(item.trashId)}')">↩ 1-Tap Restore</button>
        <button class="btn btn-soft btn-sm" onclick="permDeleteTrashItem('${escapeHtml(item.trashId)}')">स्थायी हटाएँ</button>
      </div>
    </div>`;
  }).join('');
}

function restoreFromTrash(trashId) {
  if (!requirePerm('act_delete_case')) return;
  const idx = trashBin.findIndex(x => x.trashId === trashId);
  if (idx === -1) return;
  const item = trashBin.splice(idx, 1)[0];
  hapticTap(14);
  if (item.kind === 'task' && item.data) {
    if (!tasks.some(x => x.id === item.data.id)) tasks.unshift(item.data);
    storeSet('sarthi_v3_tasks', tasks);
  } else if (item.kind === 'fee' && item.data) {
    if (!feeLedger.some(x => x.id === item.data.id)) feeLedger.unshift(item.data);
    storeSet('asr_v5_fees', feeLedger);
  } else if (item.kind === 'expense' && item.data) {
    if (!expenseLedger.some(x => x.id === item.data.id)) expenseLedger.unshift(item.data);
    storeSet('asr_v5_expenses', expenseLedger);
  }
  storeSet('asr_v25_trash', trashBin);
  updateTrashBadge(); renderTrashModal();
  renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); renderAccountsAll(); refreshClientDropdowns();
  syncRemindersToSW(); autoSyncToCloud();
  recordPrincipalAudit('case', `Trash से Restore किया: ${item.label}`, item.kind === 'task' ? item.data?.id : null, item.label);
  showToast('आइटम सुरक्षित रूप से वापस आ गया!');
}

function permDeleteTrashItem(trashId) {
  if (!confirm('इसे स्थायी रूप से हटा दें? फिर वापस नहीं आएगा।')) return;
  const _pt = trashBin.find(x => x.trashId === trashId);
  trashBin = trashBin.filter(x => x.trashId !== trashId);
  if (_pt) recordPrincipalAudit('case', `Trash से स्थायी डिलीट किया: ${_pt.label}`, null, _pt.label);
  storeSet('asr_v25_trash', trashBin);
  updateTrashBadge(); renderTrashModal(); autoSyncToCloud();
}

function emptyTrashBin() {
  if (!requirePerm('act_delete_case')) return;
  if (!trashBin.length || !confirm('पूरा रिसाइकल बिन स्थायी रूप से खाली कर दें?')) return;
  trashBin = []; storeSet('asr_v25_trash', trashBin);
  updateTrashBadge(); renderTrashModal(); autoSyncToCloud();
  showToast('Recycle Bin emptied.');
}

// ==================== 8H. MONTHLY CHAMBER PERFORMANCE ANALYTICS ====================
function openAnalyticsModal() {
  if (!requirePerm('view_analytics')) return;
  hapticTap(10);
  const picker = document.getElementById('analyticsMonthPicker');
  if (picker && !picker.value) picker.value = todayStr(0).slice(0, 7);
  renderAnalyticsModal();
  openModal('analyticsModal');
}

function renderAnalyticsModal() {
  const ym = (document.getElementById('analyticsMonthPicker')?.value || todayStr(0).slice(0, 7));
  const body = document.getElementById('analyticsBody'); if (!body) return;

  const courtCases = tasks.filter(t => t.type === 'court');
  const activeCount = courtCases.filter(t => t.status === 'pending').length;
  const decidedMonth = courtCases.filter(t => t.status === 'done' && (t.completedMonth === ym || (t.date || '').startsWith(ym))).length;
  const newCasesMonth = courtCases.filter(t => {
    const firstDt = (t.history && t.history[0] && t.history[0].date) ? t.history[0].date : (t.date || '');
    return firstDt.startsWith(ym) || (t.id && formatDateObj(new Date(Number(t.id))).startsWith(ym));
  }).length;
  const hearingsInMonth = courtCases.filter(t => (t.date || '').startsWith(ym)).length;

  let monthFeesRec = 0;
  for (const f of feeLedger) {
    if (Array.isArray(f.payments) && f.payments.length) {
      for (const p of f.payments) { if ((p.date || '').startsWith(ym)) monthFeesRec += Number(p.amt || 0); }
    } else if ((f.date || '').startsWith(ym)) {
      monthFeesRec += Number(f.receivedFee || 0);
    }
  }
  const totAcc = getAccountTotals();
  const ovStats = getClientStatsOverview();

  // Court-wise workload count across active cases + hearings in selected month
  const courtMap = {};
  for (const c of courtCases) {
    if (c.status !== 'pending' && !(c.date || '').startsWith(ym)) continue;
    const cn = (c.court || 'Other / Unspecified').trim();
    courtMap[cn] = (courtMap[cn] || 0) + 1;
  }
  const courtRows = Object.entries(courtMap).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const maxCourtCnt = courtRows.length ? courtRows[0][1] : 1;

  const barsHtml = courtRows.length
    ? courtRows.map(([name, cnt]) => {
        const pct = Math.max(10, Math.round((cnt / maxCourtCnt) * 100));
        return `<div class="analytics-bar-row">
          <div class="analytics-bar-head"><span>${escapeHtml(name)}</span><span style="color:var(--primary);">${cnt} मुकदमे</span></div>
          <div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:${pct}%;"></div></div>
        </div>`;
      }).join('')
    : '<p class="sub-note">इस अवधि में कोई कोर्ट डेटा नहीं।</p>';

  body.innerHTML = `
    <div class="stat-grid-2" style="margin-bottom:14px;">
      <div class="stat-mini-box"><span>इस माह नए मुकदमे</span><b style="font-size:1.25rem; color:var(--primary);">${newCasesMonth}</b></div>
      <div class="stat-mini-box"><span>निस्तारित (Decided)</span><b style="font-size:1.25rem; color:var(--ok);">${decidedMonth}</b></div>
      <div class="stat-mini-box"><span>कुल सक्रिय कोर्ट केस</span><b style="font-size:1.25rem;">${activeCount}</b></div>
      <div class="stat-mini-box"><span>इस माह नियत पेशियाँ</span><b style="font-size:1.25rem; color:var(--accent);">${hearingsInMonth}</b></div>
      <div class="stat-mini-box"><span>इस माह फीस प्राप्त</span><b style="font-size:1.15rem; color:var(--ok);">₹${monthFeesRec.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>कुल बकाया फीस</span><b style="font-size:1.15rem; color:var(--danger);">₹${totAcc.feeDue.toLocaleString('en-IN')}</b></div>
    </div>
    <div style="font-weight:800; font-size:0.9rem; margin:12px 0 8px;">न्यायालय-वार कार्यभार (Court-Wise Distribution):</div>
    ${barsHtml}
    <div class="alert-box alert-green" style="margin-top:12px; margin-bottom:0; font-size:0.83rem;">
      <b>क्लाइंट डिजिटल सहभागिता:</b> ${ovStats.installedCases} केसों में ऐप इंस्टॉल • कुल ${ovStats.totalViews} बार पोर्टल देखा गया।
    </div>`;
}


// ==================== 8C. HOME SCREEN DEDICATED LIVE STATISTICS TAB (100% TRUE FIGURES) ====================
function fmtStatsDateTimeExact(iso) {
  if (!iso) return '-';
  try {
    const d = new Date(iso);
    const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0'), s = String(d.getSeconds()).padStart(2, '0');
    const t12 = `${h % 12 || 12}:${m}:${s} ${h >= 12 ? 'PM' : 'AM'}`;
    return `${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()} (${HI_DAYS_APP[d.getDay()]}) • ${t12}`;
  } catch (e) { return String(iso); }
}

function isCasePortalShared(c) {
  if (!c) return false;
  if (c.clientGistId) return true;
  if (c.portfolioKey && clientPortfolios[c.portfolioKey] && clientPortfolios[c.portfolioKey].gistId) return true;
  const st = c.clientStats || {};
  return (Array.isArray(st.installs) && st.installs.length > 0) || (Array.isArray(st.views) && st.views.length > 0);
}

function switchHomeSubView(mode) {
  if (mode === 'stats' && !requirePerm('view_stats')) return;
  hapticTap(10);
  homeSubView = (mode === 'stats') ? 'stats' : 'dashboard';
  const dEl = document.getElementById('home-view-dashboard');
  const sEl = document.getElementById('home-view-stats');
  if (dEl) dEl.style.display = homeSubView === 'dashboard' ? 'block' : 'none';
  if (sEl) sEl.style.display = homeSubView === 'stats' ? 'block' : 'none';
  document.getElementById('homeModeDashBtn')?.classList.toggle('active', homeSubView === 'dashboard');
  document.getElementById('homeModeStatsBtn')?.classList.toggle('active', homeSubView === 'stats');
  if (homeSubView === 'stats') {
    renderHomeStatsTab();
    pollAllClientInboxes().then(() => renderHomeStatsTab());
  }
}

function setHomeStatsFilter(f, btn) {
  hapticTap(8);
  homeStatsFilter = f;
  document.querySelectorAll('#homeStatsFilterChips .chip').forEach(c => c.classList.remove('active-filter'));
  if (btn) btn.classList.add('active-filter');
  renderHomeStatsTab();
}

function d_caseId_safe(pkt) {
  return (pkt && pkt.payload && pkt.payload.caseId) ? Number(pkt.payload.caseId) : null;
}

function inferAuditCategory(actionType) {
  const s = String(actionType || '');
  if (/fee|expense|cashbook/.test(s)) return 'finance';
  if (/notice|appt|rsvp/.test(s)) return 'comm';
  if (/heartbeat|install|view|portal/.test(s)) return 'portal';
  if (/assoc|perm|revoke|backup|theme/.test(s)) return 'admin';
  return 'case';
}

function mergePermanentAuditLogs(incomingList) {
  if (!Array.isArray(incomingList) || !incomingList.length) return;
  const seen = new Set((permanentAuditLog || []).map(x => x.id));
  let added = false;
  for (const item of incomingList) {
    if (item && item.id && !seen.has(item.id)) {
      permanentAuditLog.push(item);
      seen.add(item.id);
      added = true;
    }
  }
  if (added) {
    permanentAuditLog.sort((a, b) => (b.at || '').localeCompare(a.at || ''));
    storeSet('asr_v28_perm_audit', permanentAuditLog);
    dbPut('reminders_sync', { key: 'perm_audit_log', value: permanentAuditLog }).catch(() => {});
  }
}

function recordPermanentAudit(actorRole, actorName, actorId, category, summary, caseId = null, caseTitle = '', customId = null, customAt = null, blocked = false) {
  if (!summary) return;
  permanentAuditLog = Array.isArray(permanentAuditLog) ? permanentAuditLog : [];
  const evId = customId || ('pa_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
  if (permanentAuditLog.some(x => x.id === evId)) return;
  const rec = {
    id: evId,
    actorRole: actorRole || 'principal',
    actorName: String(actorName || settings.vcAdvName || 'प्रमुख अधिवक्ता').trim(),
    actorId: String(actorId || actorRole || 'principal'),
    category: category || 'case',
    summary: String(summary).trim(),
    caseId: caseId ? Number(caseId) : null,
    caseTitle: String(caseTitle || '').trim(),
    at: customAt || new Date().toISOString(),
    blocked: Boolean(blocked)
  };
  permanentAuditLog.unshift(rec);
  // PERMANENT RETENTION: Never delete or truncate! Mirror in BOTH localStorage + IndexedDB!
  storeSet('asr_v28_perm_audit', permanentAuditLog);
  dbPut('reminders_sync', { key: 'perm_audit_log', value: permanentAuditLog }).catch(() => {});
  if (homeSubView === 'stats') renderHomeStatsTab();
}

function recordPrincipalAudit(category, summary, caseId = null, caseTitle = '') {
  if (isSharedAssociateMode()) return;
  const atIso = new Date().toISOString();
  const evId = 'pa_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  const resolvedCaseTitle = String(caseTitle || (caseId ? ((tasks.find(x => x.id === Number(caseId)) || {}).title || '') : '')).trim();
  recordPermanentAudit('principal', settings.vcAdvName || 'प्रमुख अधिवक्ता', 'principal', category, summary, caseId, resolvedCaseTitle, evId, atIso);
  // If running inside an Independent Chamber Advocate's app, ALSO stream full encrypted audit stats (with Case Name, Action, Date & Time) to Principal!
  if (isIndependentChamber()) {
    sendIndependentAuditToPrincipal(category, summary, caseId, resolvedCaseTitle, evId, atIso);
  }
}

// Hydrate permanentAuditLog from IndexedDB backup if localStorage was ever cleared!
async function hydratePermanentAuditFromIDB() {
  if (isSharedAssociateMode()) return;
  try {
    const rec = await dbGet('reminders_sync', 'perm_audit_log');
    if (rec && Array.isArray(rec.value) && rec.value.length) {
      mergePermanentAuditLogs(rec.value);
    }
  } catch (e) {}
}

function getAllUnifiedPermanentEvents() {
  const byId = new Map();
  const indepIdSet = new Set((associates || []).filter(a => a && a.mode === 'independent').map(a => a.id));

  // 1. All permanentAuditLog entries (Principal + Shared Associates + Independent Advocates + Clients)
  for (const ev of (permanentAuditLog || [])) {
    if (ev && ev.id) {
      let role = ev.actorRole || 'principal';
      if (role === 'associate' && indepIdSet.has(ev.actorId)) role = 'independent';
      byId.set(ev.id, { ...ev, actorRole: role });
    }
  }
  // 2. Backfill historical Client install/view logs seamlessly (deduplicated)
  for (const c of tasks.filter(t => t.type === 'court')) {
    const st = c.clientStats || { installs: [], views: [] };
    (st.installs || []).forEach(ev => {
      const id = ev.id || ('inst_' + c.id + '_' + ev.at);
      if (!byId.has(id)) {
        byId.set(id, {
          id, actorRole: 'client', actorName: ev.party || c.person || 'Client', actorId: 'case:' + c.id,
          category: 'portal', summary: `मोबाइल में क्लाइंट ऐप इंस्टॉल किया (${ev.device || 'PWA'})`,
          caseId: c.id, caseTitle: c.title, at: ev.at, blocked: false
        });
      }
    });
    (st.views || []).forEach(ev => {
      const id = ev.id || ('vw_' + c.id + '_' + ev.at);
      if (!byId.has(id)) {
        byId.set(id, {
          id, actorRole: 'client', actorName: ev.party || c.person || 'Client', actorId: 'case:' + c.id,
          category: 'portal', summary: `क्लाइंट पोर्टल टच / तारीख देखी (${ev.mode || 'Browser'})`,
          caseId: c.id, caseTitle: c.title, at: ev.at, blocked: false
        });
      }
    });
  }
  // 3. Backfill historical Shared Associate & Independent Advocate activity logs seamlessly (deduplicated)
  for (const a of (associates || [])) {
    const aRole = (a && a.mode === 'independent') ? 'independent' : 'associate';
    (a.activityLog || []).forEach(lg => {
      const id = (aRole === 'independent' ? 'iaud_' : 'aact_') + (lg.id || (a.id + '_' + lg.at));
      if (!byId.has(id) && !byId.has('ablk_' + lg.id) && !byId.has('aact_' + lg.id)) {
        byId.set(id, {
          id, actorRole: aRole, actorName: a.name, actorId: a.id,
          category: lg.blocked ? 'admin' : (lg.category || inferAuditCategory(lg.actionType)),
          summary: lg.summary || lg.actionType || 'Action',
          caseId: null, caseTitle: lg.caseTitle || '', at: lg.at, blocked: Boolean(lg.blocked)
        });
      }
    });
  }
  return [...byId.values()].sort((a, b) => (b.at || '').localeCompare(a.at || ''));
}

function setMobileStatsCol(col) {
  hapticTap(7);
  mobileStatsCol = ['principal', 'associate', 'independent', 'client'].includes(col) ? col : 'principal';
  const grid = document.getElementById('stats3ColGrid');
  if (grid) grid.setAttribute('data-mobile-col', mobileStatsCol);
  document.getElementById('stColBtnPrincipal')?.classList.toggle('active', mobileStatsCol === 'principal');
  document.getElementById('stColBtnAssociate')?.classList.toggle('active', mobileStatsCol === 'associate');
  document.getElementById('stColBtnIndependent')?.classList.toggle('active', mobileStatsCol === 'independent');
  document.getElementById('stColBtnClient')?.classList.toggle('active', mobileStatsCol === 'client');
}

function onStatsSharedAssocChange(val) {
  hapticTap(6);
  statsSharedAssocFilter = val || 'all';
  renderHomeStatsTab();
}

function onStatsIndepAssocChange(val) {
  hapticTap(6);
  statsIndepAssocFilter = val || 'all';
  renderHomeStatsTab();
}

function getFilteredPermanentStatsEvents() {
  const allEvents = getAllUnifiedPermanentEvents();
  const q = (document.getElementById('homeStatsSearchInput')?.value || '').trim().toLowerCase();
  const qToks = q ? q.split(/\s+/).filter(Boolean) : [];
  if (!qToks.length) return allEvents;
  return allEvents.filter(ev => {
    const hay = `${ev.actorName || ''} ${ev.actorRole || ''} ${ev.summary || ''} ${ev.caseTitle || ''} ${fmtStatsDateTimeExact(ev.at)}`.toLowerCase();
    return qToks.every(tk => hay.includes(tk));
  });
}

function exportPermanentStatsCSV() {
  if (!requirePrincipalOnly()) return;
  const evs = getFilteredPermanentStatsEvents();
  if (!evs.length) { showToast('डाउनलोड करने के लिए कोई रिकॉर्ड नहीं है।'); return; }
  const escCsv = (v) => '"' + String(v || '').replace(/"/g, '""') + '"';
  const rows = [['Date_Time', 'Section', 'Actor_Name', 'Case_Title', 'Action_Summary', 'Status'].join(',')];
  evs.forEach(e => {
    const roleLbl = e.actorRole === 'principal' ? 'प्रमुख अधिवक्ता'
      : (e.actorRole === 'independent' ? 'स्वतंत्र अधिवक्ता'
        : (e.actorRole === 'associate' ? 'सहयोगी अधिवक्ता (चैंबर)' : 'सभी क्लाइंट्स'));
    rows.push([escCsv(fmtStatsDateTimeExact(e.at)), escCsv(roleLbl), escCsv(e.actorName), escCsv(e.caseTitle), escCsv(e.summary), escCsv(e.blocked ? 'BLOCKED' : 'RECORDED')].join(','));
  });
  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ASR_4Sec_Statistics_${todayStr(0)}.csv`; a.click();
  showToast(`✔ ${evs.length} स्थायी स्टैटिस्टिक्स रिकॉर्ड CSV में डाउनलोड हो गए!`);
}

function getStatsActionVerbTag(summary) {
  const s = String(summary || '');
  if (/हटाया|डिलीट|Trash|बंद|समाप्त/i.test(s)) return `<span class="stats-act-tag del">🗑 हटाया</span>`;
  if (/एडिट|बदला|बदली|अपडेट|तारीख|डिस्पोज़|Restore/i.test(s)) return `<span class="stats-act-tag edit">✏️ एडिट / अपडेट</span>`;
  if (/जोड़ा|दर्ज|नई|नया|किश्त|बनाया/i.test(s)) return `<span class="stats-act-tag add">➕ जोड़ा</span>`;
  if (/पर्ची|सूचना|संदेश|RSVP|भेंट/i.test(s)) return `<span class="stats-act-tag">🎫 पर्ची / संदेश</span>`;
  if (/ऑनलाइन|खोला|इंस्टॉल|देखी/i.test(s)) return `<span class="stats-act-tag">👁 एक्टिव</span>`;
  return '';
}

function renderSingleStatsColumn(containerId, list, emptyMsg, roleType) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div style="text-align:center; padding:18px 8px; color:var(--muted); font-size:0.84rem;">${emptyMsg}</div>`;
    return;
  }
  el.innerHTML = list.slice(0, 400).map(ev => {
    const canJumpCase = Boolean(ev.caseId && roleType !== 'independent');
    const actorPrefix = roleType === 'independent' ? '🏛️ ' : (roleType === 'associate' ? '🤝 ' : (roleType === 'client' ? '📱 ' : '👨‍⚖️ '));
    const verbBadge = getStatsActionVerbTag(ev.summary);
    const caseChip = ev.caseTitle ? `<span class="stats-case-chip">📁 ${escapeHtml(ev.caseTitle)}</span>` : '';
    const whoLine = roleType === 'principal'
      ? (ev.caseTitle ? `<b style="color:var(--primary);">📁 ${escapeHtml(ev.caseTitle)}</b>` : `<b style="color:var(--primary);">${actorPrefix}${escapeHtml(ev.actorName)}</b>`)
      : `<b>${actorPrefix}${escapeHtml(ev.actorName)}</b>`;

    return `<div class="perm-feed-row" style="flex-direction:column; gap:4px; padding:10px 0;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%; flex-wrap:wrap; ${canJumpCase ? 'cursor:pointer;' : ''}" ${canJumpCase ? `onclick="focusSingleCaseInDiary(${ev.caseId})"` : ''}>
        <div style="font-size:0.84rem; line-height:1.35;">${whoLine}${ev.blocked ? ' <span class="actor-badge blocked">⛔ Blocked</span>' : ''}</div>
        ${verbBadge}
      </div>
      ${(roleType !== 'principal' && caseChip) ? `<div>${caseChip}</div>` : ''}
      <div style="font-size:0.84rem; font-weight:700; color:var(--text); line-height:1.42;">${escapeHtml(ev.summary)}</div>
      <div style="font-size:0.74rem; font-weight:800; color:var(--muted);">🕒 ${fmtStatsDateTimeExact(ev.at)}</div>
    </div>`;
  }).join('');
}

function populateStatsDropdown(selectId, allLabel, assocList, eventsList, currentVal) {
  const sel = document.getElementById(selectId);
  if (!sel) return 'all';
  const countById = {};
  for (const e of eventsList) {
    const k = e.actorId || e.actorName;
    countById[k] = (countById[k] || 0) + 1;
  }
  const seen = new Set();
  const opts = [`<option value="all">${escapeHtml(allLabel)} (${eventsList.length} कुल रिकॉर्ड)</option>`];
  for (const a of assocList) {
    seen.add(a.id);
    const cnt = countById[a.id] || 0;
    opts.push(`<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${cnt} रिकॉर्ड)</option>`);
  }
  // Include any historical actor IDs present in events even if associate was later deleted
  for (const e of eventsList) {
    if (e.actorId && !seen.has(e.actorId)) {
      seen.add(e.actorId);
      opts.push(`<option value="${escapeHtml(e.actorId)}">${escapeHtml(e.actorName)} (${countById[e.actorId] || 0} रिकॉर्ड)</option>`);
    }
  }
  sel.innerHTML = opts.join('');
  const validVals = new Set(['all', ...seen]);
  const finalVal = validVals.has(currentVal) ? currentVal : 'all';
  sel.value = finalVal;
  return finalVal;
}

function renderHomeStatsTab() {
  const matched = getFilteredPermanentStatsEvents();
  const principalList = matched.filter(e => e.actorRole === 'principal');
  const allSharedList = matched.filter(e => e.actorRole === 'associate');
  const allIndepList = matched.filter(e => e.actorRole === 'independent');
  const clientList = matched.filter(e => e.actorRole === 'client');

  const sharedAssocs = (associates || []).filter(a => a && a.mode !== 'independent');
  const indepAssocs = (associates || []).filter(a => a && a.mode === 'independent');

  statsSharedAssocFilter = populateStatsDropdown('statsSharedAssocFilter', 'सभी सहयोगी अधिवक्ता (एक साथ)', sharedAssocs, allSharedList, statsSharedAssocFilter);
  statsIndepAssocFilter = populateStatsDropdown('statsIndepAssocFilter', 'सभी स्वतंत्र अधिवक्ता (एक साथ)', indepAssocs, allIndepList, statsIndepAssocFilter);

  const sharedShown = statsSharedAssocFilter === 'all'
    ? allSharedList
    : allSharedList.filter(e => e.actorId === statsSharedAssocFilter);
  const indepShown = statsIndepAssocFilter === 'all'
    ? allIndepList
    : allIndepList.filter(e => e.actorId === statsIndepAssocFilter);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('stColCntPrincipal', `(${principalList.length})`);
  setTxt('stColCntAssociate', `(${allSharedList.length})`);
  setTxt('stColCntIndependent', `(${allIndepList.length})`);
  setTxt('stColCntClient', `(${clientList.length})`);

  setTxt('stHeadPrincipal', String(principalList.length));
  setTxt('stHeadAssociate', String(sharedShown.length));
  setTxt('stHeadIndependent', String(indepShown.length));
  setTxt('stHeadClient', String(clientList.length));

  renderSingleStatsColumn('statsColPrincipal', principalList, 'प्रमुख अधिवक्ता का अभी कोई कार्य रिकॉर्ड नहीं।', 'principal');
  renderSingleStatsColumn('statsColAssociate', sharedShown, 'सहयोगी अधिवक्ताओं (चैंबर सेक्शन) का अभी कोई कार्य रिकॉर्ड नहीं।', 'associate');
  renderSingleStatsColumn('statsColIndependent', indepShown, 'स्वतंत्र अधिवक्ताओं का अभी कोई कार्य रिकॉर्ड नहीं। जैसे ही वे कोई केस जोड़ेंगे, एडिट या हटाएँगे — पूरा विवरण यहाँ लाइव दिखेगा।', 'independent');
  renderSingleStatsColumn('statsColClient', clientList, 'सभी क्लाइंट्स की अभी कोई गतिविधि दर्ज नहीं।', 'client');

  const grid = document.getElementById('stats3ColGrid');
  if (grid) grid.setAttribute('data-mobile-col', mobileStatsCol);
}

// ==================== 8C. CLIENT PORTAL STATISTICS (INSTALL + VIEW DATE/DAY/TIME) ====================
let statsFilterCaseId = null;

function getClientStatsOverview() {
  const courtCases = tasks.filter(t => t.type === 'court');
  let installedCases = 0, totalInstalls = 0, totalViews = 0;
  for (const c of courtCases) {
    const st = c.clientStats || { installs: [], views: [] };
    const ic = Array.isArray(st.installs) ? st.installs.length : 0;
    const vc = Array.isArray(st.views) ? st.views.length : 0;
    if (ic > 0) installedCases++;
    totalInstalls += ic;
    totalViews += vc;
  }
  return { installedCases, totalInstalls, totalViews };
}

function openClientStatsModal(caseId = null) {
  if (!requirePerm('view_stats')) return;
  hapticTap(10);
  statsFilterCaseId = caseId ? Number(caseId) : null;
  const sInp = document.getElementById('statsSearchInput');
  if (sInp) {
    if (statsFilterCaseId) {
      const c = tasks.find(x => x.id === statsFilterCaseId);
      sInp.value = c ? c.title : '';
    } else {
      sInp.value = '';
    }
  }
  renderClientStatsModal();
  openModal('clientStatsModal');
  pollAllClientInboxes().then(() => renderClientStatsModal());
}

async function refreshClientStatsNow() {
  showToast('सभी लाइव स्टैटिस्टिक्स अपडेट की जा रही हैं...');
  await Promise.all([pollAllClientInboxes(), pollAllAssociateActions()]);
  renderDashboard();
  renderHomeStatsTab();
  renderClientStatsModal();
  showToast('लाइव स्टैटिस्टिक्स अपडेट हो गई!');
}

function renderClientStatsModal() {
  const kpiBox = document.getElementById('csStatsTopKpis');
  const listBox = document.getElementById('clientStatsListBox');
  if (!kpiBox || !listBox) return;

  const ov = getClientStatsOverview();
  kpiBox.innerHTML = `
    <div class="stat-mini-box"><span>ऐप इंस्टॉल (App Installed)</span><b style="color:var(--ok); font-size:1.1rem;">${ov.totalInstalls} बार (${ov.installedCases} केस)</b></div>
    <div class="stat-mini-box"><span>कुल पोर्टल विज़िट (Date Viewed)</span><b style="color:var(--primary); font-size:1.1rem;">${ov.totalViews} बार</b></div>`;

  const q = (document.getElementById('statsSearchInput')?.value || '').trim().toLowerCase();
  let courtCases = tasks.filter(t => t.type === 'court');
  if (q) {
    courtCases = courtCases.filter(c => `${c.title} ${c.person || ''} ${c.coParties || ''} ${c.court || ''}`.toLowerCase().includes(q));
  }

  // Sort: cases with most recent install/view activity FIRST!
  courtCases.sort((a, b) => {
    const aLast = (a.clientStats?.views?.[0]?.at || a.clientStats?.installs?.[0]?.at || '');
    const bLast = (b.clientStats?.views?.[0]?.at || b.clientStats?.installs?.[0]?.at || '');
    return bLast.localeCompare(aLast);
  });

  if (!courtCases.length) {
    listBox.innerHTML = '<p class="sub-note">कोई मुकदमा नहीं मिला।</p>';
    return;
  }

  listBox.innerHTML = courtCases.map(c => {
    const st = c.clientStats || { installs: [], views: [] };
    const installs = Array.isArray(st.installs) ? st.installs : [];
    const views = Array.isArray(st.views) ? st.views : [];
    const firstInstall = installs.length ? installs[installs.length - 1] : null;
    const lastView = views.length ? views[0] : null;

    const installBadge = installs.length
      ? `<span class="pill-tag saved">✔ ऐप इंस्टॉल (${installs.length})</span>`
      : `<span class="pill-tag">अभी इंस्टॉल नहीं</span>`;

    const installsHtml = installs.length
      ? installs.slice(0, 8).map(ev => `<div class="stat-log-row"><span><b>${escapeHtml(ev.party || 'Client')}</b> (${escapeHtml(ev.device || 'PWA')})</span><span style="color:var(--ok); font-weight:700;">${fmtStatsDateTime(ev.at)}</span></div>`).join('')
      : '<div style="font-size:0.79rem; color:var(--muted);">क्लाइंट ने अभी फोन पर ऐप इंस्टॉल नहीं किया है।</div>';

    const viewsHtml = views.length
      ? views.slice(0, 15).map(ev => `<div class="stat-log-row"><span><b>${escapeHtml(ev.party || 'Client')}</b> • ${escapeHtml(ev.mode || 'Browser')}</span><span style="color:var(--primary); font-weight:700;">${fmtStatsDateTime(ev.at)}</span></div>`).join('')
      : '<div style="font-size:0.79rem; color:var(--muted);">अभी तक पोर्टल खुलने का कोई रिकॉर्ड नहीं।</div>';

    return `<div class="stat-client-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div>
          <div style="font-weight:800; font-size:0.96rem; color:var(--text-strong);">${escapeHtml(c.title)}</div>
          <div style="font-size:0.77rem; color:var(--muted);">${escapeHtml(c.person || 'Client')}${c.court ? ' • ' + escapeHtml(c.court) : ''}</div>
        </div>
        ${installBadge}
      </div>

      <div class="stat-grid-2">
        <div class="stat-mini-box">
          <span>ऐप इंस्टॉल (तारीख / दिन / समय)</span>
          <b style="color:${firstInstall ? 'var(--ok)' : 'var(--muted)'};">${firstInstall ? fmtStatsDateTime(firstInstall.at) : 'अभी नहीं'}</b>
        </div>
        <div class="stat-mini-box">
          <span>आखिरी बार तारीख देखी (${views.length} बार)</span>
          <b style="color:${lastView ? 'var(--primary)' : 'var(--muted)'};">${lastView ? fmtStatsDateTime(lastView.at) : 'अभी नहीं देखा'}</b>
        </div>
      </div>

      <details style="margin-top:6px;">
        <summary style="font-size:0.79rem; font-weight:800; color:var(--primary); cursor:pointer;">पूरा समय-वार लॉग देखें (${installs.length} इंस्टॉल • ${views.length} विज़िट) ▾</summary>
        <div style="margin-top:8px; padding-top:8px; border-top:1px dashed var(--border);">
          <div style="font-size:0.73rem; font-weight:800; color:var(--ok); margin-bottom:4px;">ऐप इंस्टॉल रिकॉर्ड:</div>
          ${installsHtml}
          <div style="font-size:0.73rem; font-weight:800; color:var(--primary); margin:10px 0 4px;">तारीख / पोर्टल देखने का रिकॉर्ड:</div>
          ${viewsHtml}
        </div>
      </details>
    </div>`;
  }).join('');
}


// ==================== 10. DATE & 7 WORKING DAYS ====================
const HI_DAYS_APP = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
const HI_MONTHS_APP = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
function niceHindiFullDate(iso) {
  if (!iso) return '';
  const d = parseLocalDate(iso);
  return `${HI_DAYS_APP[d.getDay()]}, ${d.getDate()} ${HI_MONTHS_APP[d.getMonth()]} ${d.getFullYear()}`;
}
function fmtStatsDateTime(iso) {
  if (!iso) return '-';
  try {
    const d = new Date(iso);
    const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
    const t12 = `${h % 12 || 12}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
    return `${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()} (${HI_DAYS_APP[d.getDay()]}) • ${t12}`;
  } catch (e) { return String(iso); }
}
const EN_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatDateObj(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function todayStr(offsetDays = 0) { return formatDateObj(new Date(Date.now() + offsetDays * 86400000)); }
function parseLocalDate(str) { if (!str || !str.includes('-')) return new Date(); const [y, m, d] = str.split('-').map(Number); return new Date(y, m - 1, d); }
function formatTime12(hhmm) { if (!hhmm || !hhmm.includes(':')) return '5:00 PM'; const [h, m] = hhmm.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; }
function niceDate(iso) { if (!iso) return ''; const d = parseLocalDate(iso); return `${EN_DAYS[d.getDay()]}, ${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()}`; }
function daysBetween(a, b) { return Math.round((parseLocalDate(b) - parseLocalDate(a)) / 86400000); }

function getNext7WorkingDays(fromDateStr = todayStr(0), includeStart = false) {
  const res = []; let cur = parseLocalDate(fromDateStr);
  if (!includeStart) cur.setDate(cur.getDate() + 1);
  let guard = 0;
  while (res.length < 7 && guard < 60) {
    guard++;
    if (isCourtWorkingDay(cur)) res.push({ iso: formatDateObj(cur), label: `${EN_DAYS[cur.getDay()]} ${cur.getDate()} ${EN_MONTHS[cur.getMonth()]}` });
    cur.setDate(cur.getDate() + 1);
  }
  return res;
}
function isTaskDueOnDate(t, dateObj) {
  const iso = formatDateObj(dateObj);
  if (t.repeat === 'daily') return true;
  if (t.repeat === 'workdays') return isCourtWorkingDay(dateObj);
  if (t.repeat === 'weekly') return parseLocalDate(t.date).getDay() === dateObj.getDay();
  if (t.repeat === 'monthly') return parseLocalDate(t.date).getDate() === dateObj.getDate();
  return t.date === iso;
}
function render7WorkingDayChips(containerId, targetInputId, warnBoxId) {
  const el = document.getElementById(containerId); if (!el) return;
  const days = getNext7WorkingDays(todayStr(0), false);
  el.innerHTML = days.map(d => `<button type="button" class="chip date-chip" onclick="selectDateChip('${targetInputId}','${d.iso}',this,'${warnBoxId}')">${d.label}</button>`).join('') +
    `<button type="button" class="chip" onclick="selectDateChip('${targetInputId}','${todayStr(15)}',this,'${warnBoxId}')">+15 Days</button>` +
    `<button type="button" class="chip" onclick="selectDateChip('${targetInputId}','${todayStr(30)}',this,'${warnBoxId}')">+30 Days</button>`;
}
function selectDateChip(inputId, iso, btn, warnBoxId) {
  hapticTap(8);
  document.getElementById(inputId).value = iso;
  btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
  btn.classList.add('selected');
  if (warnBoxId) checkDateHolidayBanner(inputId, warnBoxId);
}

function toGCalDT(d) { return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}00`; }
function openGoogleCalendarDirect(title, isoDate, hhmm, repeatCode, details) {
  const d = parseLocalDate(isoDate || todayStr(0));
  const [hh, mm] = (hhmm || '10:00').split(':').map(Number); d.setHours(hh || 0, mm || 0, 0, 0);
  const endD = new Date(d.getTime() + 15 * 60000);
  const mapRule = { daily: 'RRULE:FREQ=DAILY', weekly: 'RRULE:FREQ=WEEKLY', monthly: 'RRULE:FREQ=MONTHLY', workdays: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA' };
  let url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${toGCalDT(d)}/${toGCalDT(endD)}&ctz=Asia/Kolkata&details=${encodeURIComponent(details || '')}`;
  if (mapRule[repeatCode]) url += `&recur=${encodeURIComponent(mapRule[repeatCode])}`;
  window.open(url, '_blank');
}
function openDailyCourtInGoogleCal() { openGoogleCalendarDirect('ASR Smart Junior: Review Next 7 Working Days Schedule', todayStr(0), settings.courtBriefTime || '17:00', 'daily', 'Creation Of Rajvardhan And Associates'); }
function open2PMAlarmInGoogleCal() { openGoogleCalendarDirect('ASR Smart Junior: 2:00 PM — आज की कोर्ट तारीखें अपडेट करें', todayStr(0), '14:00', 'daily', 'आज के मुकदमों की अगली तारीख ASR Smart Junior में दर्ज करें।'); }
function addTaskToGoogleCal(id) { const t = tasks.find(x => x.id === id); if (!t) return; openGoogleCalendarDirect(t.title, t.date, t.time || '10:00', t.repeat, `${t.court ? 'Court: ' + t.court + ' | ' : ''}${t.person ? 'Client: ' + t.person : ''}`); }

// ==================== 11. NAVIGATION, OMNI BAR & SMART SHEET ====================
function openModal(id) { document.getElementById(id).classList.add('open'); pushBackGuard(); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function openFileScanModal() {
  if (!requirePerm('act_use_ai')) return; openModal('fileScanModal'); }

function openTab(name, btn) {
  if (isSharedAssociateMode()) {
    if (name === 'cases' && !requirePerm('view_cases')) return;
    if (name === 'accounts' && !(hasPerm('view_fees') || hasPerm('view_expenses') || hasPerm('view_cashbook'))) { requirePerm('view_fees'); return; }
    if (name === 'library' && !requirePerm('view_library')) return;
  }
  hapticTap(8);
  activeTab = name;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('globalSearchResults').style.display = 'none';
  if (name === 'home') { renderDashboard(); renderClientActionBanner(); renderClientInboxBanner(); renderDemandAndQueues(); render7DayCourtPreview(); pollAllClientInboxes(); }
  if (name === 'cases') renderDiary();
  if (name === 'accounts') { refreshClientDropdowns(); renderAccountsAll(); }
  if (name === 'library') { renderBareActs(); renderSectionTable(); render2027Calendar(); }
  if (name === 'settings') { applyTheme(); renderLockState(); updateCloudBadge(); renderBackupStatus(); updateAssocCountBadge(); renderAssociateSelfCard(); }
  if (name === 'accounts' && isSharedAssociateMode()) ensureValidAccountSubTab();
  applyAssociateRBAC();
}

function jumpToAccounts(sub) {
  openTab('accounts', document.querySelectorAll('nav button')[2]);
  const map = { fees: 'segFeesBtn', expenses: 'segExpBtn', income: 'segIncBtn', statement: 'segStmtBtn' };
  switchAccountSub(sub, document.getElementById(map[sub] || 'segFeesBtn'));
}

let _lastChatSendMs = 0;
let _lastSentPayload = '';
let _liveChatDraft = '';

async function forceRefreshAppCache() {
  hapticTap(14);
  showToast('पुराना कैश साफ़ किया जा रहा है — आपका सारा चैंबर डेटा 100% सुरक्षित है...');
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== 'asr-client-session-v1' && k !== 'asr-assoc-session-v1').map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
  } catch (e) {}
  setTimeout(() => { location.replace(location.pathname + '?v=40&r=' + Date.now()); }, 250);
}

// SELF-HEALING CHAT SHEET UPGRADER (v40 — ANDROID IME-SAFE, ZERO VANISHING MESSAGES!)
function ensureV35ChatSheetDOM() {
  const bg = document.getElementById('chatSheetBg');
  if (!bg || bg.dataset.v40Upgraded === '1') return;
  bg.dataset.v40Upgraded = '1';
  bg.innerHTML = `
  <div class="chat-sheet">
    <div class="chat-sheet-head">
      <div>
        <div style="font-weight:800; font-size:1.06rem;">ASR Smart Junior <span class="v35-ver-pill">v40</span></div>
        <div style="font-size:0.74rem; color:var(--primary); font-weight:700;">Creation Of Rajvardhan And Associates</div>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn btn-soft btn-sm" onclick="clearChatHistory()">Clear</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="closeChatSheet()">✕ Close</button>
      </div>
    </div>
    <div class="ai-brain-strip">
      <span id="aiBrainBadge">⚡ Local Senior Engine v40: ON</span>
      <div style="display:flex; gap:5px;">
        <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.71rem;" onclick="runAiQuickSelfTest()">🧪 Test AI</button>
        <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.71rem;" onclick="closeChatSheet(); openTab('settings', document.querySelectorAll('nav button')[4])">⚙ AI Key</button>
      </div>
    </div>
    <div class="chat-messages" id="chatBox"></div>
    <div class="chat-footer">
      <div class="chips" style="margin-top:0; margin-bottom:7px;">
        <button type="button" class="chip" onclick="quickChat('पिछली तारीख के सभी मुकदमे दिखाओ')">पिछली तारीखें</button>
        <button type="button" class="chip" onclick="quickChat('पिछली तारीख में कितने पैसे आए?')">पिछले पैसे</button>
        <button type="button" class="chip" onclick="quickChat('आगामी 7 दिन की कोर्ट सूची दिखाओ')">आगामी 7 दिन</button>
        <button type="button" class="chip" onclick="quickChat('115(2), 352, 351(2), 109 BNS')">BNS→IPC</button>
        <button type="button" class="chip" onclick="quickChat('173(4), 187, 482 BNSS')">BNSS→CrPC</button>
      </div>
      <div class="chat-form-row">
        <button type="button" class="omni-btn omni-mic" style="border:1px solid var(--border); background:var(--surface-soft);" id="sheetMicBtn" onclick="toggleVoiceRecorder('sheet')" title="Voice Command">${SVG.mic}</button>
        <textarea id="sheetChatInput" rows="1" enterkeyhint="send" autocomplete="off" placeholder="सीधे पूछें या आदेश दें (हिंदी / English)..."></textarea>
        <button type="button" id="sheetSendBtn" class="btn btn-primary btn-sm chat-send-btn">Send ➤</button>
      </div>
      <div class="status-line" id="chatStatus" style="margin-top:5px;">v40 तैयार है (Offline Senior Engine + Cloud AI).</div>
    </div>
  </div>`;

  const inp = document.getElementById('sheetChatInput');
  const sendBtn = document.getElementById('sheetSendBtn');
  if (inp) {
    const syncDraft = () => {
      _liveChatDraft = inp.value || '';
      inp.style.height = 'auto';
      inp.style.height = Math.min(110, Math.max(44, inp.scrollHeight)) + 'px';
    };
    inp.addEventListener('input', syncDraft);
    inp.addEventListener('change', syncDraft);
    inp.addEventListener('compositionupdate', (e) => {
      if (e.data) _liveChatDraft = inp.value || e.data;
    });
    inp.addEventListener('compositionend', syncDraft);
    inp.addEventListener('beforeinput', (e) => {
      if (e.inputType === 'insertLineBreak') {
        e.preventDefault();
        setTimeout(() => sendFromSheet(), 10);
      }
    });
    inp.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.keyCode === 13) && !e.shiftKey) {
        e.preventDefault();
        setTimeout(() => sendFromSheet(), 10);
      }
    });
  }
  if (sendBtn) {
    // CRITICAL ANDROID CHROME FIX:
    // Prevent button tap from blurring textarea (which closes keyboard and shifts footer out from under finger!).
    // Fire immediately on pointerdown AND keep click as deduped fallback!
    sendBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sendFromSheet();
    });
    sendBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sendFromSheet();
    });
  }
}

function updateAiBrainBadge() {
  const el = document.getElementById('aiBrainBadge');
  if (!el) return;
  const engines = [];
  if (cleanKey(settings.apiKey)) engines.push('Gemini');
  if (cleanKey(settings.groqKey)) engines.push('Groq');
  if (cleanKey(settings.orKey)) engines.push('DeepSeek');
  el.textContent = engines.length
    ? `⚡ v40 Local + ☁ ${engines.join(' + ')} (Active)`
    : `⚡ v40 Local Senior AI: ON (Cloud हेतु ⚙ AI Key)`;
}

function syncChatSheetViewportHeight() {
  const sheet = document.querySelector('#chatSheetBg .chat-sheet');
  if (!sheet || !document.getElementById('chatSheetBg')?.classList.contains('open')) return;
  if (window.visualViewport && window.visualViewport.height > 200) {
    const h = Math.floor(window.visualViewport.height * 0.96);
    sheet.style.height = h + 'px';
    sheet.style.maxHeight = h + 'px';
  }
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncChatSheetViewportHeight);
}

function openChatSheet() {
  if (!requirePerm('act_use_ai')) return;
  hapticTap(10);
  ensureV35ChatSheetDOM();
  if (!Array.isArray(chatHistory)) chatHistory = [];
  const gsr = document.getElementById('globalSearchResults');
  if (gsr) gsr.style.display = 'none';
  const bg = document.getElementById('chatSheetBg');
  if (bg) bg.classList.add('open');
  updateAiBrainBadge();
  renderChatHistory();
  syncChatSheetViewportHeight();
  const inp = document.getElementById('sheetChatInput');
  if (inp) {
    setTimeout(() => { try { inp.focus(); syncChatSheetViewportHeight(); } catch (e) {} }, 80);
  }
  pushBackGuard();
}

function closeChatSheet() {
  const inp = document.getElementById('sheetChatInput');
  if (inp) try { inp.blur(); } catch (e) {}
  document.getElementById('chatSheetBg')?.classList.remove('open');
}

function quickChat(text) {
  ensureV35ChatSheetDOM();
  const inp = document.getElementById('sheetChatInput');
  if (inp) inp.value = text;
  _liveChatDraft = text;
  _lastChatSendMs = 0;
  _lastSentPayload = '';
  sendFromSheet();
}

function sendFromSheet() {
  ensureV35ChatSheetDOM();
  const inp = document.getElementById('sheetChatInput');
  const txt = ((inp ? inp.value : '') || _liveChatDraft || '').replace(/[\r\n]+$/, '').trim();
  if (!txt) {
    showToast('पहले अपना सवाल लिखें या नीचे का बटन दबाएँ।');
    if (inp) try { inp.focus(); } catch (e) {}
    return;
  }
  const nowMs = Date.now();
  if (txt === _lastSentPayload && (nowMs - _lastChatSendMs) < 700) return;
  _lastChatSendMs = nowMs;
  _lastSentPayload = txt;
  _liveChatDraft = '';

  if (inp) {
    inp.value = '';
    inp.style.height = '44px';
  }
  sendChat(null, txt).catch((err) => {
    try {
      if (!Array.isArray(chatHistory)) chatHistory = [];
      chatHistory.push({ role: 'bot', html: '<b>⚠ त्रुटि:</b> ' + escapeHtml(err && err.message ? err.message : String(err)), plain: String(err) });
      storeSet('sarthi_v3_chat', chatHistory);
      renderChatHistory();
    } catch (e2) {}
  });
}

async function runAiQuickSelfTest() {
  ensureV35ChatSheetDOM();
  if (!Array.isArray(chatHistory)) chatHistory = [];
  const hasG = Boolean(cleanKey(settings.apiKey));
  const hasQ = Boolean(cleanKey(settings.groqKey));
  const hasO = Boolean(cleanKey(settings.orKey));
  const st = document.getElementById('chatStatus');
  if (st) st.textContent = '🧪 AI सिस्टम की लाइव जाँच हो रही है...';

  chatHistory.push({ role: 'user', html: '🧪 Test AI System', plain: 'Test AI System' });
  const report = [
    `<b>🧪 ASR Smart Junior v40 लाइव जाँच रिपोर्ट:</b>`,
    `• Local Chamber Engine: <b style="color:var(--ok);">✔ सक्रिय (${tasks.length} केस, ${feeLedger.length} फीस खाते, ${expenseLedger.length} एक्सपेंस, ${cashbook.length} कैशबुक)</b>`,
    `• BNS→IPC & BNSS→CrPC One-Way Engine: <b style="color:var(--ok);">✔ सक्रिय (${SECTION_CONVERTER.length} धाराएँ)</b>`,
    `• Google Gemini Key: ${hasG ? `<b style="color:var(--ok);">✔ सेव है (${escapeHtml(getActiveGoogleModel())})</b>` : `<b style="color:var(--danger);">✖ खाली (Settings → AI Key में डालें)</b>`}`,
    `• Groq Key: ${hasQ ? `<b style="color:var(--ok);">✔ सेव है (${escapeHtml(settings.groqModel || 'auto')})</b>` : `<b style="color:var(--muted);">— खाली</b>`}`,
    `• OpenRouter Key: ${hasO ? `<b style="color:var(--ok);">✔ सेव है</b>` : `<b style="color:var(--muted);">— खाली</b>`}`
  ];

  if (hasG || hasQ || hasO) {
    try {
      const ping = await callCloudFast('Reply in 1 short Hindi line confirming you are online.', 'क्या आप लाइव जुड़े हैं?', [], null);
      report.push(`• ☁ Cloud Live Ping: <b style="color:var(--ok);">✔ सफल!</b> (${escapeHtml(ping.slice(0, 90))})`);
    } catch (e) {
      report.push(`• ☁ Cloud Live Ping: <b style="color:var(--danger);">✖ असफल:</b> ${escapeHtml(e.message)}`);
    }
  }
  chatHistory.push({ role: 'bot', html: report.join('<br>'), plain: 'AI Self-Test Report' });
  storeSet('sarthi_v3_chat', chatHistory);
  renderChatHistory();
  if (st) st.textContent = 'जाँच पूर्ण (v40).';
}

// ==================== 11B. ULTRA-SMOOTH INSTANT JUMP-TO-TOP SEARCH ENGINE (ZERO BUTTON NEEDED!) ====================
function cleanSearchTokenStr(s) {
  return String(s || '').toLowerCase().replace(/[.,\/\-_:;()]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function highlightMatchHtml(text, rawQuery) {
  const safe = escapeHtml(text || '');
  const qClean = cleanSearchTokenStr(rawQuery);
  if (!qClean || !safe) return safe;
  const toks = [...new Set(qClean.split(' ').filter(t => t.length >= 1))].sort((a, b) => b.length - a.length);
  if (!toks.length) return safe;
  try {
    const pat = new RegExp('(' + toks.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return safe.replace(pat, '<mark class="srch-hl">$1</mark>');
  } catch (e) { return safe; }
}

function scoreTaskSearch(t, rawQuery) {
  const qClean = cleanSearchTokenStr(rawQuery);
  if (!qClean) return 0;
  const tokens = qClean.split(' ').filter(Boolean);
  if (!tokens.length) return 0;

  const title = cleanSearchTokenStr(t.title);
  const person = cleanSearchTokenStr(t.person);
  const coParties = cleanSearchTokenStr(t.coParties);
  const coPhones = Array.isArray(t.coPartyContacts) ? cleanSearchTokenStr(t.coPartyContacts.map(x => `${x.name || ''} ${x.phone || ''}`).join(' ')) : '';
  const caseNo = cleanSearchTokenStr(t.caseNo);
  const court = cleanSearchTokenStr(t.court);
  const section = cleanSearchTokenStr(t.section);
  const ps = cleanSearchTokenStr(t.policeStation);
  const crimeNo = cleanSearchTokenStr(t.crimeNo);
  const phone = cleanSearchTokenStr(t.phone);
  const stage = cleanSearchTokenStr(t.stage);
  const combined = `${title} ${person} ${coParties} ${coPhones} ${caseNo} ${court} ${section} ${ps} ${crimeNo} ${phone} ${stage}`;

  if (!tokens.every(tok => combined.includes(tok))) return 0;

  let score = 15;
  // Exact & Prefix Jump-to-Top Boost (first letter punch immediately jumps matching cases to #1!)
  if (caseNo === qClean || title === qClean) score += 200;
  else if (title.startsWith(qClean) || caseNo.startsWith(qClean)) score += 130;
  else if (person.startsWith(qClean) || section.startsWith(qClean)) score += 105;
  else if (title.split(' ').some(w => w.startsWith(qClean))) score += 85;
  else if (title.includes(qClean)) score += 65;

  if (caseNo.includes(qClean)) score += 55;
  if (section.includes(qClean)) score += 45;
  if (person.includes(qClean) || coParties.includes(qClean)) score += 38;
  if (crimeNo.includes(qClean) || ps.includes(qClean) || court.includes(qClean)) score += 28;
  if (t.status === 'pending') score += 8;
  return score;
}

function clearGlobalSearch() {
  const inp = document.getElementById('globalSearchInput');
  if (inp) inp.value = '';
  const clr = document.getElementById('globalSearchClear');
  if (clr) clr.classList.remove('show');
  const pill = document.getElementById('globalSearchCountPill');
  if (pill) pill.classList.remove('show');
  const box = document.getElementById('globalSearchResults');
  if (box) box.style.display = 'none';
}

function focusSingleCaseInDiary(caseId) {
  if (!requirePerm('view_cases')) return;
  hapticTap(10);
  clearGlobalSearch();
  focusedCaseId = Number(caseId);
  expandedCaseIds.add(Number(caseId));
  diarySearchQuery = '';
  const dInp = document.getElementById('diarySearchInput'); if (dInp) dInp.value = '';
  const dClr = document.getElementById('diarySearchClear'); if (dClr) dClr.classList.remove('show');
  const dPill = document.getElementById('diarySearchCountPill'); if (dPill) dPill.classList.remove('show');
  const t = tasks.find(x => x.id === focusedCaseId);
  diaryFilter = (t && t.status === 'done') ? 'done' : 'all';
  document.querySelectorAll('#diaryFilterChips .chip').forEach((c, idx) => c.classList.toggle('active-filter', (diaryFilter === 'done' && idx === 4) || (diaryFilter === 'all' && idx === 0)));
  openTab('cases', document.querySelectorAll('nav button')[1]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearDiaryFocus() {
  focusedCaseId = null;
  diarySearchQuery = '';
  const dInp = document.getElementById('diarySearchInput'); if (dInp) dInp.value = '';
  const dClr = document.getElementById('diarySearchClear'); if (dClr) dClr.classList.remove('show');
  const dPill = document.getElementById('diarySearchCountPill'); if (dPill) dPill.classList.remove('show');
  renderDiary();
}

function onDiarySearchInput() {
  const inp = document.getElementById('diarySearchInput');
  diarySearchQuery = (inp ? inp.value : '').trim();
  focusedCaseId = null;
  const clr = document.getElementById('diarySearchClear');
  if (clr) clr.classList.toggle('show', Boolean(diarySearchQuery));
  renderDiary();
  try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
}

function clearDiarySearch() {
  clearDiaryFocus();
}

function executeGlobalSearchJump() {
  const raw = (document.getElementById('globalSearchInput')?.value || '').trim();
  if (!raw) { clearGlobalSearch(); return; }
  const scoredTasks = tasks.map(t => ({ t, s: scoreTaskSearch(t, raw) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  if (scoredTasks.length >= 1) {
    focusSingleCaseInDiary(scoredTasks[0].t.id);
    return;
  }
  runPureGlobalSearch();
}

function runPureGlobalSearch() {
  const raw = (document.getElementById('globalSearchInput')?.value || '').trim();
  const clr = document.getElementById('globalSearchClear');
  const pill = document.getElementById('globalSearchCountPill');
  if (clr) clr.classList.toggle('show', Boolean(raw));
  const box = document.getElementById('globalSearchResults');
  if (!raw) {
    if (pill) pill.classList.remove('show');
    box.style.display = 'none';
    return;
  }

  const qClean = cleanSearchTokenStr(raw);
  const toks = qClean.split(' ').filter(Boolean);

  const mTasks = hasPerm('view_cases') ? tasks.map(t => ({ t, s: scoreTaskSearch(t, raw) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.t) : [];
  const mFees = hasPerm('view_fees') ? feeLedger.filter(f => { const h = cleanSearchTokenStr(`${f.client} ${f.note} ${f.miscDetail || ''} ${f.phone || ''}`); return toks.every(tk => h.includes(tk)); }) : [];
  const mActs = hasPerm('view_library') ? [...MAJOR_BARE_ACTS, ...customActs].filter(a => { const h = cleanSearchTokenStr(`${a.en} ${a.hi}`); return toks.every(tk => h.includes(tk)); }) : [];

  const total = mTasks.length + mFees.length + mActs.length;
  if (pill) {
    pill.textContent = `${total} मिले`;
    pill.classList.add('show');
  }

  let html = `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
    <b style="font-size:0.86rem; color:var(--primary);">⚡ तुरंत सर्च परिणाम (${total}) — सीधे टैप करें</b>
    <button type="button" class="btn btn-soft btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.74rem;" onclick="clearGlobalSearch()">बंद करें</button>
  </div>`;

  if (!total) {
    html += `<p class="sub-note" style="margin:0;">"<b>${escapeHtml(raw)}</b>" से मिलता कोई मुकदमा या रिकॉर्ड नहीं मिला।</p>`;
  } else {
    if (mTasks.length) {
      html += `<div class="intl-case-list" style="margin-bottom:6px;">` + mTasks.slice(0, 10).map(t => {
        const dObj = parseLocalDate(t.date || todayStr(0));
        return `<div class="intl-row-wrap ${isDateUpdatePending(t) ? 'demand-red' : 'today'}" onclick="focusSingleCaseInDiary(${t.id})" style="cursor:pointer;">
          <div class="intl-row-head" style="padding:9px 11px;">
            <div class="intl-date-pill" style="min-width:44px; height:42px;"><span class="dp-day" style="font-size:0.96rem;">${dObj.getDate()}</span><span class="dp-mon">${EN_MONTHS[dObj.getMonth()]}</span></div>
            <div class="intl-row-main">
              <div class="intl-row-meta-top">
                ${t.caseNo ? `<span class="intl-caseno-tag">${highlightMatchHtml(t.caseNo, raw)}</span>` : ''}
                ${t.section ? `<span class="intl-sec-tag">u/s ${highlightMatchHtml(t.section, raw)}</span>` : ''}
                ${t.court ? `<span style="font-size:0.72rem; color:var(--muted); font-weight:700;">${highlightMatchHtml(t.court, raw)}</span>` : ''}
              </div>
              <div class="intl-title-line">${highlightMatchHtml(t.title, raw)}</div>
            </div>
            <div class="intl-row-right">
              ${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="intl-quick-slip-btn" title="पेशी पर्ची भेजें" onclick="event.stopPropagation(); clearGlobalSearch(); openPeshiParchiModal(${t.id})">🎫</button>` : ''}
              <span class="intl-chev">›</span>
            </div>
          </div>
        </div>`;
      }).join('') + `</div>`;
    }
    if (mFees.length) {
      html += `<div style="font-size:0.74rem; font-weight:800; color:var(--accent); margin:8px 0 4px;">फीस खाते (${mFees.length})</div>`;
      mFees.slice(0, 3).forEach(f => {
        html += `<div style="padding:6px 0; border-bottom:1px dashed var(--border); cursor:pointer; font-size:0.84rem;" onclick="clearGlobalSearch(); jumpToAccounts('fees')"><b>${highlightMatchHtml(f.miscDetail || f.client, raw)}</b> — Due ₹${Math.max(0, Number(f.totalFee) - Number(f.receivedFee)).toLocaleString('en-IN')}</div>`;
      });
    }
    if (mActs.length) {
      html += `<div style="font-size:0.74rem; font-weight:800; color:var(--muted); margin:8px 0 4px;">Bare Acts (${mActs.length})</div>`;
      mActs.slice(0, 3).forEach(a => {
        html += `<div style="padding:6px 0; cursor:pointer; font-size:0.84rem;" onclick="clearGlobalSearch(); openTab('library',document.querySelectorAll('nav button')[3])">Act: <b>${highlightMatchHtml(a.en, raw)}</b></div>`;
      });
    }
  }
  box.innerHTML = html;
  box.style.display = 'block';
  box.scrollTop = 0;
  try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
}

// ==================== 12. BULK 50–100 CASE & DIARY PHOTO OCR PARSER (100% ENGLISH SEARCHABLE) ====================
function openBulkModal() {
  if (!requirePerm('act_add_case')) return;
  document.getElementById('bulkStatus').textContent = '';
  document.getElementById('bulkPreviewArea').innerHTML = '';
  const phEl = document.getElementById('bulkPhotoFiles'); if (phEl) phEl.value = '';
  openModal('bulkCaseModal');
}
function clearBulkModalInputs() {
  document.getElementById('bulkRawText').value = '';
  const phEl = document.getElementById('bulkPhotoFiles'); if (phEl) phEl.value = '';
  document.getElementById('bulkPreviewArea').innerHTML = '';
  document.getElementById('bulkStatus').textContent = '';
  bulkParsedCases = [];
}

function offlineFallbackParseBulk(rawText) {
  const lines = rawText.split(/\n+|(?=\b\d+\s*[\.\)])/).map(s => s.trim()).filter(s => s.length > 4);
  const today = todayStr(0);
  return lines.map(line => {
    const cleanLine = line.replace(/^\d+\s*[\.\)\-:]\s*/, '').trim();
    const phoneM = cleanLine.match(/\b[6-9]\d{9}\b/);
    const isoM = cleanLine.match(/\b(202\d-\d{2}-\d{2})\b/);
    const dmyM = cleanLine.match(/\b(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](202\d|\d{2})\b/);
    const secM = cleanLine.match(/(?:u\/s|sec\.?|section|धारा)\s*([0-9a-zA-Z\/\-\(\)\s,]+?)(?=,|\||$)/i);
    let dt = today;
    if (isoM) dt = isoM[1];
    else if (dmyM) { const y = dmyM[3].length === 2 ? '20' + dmyM[3] : dmyM[3]; dt = `${y}-${String(dmyM[2]).padStart(2,'0')}-${String(dmyM[1]).padStart(2,'0')}`; }
    const parts = cleanLine.split(/[,|—–]+/).map(s => s.trim()).filter(Boolean);
    return {
      title: (parts[0] || cleanLine).slice(0, 75),
      court: parts[1] || '',
      caseNo: '',
      section: secM ? secM[1].trim() : '',
      date: dt,
      stage: parts[2] || '',
      person: parts[3] ? parts[3].replace(/\b[6-9]\d{9}\b/, '').trim() : '',
      phone: phoneM ? phoneM[0] : ''
    };
  });
}

async function parseBulkCases(overrideFiles = null) {
  const raw = document.getElementById('bulkRawText').value.trim();
  const photoInput = document.getElementById('bulkPhotoFiles');
  const photoFiles = overrideFiles || (photoInput ? Array.from(photoInput.files) : []);
  const st = document.getElementById('bulkStatus');

  if (!raw && !photoFiles.length) {
    showToast('पहले केस डायरी के फोटो चुनें या बोलकर/पेस्ट करके केस लिखें।');
    return;
  }

  const btn = document.getElementById('bulkParseBtn');
  if (btn) btn.disabled = true;
  st.textContent = photoFiles.length
    ? `डायरी के ${photoFiles.length} फोटो पढ़े जा रहे हैं और English में केस तैयार हो रहे हैं...`
    : 'सभी मुकदमों को English में छाँटा जा रहा है...';

  const today = todayStr(0);
  const sys = `You are an expert Indian Advocate Diary OCR & Legal Case Extractor. Today is ${today}.
STRICT MANDATORY RULE: Convert / transliterate EVERY SINGLE FIELD into clean, searchable ENGLISH (Latin/Roman alphabet ONLY — NEVER write Devanagari/Hindi in any field!).
Examples:
- "राज्य बनाम रामलाल" -> "State vs Ramlal"
- "सीजेएम कोर्ट" -> "CJM Court"
- "धारा 302 भादवि / 103 बीएनएस" -> "302 IPC / 103 BNS"
- "जिरह / साक्ष्य / बहस" -> "Cross Examination" / "Evidence" / "Arguments"
- "क्लाइंट सुरेश" -> "Suresh"

Extract EVERY case from the attached diary photo(s) and/or text into a PURE JSON array ONLY (no markdown, no explanation):
[{"title":"State vs Ramlal","court":"CJM","caseNo":"ST 412/2026","section":"302 IPC / 103 BNS","policeStation":"PS Jansath","crimeNo":"142/2025","date":"YYYY-MM-DD","stage":"Evidence","person":"Ramlal","phone":"9812345678","coParties":""}]`;

  try {
    let extracted = [];
    if (photoFiles.length) {
      const extraParts = [];
      for (const f of photoFiles) {
        const comp = await compressImageToBase64(f, 1800, 0.86);
        extraParts.push({ inline_data: { mime_type: comp.mime, data: comp.data } });
      }
      const promptTxt = raw
        ? `Extract ALL court cases from the attached diary photo(s) AND this text strictly in ENGLISH:\n${raw}`
        : 'Carefully read ALL handwritten/printed court cases on the attached Indian advocate diary page photo(s) and return the complete JSON array strictly in ENGLISH.';
      const out = await callCloudFast(sys, promptTxt, extraParts, null);
      const arrM = out.match(/\[[\s\S]*\]/);
      if (arrM) { const parsed = JSON.parse(arrM[0]); if (Array.isArray(parsed)) extracted.push(...parsed); }
    } else {
      const chunks = [];
      if (raw.length <= 3200) chunks.push(raw);
      else {
        let buf = '';
        for (const ln of raw.split(/\n+/)) { if ((buf + '\n' + ln).length > 3000 && buf) { chunks.push(buf); buf = ln; } else buf = buf ? (buf + '\n' + ln) : ln; }
        if (buf) chunks.push(buf);
      }
      for (let i = 0; i < chunks.length; i++) {
        if (chunks.length > 1) st.textContent = `बैच ${i + 1}/${chunks.length} प्रोसेस हो रहा है...`;
        const out = await callCloudFast(sys, chunks[i], [], null);
        const arrM = out.match(/\[[\s\S]*\]/);
        if (arrM) { const parsed = JSON.parse(arrM[0]); if (Array.isArray(parsed)) extracted.push(...parsed); }
      }
    }
    if (!extracted.length && raw) extracted = offlineFallbackParseBulk(raw);
    bulkParsedCases = extracted.filter(c => c && c.title).map(c => ({
      title: String(c.title || '').trim(),
      court: String(c.court || '').trim(),
      caseNo: String(c.caseNo || '').trim(),
      section: String(c.section || '').trim(),
      policeStation: String(c.policeStation || '').trim(),
      crimeNo: String(c.crimeNo || '').trim(),
      date: /^\d{4}-\d{2}-\d{2}$/.test(c.date || '') ? c.date : today,
      stage: String(c.stage || '').trim(),
      person: String(c.person || '').trim(),
      phone: String(c.phone || '').trim(),
      coParties: String(c.coParties || '').trim()
    }));
    st.textContent = bulkParsedCases.length
      ? `कुल ${bulkParsedCases.length} मुकदमे English में पहचाने गए! ज़रूरत हो तो यहीं एडिट करें और 1 क्लिक में सेव करें।`
      : 'फोटो से कोई केस नहीं मिल पाया — कृपया साफ़ फोटो लें या Admin Vault में Primary AI Key जाँचें।';
  } catch (e) {
    if (raw) {
      bulkParsedCases = offlineFallbackParseBulk(raw);
      st.textContent = `ऑफलाइन इंजन से ${bulkParsedCases.length} मुकदमे पहचाने गए (AI फोटो OCR हेतु Admin Vault में Primary Key जाँचें)।`;
    } else {
      st.textContent = `OCR त्रुटि: ${e.message}`;
    }
  } finally {
    if (btn) btn.disabled = false;
  }
  renderBulkPreview();
}

async function extractDiaryFromScanModal() {
  const fileEl = document.getElementById('docFiles');
  const pasted = document.getElementById('docText').value.trim();
  const imgFiles = [...sharedFilesBuffer, ...Array.from(fileEl.files)].filter(f => f.type.startsWith('image/'));
  if (!imgFiles.length && !pasted) { showToast('पहले डायरी का फोटो चुनें या टेक्स्ट पेस्ट करें।'); return; }
  closeModal('fileScanModal');
  openBulkModal();
  if (pasted) document.getElementById('bulkRawText').value = pasted;
  await parseBulkCases(imgFiles.length ? imgFiles : null);
}

function updateBulkField(idx, field, val) {
  if (bulkParsedCases[idx]) bulkParsedCases[idx][field] = val;
}

function renderBulkPreview() {
  const area = document.getElementById('bulkPreviewArea');
  if (!bulkParsedCases.length) { area.innerHTML = ''; return; }
  const rows = bulkParsedCases.map((c, i) => `<tr>
    <td>
      <input class="bulk-edit-inp" value="${escapeHtml(c.title)}" placeholder="Case Title (English)" oninput="updateBulkField(${i},'title',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.court)}" placeholder="Court" oninput="updateBulkField(${i},'court',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.section || '')}" placeholder="Under Section (e.g. 302 IPC)" oninput="updateBulkField(${i},'section',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.policeStation || '')}" placeholder="Police Station (e.g. PS Jansath)" oninput="updateBulkField(${i},'policeStation',this.value)" />
    </td>
    <td>
      <input type="date" class="bulk-edit-inp" value="${escapeHtml(c.date || todayStr(0))}" oninput="updateBulkField(${i},'date',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.stage || '')}" placeholder="Stage" oninput="updateBulkField(${i},'stage',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.crimeNo || '')}" placeholder="Crime No. (e.g. 142/2025)" oninput="updateBulkField(${i},'crimeNo',this.value)" />
      <input class="bulk-edit-inp" value="${escapeHtml(c.person || '')}" placeholder="Client Name" oninput="updateBulkField(${i},'person',this.value)" />
    </td>
    <td style="width:36px; vertical-align:top;"><button class="btn btn-soft btn-sm" style="padding:4px 8px; min-height:30px;" onclick="removeBulkRow(${i})">×</button></td>
  </tr>`).join('');
  area.innerHTML = `<div style="overflow-x:auto; max-height:310px; overflow-y:auto; margin-bottom:12px;"><table class="clean-table"><tr><th>Case / Court / Section (English)</th><th>Date / Stage / Client</th><th></th></tr>${rows}</table></div><button class="btn btn-primary btn-full" onclick="saveAllBulkCases()">Save All ${bulkParsedCases.length} Cases in 1 Click</button>`;
}
function removeBulkRow(idx) { bulkParsedCases.splice(idx, 1); renderBulkPreview(); }

async function saveAllBulkCases() {
  if (!requirePerm('act_add_case')) return;
  if (!bulkParsedCases.length) return;
  hapticTap(15); await ensureNotificationPermission(true);
  const nowId = Date.now();
  bulkParsedCases.forEach((c, idx) => {
    const dt = /^\d{4}-\d{2}-\d{2}$/.test(c.date || '') ? c.date : todayStr(0);
    const tObj = {
      id: nowId + idx,
      type: 'court',
      repeat: 'once',
      title: c.title,
      court: c.court || '',
      caseNo: c.caseNo || '',
      section: c.section || '',
      policeStation: c.policeStation || '',
      crimeNo: c.crimeNo || '',
      stage: c.stage || '',
      coParties: c.coParties || '',
      oppName: '',
      oppPhone: '',
      date: dt,
      time: '10:30',
      person: c.person || '',
      phone: c.phone || '',
      status: 'pending',
      lastCompletedDate: null,
      officialMessages: [],
      history: [{ date: dt, stage: c.stage || 'Diary Entry' }]
    };
    ensureCaseSecurityKeys(tObj);
    tasks.push(tObj);
  });
  storeSet('sarthi_v3_tasks', tasks);
  const cnt = bulkParsedCases.length;
  clearBulkModalInputs();
  closeModal('bulkCaseModal');
  renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); refreshClientDropdowns();
  syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_add_case', 'bulk_add_tasks', { items: tasks.slice(-cnt) }, `Bulk OCR से ${cnt} केस जोड़े`); }
  else {
    const bulkNames = tasks.slice(-cnt).map(x => x.title).filter(Boolean).slice(0, 6).join(', ');
    recordPrincipalAudit('case', `Bulk OCR से ${cnt} नए केस जोड़े: ${bulkNames}${cnt > 6 ? ' ...' : ''}`, null, bulkNames);
    autoSyncToCloud();
  }
  showToast(`${cnt} मुकदमे English में सेव हो गए!`);
}

// ==================== 13. DEMAND QUEUES, 7-DAY SCHEDULE, DASHBOARD & CASES ====================
function getCaseParchiDispatchStats(t) {
  const contacts = getAllCaseClientContacts(t);
  const withPhone = contacts.filter(c => cleanPhone(c.phone));
  const sentCnt = withPhone.filter(c => Boolean(parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))])).length;
  return { totalParties: contacts.length, withPhoneCnt: withPhone.length, sentCnt };
}

function renderDemandAndQueues() {
  const demandBox = document.getElementById('pendingDemandBox'), queueBox = document.getElementById('twoDayQueueBox'), today = todayStr(0), in2 = todayStr(2);
  const demandCases = tasks.filter(isDateUpdatePending).sort((a, b) => a.date.localeCompare(b.date));
  demandBox.innerHTML = demandCases.length ? `<div class="alert-box alert-red"><div style="font-weight:800; margin-bottom:8px;">Pending Date Demand — ${demandCases.length} फाइलों की अगली तारीख भरना बाकी है</div>${demandCases.map(t => `<div style="padding:9px 0; border-top:1px dashed var(--err-border); display:flex; justify-content:space-between; align-items:center; gap:8px;"><div><b>${escapeHtml(t.title)}</b><br><small>${niceDate(t.date)}${t.date === today ? ' (2:00 PM+ आज की तारीख)' : ' (पुरानी छूटी तारीख)'}</small></div>${hasPerm('act_update_date') ? `<button class="btn btn-danger btn-sm" onclick="openNextDateModal(${t.id})">${SVG.cal} तारीख भरें</button>` : ''}</div>`).join('')}</div>` : '';

  const tmrw = todayStr(1);
  const dueTmrw = tasks.filter(t => t.status === 'pending' && t.repeat === 'once' && t.type === 'court' && t.date === tmrw);
  const dueIn2 = tasks.filter(t => t.status === 'pending' && t.repeat === 'once' && t.date === in2);
  let qHtml = '';
  if (dueTmrw.length) {
    const doneCases = dueTmrw.filter(t => {
      const st = getCaseParchiDispatchStats(t);
      return (st.withPhoneCnt > 0 && st.sentCnt >= st.withPhoneCnt) || Boolean(waSentMap[`${t.id}_${tmrw}`]);
    }).length;
    qHtml += `<div class="alert-box alert-green" style="border-width:1.5px;"><div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px; flex-wrap:wrap;"><b>🎫 कल की पेशी — WhatsApp रंगीन पेशी पर्ची क्यू (${niceHindiFullDate(tmrw)})</b><span class="pill-tag saved">Sent ${doneCases}/${dueTmrw.length}</span></div>${dueTmrw.map(t => {
      const st = getCaseParchiDispatchStats(t);
      const allDone = st.withPhoneCnt > 0 && st.sentCnt >= st.withPhoneCnt;
      const rsvpHtml = (t.attendanceRsvp && t.attendanceRsvp.date === tmrw)
        ? (t.attendanceRsvp.status === 'absent' ? ' <span class="rsvp-pill absent">✖ हाजिरी माफी</span>' : ' <span class="rsvp-pill coming">✔ आ रहे हैं</span>')
        : '';
      const clientBadge = st.withPhoneCnt > 1 ? `${st.sentCnt}/${st.withPhoneCnt} क्लाइंट्स` : (st.withPhoneCnt === 1 ? (allDone ? '✔ Sent' : '1 क्लाइंट') : 'नंबर जोड़ें');
      return `<div style="padding:9px 0; border-top:1px dashed var(--border); display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div style="min-width:0; flex:1;">
          <b>${escapeHtml(t.title)}</b>${rsvpHtml}<br>
          <small>${[t.caseNo, t.section ? 'u/s ' + t.section : '', t.court, clientBadge].filter(Boolean).map(escapeHtml).join(' • ')}</small>
        </div>
        ${hasPerm('act_share_portal') ? `<button type="button" class="btn ${allDone ? 'btn-soft' : 'btn-parchi-glow'} btn-sm" onclick="openPeshiParchiModal(${t.id})">🎫 ${allDone ? 'पुनः भेजें ✔' : `WA पेशी पर्ची${st.withPhoneCnt > 1 ? ` (${st.sentCnt}/${st.withPhoneCnt})` : ''}`}</button>` : ''}
      </div>`;
    }).join('')}</div>`;
  }
  if (dueIn2.length) {
    qHtml += `<div class="alert-box alert-violet"><div style="font-weight:800; margin-bottom:8px;">🎫 2-दिन पूर्व पेशी पर्ची क्यू (${niceHindiFullDate(in2)})</div>${dueIn2.map(t => {
      const st = getCaseParchiDispatchStats(t);
      const allDone = st.withPhoneCnt > 0 && st.sentCnt >= st.withPhoneCnt;
      return `<div style="padding:9px 0; border-top:1px dashed var(--warn-border); display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div style="min-width:0; flex:1;"><b>${escapeHtml(t.title)}</b><br><small>${escapeHtml(t.person || 'Client')}${st.withPhoneCnt > 1 ? ` • ${st.sentCnt}/${st.withPhoneCnt} क्लाइंट्स` : ''}</small></div>
        ${hasPerm('act_share_portal') ? `<button type="button" class="btn ${allDone ? 'btn-soft' : 'btn-wa'} btn-sm" onclick="openPeshiParchiModal(${t.id})">🎫 ${allDone ? 'Sent ✔' : 'पेशी पर्ची'}</button>` : ''}
      </div>`;
    }).join('')}</div>`;
  }
  queueBox.innerHTML = qHtml;
}
function markWaSent(sentKey) { if (!sentKey) return; waSentMap[sentKey] = true; storeSet('asr_v8_wa_sent', waSentMap); setTimeout(renderDemandAndQueues, 500); }

function getUpcoming7WorkdayCourtCases() {
  const validSet = new Set(getNext7WorkingDays(todayStr(0), true).map(w => w.iso));
  return tasks.filter(t => t.status === 'pending' && t.type === 'court' && validSet.has(t.date)).sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
}
function setTodaySortMode(mode) {
  hapticTap(8);
  todaySortMode = mode === 'court' ? 'court' : 'time';
  storeSet('asr_v25_today_sort', todaySortMode);
  renderTodayCauseList();
}

function toggleCaseRowExpand(caseId) {
  hapticTap(7);
  const cid = Number(caseId);
  if (expandedCaseIds.has(cid)) expandedCaseIds.delete(cid);
  else expandedCaseIds.add(cid);
  document.querySelectorAll(`.intl-row-wrap[data-cid="${cid}"]`).forEach(el => {
    el.classList.toggle('is-expanded', expandedCaseIds.has(cid));
  });
}

function setHomeCaseScope(scope) {
  hapticTap(8);
  homeCaseScope = ['today', 'all', 'pending'].includes(scope) ? scope : 'today';
  renderTodayCauseList();
}

function setDiaryViewMode(mode) {
  hapticTap(8);
  diaryViewMode = (mode === 'cards' || mode === 'full') ? 'cards' : 'table';
  storeSet('asr_v40_diary_view', diaryViewMode);
  document.getElementById('diaryViewListBtn')?.classList.toggle('active', diaryViewMode === 'table');
  document.getElementById('diaryViewFullBtn')?.classList.toggle('active', diaryViewMode === 'cards');
  renderDiary();
}

function toggleTableCaseExpand(caseId) {
  hapticTap(7);
  const cid = Number(caseId);
  if (expandedCaseIds.has(cid)) expandedCaseIds.delete(cid);
  else {
    expandedCaseIds.clear();
    expandedCaseIds.add(cid);
  }
  if (activeTab === 'home') renderTodayCauseList();
  if (activeTab === 'cases') renderDiary();
}

// ULTRA-COMPACT ZERO-OVERFLOW DATE-COLORED GLASS TABLE (ASCENDING DATE ORDER: 5, 6, 7... • SAME DATE = SAME COLOR • ZERO RIGHT SPILL!)
function buildCompactCaseTableHtml(items, opts = {}) {
  const today = todayStr(0), q = opts.highlightQuery || '', idPrefix = opts.idPrefix || 'tb';
  const keepOrder = Boolean(opts.preserveOrder);
  const ordered = keepOrder
    ? [...items]
    : [...items].sort((a, b) => (a.date || '9999-99-99').localeCompare(b.date || '9999-99-99') || (a.time || '').localeCompare(b.time || '') || (a.title || '').localeCompare(b.title || ''));

  // Count how many cases fall on each date + assign each unique date a distinct pastel color index (0..7)
  const dateCounts = {};
  const dateColorIdx = {};
  let palSeq = 0;
  for (const t of ordered) {
    const dk = t.date || 'NO_DATE';
    dateCounts[dk] = (dateCounts[dk] || 0) + 1;
    if (!(dk in dateColorIdx)) {
      dateColorIdx[dk] = palSeq % 8;
      palSeq++;
    }
  }

  let lastDateKey = null;
  const rowsHtml = ordered.map((t, idx) => {
    const dk = t.date || 'NO_DATE';
    const pal = dateColorIdx[dk] || 0;
    const isOpen = expandedCaseIds.has(Number(t.id)) || Boolean(opts.forceOpenSingle && ordered.length === 1);
    const pendingRed = isDateUpdatePending(t);
    const isDisp = (t.status === 'disposed' || t.disposed);
    const dObj = parseLocalDate(t.date || today);
    const shortDt = t.date ? `${dObj.getDate()} ${EN_MONTHS[dObj.getMonth()]}` : '-';
    const hiDayShort = t.date ? HI_DAYS_APP[dObj.getDay()].slice(0, 3) : '';
    const dl = (!isDisp && t.status === 'pending' && t.date) ? daysBetween(today, t.date) : null;
    const dlTag = dl === 0 ? 'आज' : (dl === 1 ? 'कल' : hiDayShort);

    let groupHdrRow = '';
    if (!keepOrder && dk !== lastDateKey) {
      lastDateKey = dk;
      const grpTitle = t.date ? niceHindiFullDate(t.date) : 'तिथि अज्ञात';
      const cnt = dateCounts[dk] || 1;
      groupHdrRow = `<tr class="case-date-group-row"><td colspan="4" class="dt-hdr-${pal}">📅 ${escapeHtml(grpTitle)} <span style="opacity:0.85; font-weight:700;">• ${cnt} मुकदमे</span></td></tr>`;
    }

    const conv = t.section ? convertLegalSectionsSerial(t.section, false) : null;
    const secInline = t.section
      ? `<span class="tbl-inline-sec">u/s ${highlightMatchHtml(t.section, q)}</span>${conv ? ` <span class="tbl-inline-conv">⇄ ${escapeHtml(conv.compactBadge)}</span>` : ''}`
      : '';
    const metaParts = [
      t.caseNo ? `<span>${highlightMatchHtml(t.caseNo, q)}</span>` : '',
      secInline,
      t.court ? `<span>🏛 ${highlightMatchHtml(t.court, q)}</span>` : '',
      t.stage ? `<span>${highlightMatchHtml(t.stage, q)}</span>` : ''
    ].filter(Boolean).join(' • ');

    const rowCls = `dt-pal-${pal} ${pendingRed ? 'demand-red' : ''} ${isDisp ? 'disposed-case' : ''} ${isOpen ? 'is-open' : ''}`;
    const mainRow = `<tr class="case-tbl-row ${rowCls}" onclick="toggleTableCaseExpand(${t.id})">
      <td class="tbl-sno">${idx + 1}</td>
      <td class="tbl-date-cell">
        <span class="tbl-dt-num">${shortDt}</span>
        <span class="tbl-dt-day" style="${dl===0?'color:var(--danger);':(dl===1?'color:var(--primary);':'')}">${escapeHtml(dlTag)}</span>
      </td>
      <td class="tbl-main-cell">
        <span class="tbl-title-main">${highlightMatchHtml(t.title, q)}</span>
        <div class="tbl-meta-inline">${metaParts || escapeHtml(t.person || '-')}</div>
      </td>
      <td class="tbl-act-cell">${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="intl-quick-slip-btn" style="width:30px;height:30px;font-size:0.82rem;" title="पेशी पर्ची" onclick="event.stopPropagation(); openPeshiParchiModal(${t.id})">🎫</button>` : (isOpen ? '▴' : '▾')}</td>
    </tr>`;
    const detailRow = isOpen ? `<tr class="case-tbl-detail-row"><td colspan="4">${buildCaseCompleteDrawerHtml(t, idPrefix)}</td></tr>` : '';
    return groupHdrRow + mainRow + detailRow;
  }).join('');

  return `<div class="case-tbl-wrap"><table class="case-compact-table">
    <colgroup><col class="col-sno"><col class="col-dt"><col class="col-main"><col class="col-act"></colgroup>
    <thead><tr><th class="tbl-sno">#</th><th style="text-align:center;">तिथि/दिन</th><th>मुकदमा • धारा (BNS→IPC) • कोर्ट</th><th></th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table></div>`;
}

// SHARED FULL-DETAIL DRAWER CONTENT (IDENTICAL COMPLETE CASE DETAILS INSIDE EVERY COMPACT LIST ROW!)
function buildCaseCompleteDrawerHtml(t, idPrefix = 'd') {
  const today = todayStr(0), isArc = t.status === 'done', doneToday = (!isArc && t.repeat !== 'once' && t.lastCompletedDate === today), pendingRed = isDateUpdatePending(t);
  const hInfo = getHolidayInfo(t.date);
  const holBadge = (!isArc && t.type === 'court' && hInfo && hInfo.isHoliday) ? `<div style="color:var(--danger); font-weight:700; font-size:0.82rem; margin-top:4px;">Court Holiday: ${escapeHtml(hInfo.reason)}</div>` : '';

  const pills = [];
  if (t.court) pills.push(`<span class="meta-pill court-pill">${SVG.court} ${escapeHtml(t.court)}</span>`);
  if (t.stage) pills.push(`<span class="meta-pill stage-pill">${escapeHtml(t.stage)}</span>`);
  if (t.caseNo) pills.push(`<span class="meta-pill">Case No: ${escapeHtml(t.caseNo)}</span>`);
  const _secConvDrawer = t.section ? convertLegalSectionsSerial(t.section) : null;
  if (t.section) pills.push(`<span class="meta-pill" style="color:var(--primary); font-weight:800;">u/s ${escapeHtml(t.section)}</span>`);
  if (t.policeStation) pills.push(`<span class="meta-pill">PS: ${escapeHtml(t.policeStation)}</span>`);
  if (t.crimeNo) pills.push(`<span class="meta-pill">Cr: ${escapeHtml(t.crimeNo)}</span>`);
  pills.push(`<span class="meta-pill">${SVG.cal} ${niceDate(t.date)} • ${formatTime12(t.time || '10:30')}</span>`);
  if (t.person) pills.push(`<span class="meta-pill">${SVG.user} ${escapeHtml(t.person)}</span>`);
  const allContacts = getAllCaseClientContacts(t);
  const partyList = getCasePartiesList(t);
  const totalParties = Math.max(allContacts.length, partyList.length);
  if (totalParties > 1) pills.push(`<span class="accused-roster-pill">${totalParties} पक्षकार / मुलजिम (${allContacts.filter(c => cleanPhone(c.phone)).length} WA)</span>`);
  if (t.portfolioKey && clientPortfolios[t.portfolioKey] && (clientPortfolios[t.portfolioKey].caseIds || []).length > 1) pills.push(`<span class="meta-pill court-pill">Multi-Case (${clientPortfolios[t.portfolioKey].caseIds.length})</span>`);

  let feePillHtml = '';
  if (t.type === 'court' && hasPerm('view_fees')) {
    const fSum = getFeeSummaryForCase(t);
    if (fSum.feeTotal > 0 || fSum.feeRec > 0) {
      feePillHtml = `<div class="fee-case-pill ${fSum.feeDue > 0 ? 'due' : 'paid'}" ${hasPerm('act_add_fee') ? `onclick="openQuickCaseFeeModal(${t.id})"` : ''}>${SVG.wallet} फीस: ₹${fSum.feeRec.toLocaleString('en-IN')} / ₹${fSum.feeTotal.toLocaleString('en-IN')} ${fSum.feeDue > 0 ? `(बकाया ₹${fSum.feeDue.toLocaleString('en-IN')})` : '(पूर्ण जमा)'}</div>`;
    } else {
      feePillHtml = hasPerm('act_add_fee') ? `<div class="fee-case-pill none" onclick="openQuickCaseFeeModal(${t.id})">${SVG.wallet} + फीस दर्ज करें</div>` : '';
    }
  }

  let statsPillHtml = '';
  if (t.type === 'court' && hasPerm('view_stats')) {
    const st = t.clientStats || { installs: [], views: [] };
    const iArr = Array.isArray(st.installs) ? st.installs : [];
    const vArr = Array.isArray(st.views) ? st.views : [];
    statsPillHtml = iArr.length > 0
      ? `<div class="install-badge-case yes" style="margin-left:6px;" onclick="openClientStatsModal(${t.id})">✔ मोबाइल में ऐप इंस्टॉल है (${vArr.length} विज़िट)</div>`
      : `<div class="install-badge-case no" style="margin-left:6px;" onclick="openClientStatsModal(${t.id})">✖ ऐप इंस्टॉल नहीं${vArr.length ? ` • ब्राउज़र में ${vArr.length} बार देखा` : ''}</div>`;
  }

  let oppStripHtml = '';
  if (t.type === 'court' && (t.oppName || t.oppPhone || t.oppChamber)) {
    const oppPh = cleanPhone(t.oppPhone);
    oppStripHtml = `<div class="opp-strip">
      <div><b>विपक्षी अधिवक्ता:</b> ${escapeHtml(t.oppName || 'Advocate')}${t.oppChamber ? ' • ' + escapeHtml(t.oppChamber) : ''}</div>
      ${(oppPh && hasPerm('view_client_phones')) ? `<div style="display:flex; gap:5px;"><a class="btn btn-primary btn-sm" style="min-height:28px; padding:3px 8px; font-size:0.72rem;" href="tel:${escapeHtml(t.oppPhone)}">${SVG.phone} Call</a><a class="btn btn-wa btn-sm" style="min-height:28px; padding:3px 8px; font-size:0.72rem;" href="https://wa.me/${oppPh}" target="_blank">${SVG.wa} WA</a></div>` : ''}
    </div>`;
  }

  const ordSumHtml = (t.type === 'court' && t.lastOrderSummary)
    ? `<div class="order-summary-strip"><b>अंतिम आदेश सारांश:</b> ${escapeHtml(t.lastOrderSummary)}</div>`
    : '';
  const rsvpDiaryPill = (t.type === 'court' && t.attendanceRsvp && hasPerm('view_messages'))
    ? `<span class="rsvp-pill ${t.attendanceRsvp.status === 'absent' ? 'absent' : 'coming'}" style="margin-left:6px;">${t.attendanceRsvp.status === 'absent' ? '✖ हाजिरी माफी (RSVP)' : '✔ आ रहे हैं (RSVP)'}</span>`
    : '';
  const witCnt = Array.isArray(t.witnesses) ? t.witnesses.length : 0;
  const witDoneCnt = witCnt ? t.witnesses.filter(w => w.status === 'Cross Done' || w.status === 'Hostile').length : 0;
  if (witCnt) pills.push(`<span class="meta-pill" style="cursor:pointer;" onclick="openWitnessModal(${t.id})">गवाह: ${witDoneCnt}/${witCnt}</span>`);
  if (Number(t.voiceNoteCount || 0) > 0) pills.push(`<span class="meta-pill" style="cursor:pointer;" onclick="openVoiceNoteModal(${t.id})">🎙 ${t.voiceNoteCount} Note</span>`);

  const histCount = (t.history || []).length;
  const histDomId = `hist_${idPrefix}_${t.id}`;
  const moreDomId = `more_${idPrefix}_${t.id}`;
  const histHtml = histCount ? `<div class="history-box" id="${histDomId}"><b>Proceeding History:</b><br>` + t.history.map(h => `• ${niceDate(h.date)} — ${escapeHtml(h.stage || '')}${h.orderSummary ? ' (' + escapeHtml(h.orderSummary) + ')' : ''}`).join('<br>') + `</div>` : '';

  const secConvDrawerHtml = _secConvDrawer
    ? `<div class="drawer-sec-conv-strip"><b>⚖️ ${escapeHtml(_secConvDrawer.serialText)}</b><div class="sec-conv-pairs" style="margin-top:4px;">${_secConvDrawer.allDetailed.map(x => `<span class="sec-pair-chip">${escapeHtml(x.src)}→<b>${escapeHtml(x.dst)} ${escapeHtml(x.targetAct)}</b> <small style="color:var(--muted); font-weight:600;">(${escapeHtml((x.desc || '').split('(')[0].trim())})</small></span>`).join('')}</div></div>`
    : '';
  return `<div style="padding-top:10px;">
    <div class="case-pills" style="margin-top:0;">${pills.join('')}</div>
    ${secConvDrawerHtml}
    ${feePillHtml}${statsPillHtml}${rsvpDiaryPill}${ordSumHtml}${oppStripHtml}${holBadge}
    ${(t.status === 'disposed' || t.disposed) ? `<div class="order-summary-strip" style="border-left-color:#7C3AED; background:rgba(124,58,237,0.11); margin-bottom:6px;"><b>⚖️ मुकदमा निस्तारित (${escapeHtml(t.disposalType || 'Disposed')}):</b> ${niceDate(t.disposalDate || t.date)}${t.disposalNotes ? '<br>' + escapeHtml(t.disposalNotes) : ''}</div>` : ''}
    <div class="case-dock">
      ${(!isArc && t.status !== 'disposed' && t.repeat === 'once' && hasPerm('act_update_date')) ? `<button class="btn ${pendingRed ? 'btn-danger' : 'btn-primary'} btn-sm" onclick="openNextDateModal(${t.id})">${SVG.cal} Next Date</button>` : ''}
      ${(t.type === 'court' && t.status !== 'disposed' && hasPerm('act_share_portal')) ? `<button class="btn btn-wa btn-sm" onclick="openPeshiParchiModal(${t.id})">🎫 पेशी पर्ची</button>` : (!isArc && t.status !== 'disposed' && hasPerm('act_share_portal') ? buildWaButton(t, 'WhatsApp') : '')}
      ${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button class="btn btn-outline btn-sm" onclick="openClientShareModal(${t.id})">${SVG.phoneApp} Portal</button>` : ''}
      ${(t.type === 'court' && hasPerm('act_edit_case')) ? (t.status === 'disposed' ? `<button class="btn btn-primary btn-sm" onclick="restoreTask(${t.id})">↩ Reopen Case</button>` : `<button class="btn btn-soft btn-sm" style="border-color:rgba(124,58,237,0.45); color:#7C3AED;" onclick="openDisposeCaseModal(${t.id})">⚖️ Dispose</button>`) : ''}
      <button class="btn btn-soft btn-sm" onclick="document.getElementById('${moreDomId}')?.classList.toggle('open')">${SVG.more} More${Number(t.unreadClientMsgs || 0) > 0 && hasPerm('view_messages') ? `<span class="unread-dot-badge">${t.unreadClientMsgs}</span>` : ''}</button>
    </div>
    <div class="more-panel" id="${moreDomId}">
      ${(t.type === 'court' && hasPerm('view_cases')) ? `<button class="btn btn-soft btn-sm" onclick="openCourtDraftModal(${t.id})">📜 Draft</button>` : ''}
      ${(t.type === 'court' && hasPerm('act_add_fee')) ? `<button class="btn btn-soft btn-sm" onclick="openQuickCaseFeeModal(${t.id})">${SVG.wallet} Fee</button>` : ''}
      ${(t.type === 'court' && hasPerm('view_messages')) ? `<button class="btn btn-soft btn-sm" onclick="openOfficialMsgModal(${t.id})">${SVG.bell} Notice${Number(t.unreadClientMsgs || 0) > 0 ? `<span class="unread-dot-badge">${t.unreadClientMsgs}</span>` : ''}</button>` : ''}
      ${(!isArc && hasPerm('act_share_portal')) ? buildWaButton(t, 'Quick WA') : ''}
      ${!isArc ? `<button class="btn btn-outline btn-sm" onclick="addTaskToGoogleCal(${t.id})">${SVG.bell} Alarm</button>` : ''}
      ${(t.type === 'court' && hasPerm('view_files_notes')) ? `<button class="btn btn-soft btn-sm" onclick="openCaseDocsModal(${t.id})">${SVG.folder} Files</button><button class="btn btn-soft btn-sm" onclick="openWitnessModal(${t.id})">Witnesses</button><button class="btn btn-soft btn-sm" onclick="openVoiceNoteModal(${t.id})">🎙 Voice Note</button>` : ''}
      ${t.type === 'court' && t.caseNo ? `<button class="btn btn-soft btn-sm" onclick="openECourtsCNR('${escapeHtml(t.caseNo).replace(/'/g, '')}')">${SVG.globe} eCourts</button>` : ''}
      ${histCount ? `<button class="btn btn-soft btn-sm" onclick="document.getElementById('${histDomId}')?.classList.toggle('open')">${SVG.history} History (${histCount})</button>` : ''}
      ${(t.type === 'court' && hasPerm('view_stats')) ? `<button class="btn btn-soft btn-sm" onclick="openClientStatsModal(${t.id})">Stats</button>` : ''}
      ${hasPerm('act_edit_case') ? `<button class="btn btn-soft btn-sm" onclick="openEditTaskModal(${t.id})">${SVG.edit} Edit</button>` : ''}
      ${hasPerm('act_edit_case') ? (isArc ? `<button class="btn btn-primary btn-sm" onclick="restoreTask(${t.id})">Restore</button>` : (!doneToday ? `<button class="btn btn-soft btn-sm" onclick="markDone(${t.id})">${SVG.check} Done</button>` : '')) : ''}
      ${hasPerm('act_delete_case') ? `<button class="btn btn-soft btn-sm" onclick="deleteTask(${t.id})">${SVG.trash}</button>` : ''}
    </div>
    ${histHtml}
  </div>`;
}

// INTERNATIONAL COMPACT LIST ROW (Shows Case No. + Case Title + Section; Tap to Open Full Details!)
function buildInternationalCaseRowHtml(t, opts = {}) {
  const today = todayStr(0), isArc = t.status === 'done', doneToday = (!isArc && t.repeat !== 'once' && t.lastCompletedDate === today), pendingRed = isDateUpdatePending(t);
  const forceOpen = Boolean(opts.forceOpen || expandedCaseIds.has(Number(t.id)));
  const q = opts.highlightQuery || '';
  const idPrefix = opts.idPrefix || 'h';
  const dObj = parseLocalDate(t.date || today);

  let cls = '';
  if (t.status === 'disposed' || t.disposed) cls = 'disposed-case';
  else if (isArc || doneToday) cls = 'done-today';
  else if (pendingRed) cls = 'demand-red';
  else if (t.date === today) cls = 'today';

  const caseNoDisplay = t.caseNo ? highlightMatchHtml(t.caseNo, q) : (t.crimeNo ? 'Cr. ' + highlightMatchHtml(t.crimeNo, q) : `#${String(t.id).slice(-4)}`);
  const _secConvRow = t.section ? convertLegalSectionsSerial(t.section) : null;
  const secDisplay = t.section
    ? `<span class="intl-sec-tag">u/s ${highlightMatchHtml(t.section, q)}</span>${_secConvRow ? `<span class="intl-sec-conv-tag" title="${escapeHtml(_secConvRow.pairedText)}">⇄ ${escapeHtml(_secConvRow.compactBadge)}</span>` : ''}`
    : '';
  const dispTag = (t.status === 'disposed' || t.disposed) ? `<span class="disposal-pill">⚖️ ${escapeHtml((t.disposalType || 'Disposed').split('(')[0].trim())}</span>` : '';
  const unreadDot = (Number(t.unreadClientMsgs || 0) > 0 && hasPerm('view_messages')) ? `<span class="unread-dot-badge" style="margin-left:2px;">${t.unreadClientMsgs}</span>` : '';

  return `<div class="intl-row-wrap ${cls} ${forceOpen ? 'is-expanded' : ''}" data-cid="${t.id}">
    <div class="intl-row-head" onclick="toggleCaseRowExpand(${t.id})">
      <div class="intl-date-pill">
        <span class="dp-day">${dObj.getDate()}</span>
        <span class="dp-mon">${EN_MONTHS[dObj.getMonth()]}</span>
      </div>
      <div class="intl-row-main">
        <div class="intl-row-meta-top">
          <span class="intl-caseno-tag">${caseNoDisplay}</span>
          ${secDisplay}
          ${dispTag}
          ${(!isArc && t.status !== 'disposed' && t.type === 'court') ? (() => { const dl = daysBetween(today, t.date); return dl === 0 ? '<span class="days-left-badge urgent">आज</span>' : (dl === 1 ? '<span class="days-left-badge soon">कल</span>' : (dl > 1 && dl <= 7 ? `<span class="days-left-badge calm">${dl} दिन</span>` : '')); })() : ''}
          ${unreadDot}
        </div>
        <div class="intl-title-line">${highlightMatchHtml(t.title, q)}</div>
      </div>
      <div class="intl-row-right">
        ${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="intl-quick-slip-btn" title="1-Click पेशी पर्ची भेजें" onclick="event.stopPropagation(); openPeshiParchiModal(${t.id})">🎫</button>` : ''}
        <span class="intl-chev">▾</span>
      </div>
    </div>
    <div class="intl-row-drawer">${buildCaseCompleteDrawerHtml(t, idPrefix)}</div>
  </div>`;
}

function renderTodayCauseList() {
  const today = todayStr(0);
  const subEl = document.getElementById('todayDateSubtitle');
  if (subEl) subEl.textContent = `${niceHindiFullDate(today)} • ${niceDate(today)}`;

  const tBtn = document.getElementById('todaySortTimeBtn'), cBtn = document.getElementById('todaySortCourtBtn');
  if (tBtn) tBtn.classList.toggle('active', todaySortMode !== 'court');
  if (cBtn) cBtn.classList.toggle('active', todaySortMode === 'court');

  const todayCases = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === today).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const allActiveCourt = tasks.filter(t => t.status === 'pending' && t.type === 'court').sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const pendDateCases = tasks.filter(isDateUpdatePending).sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  const c1 = document.getElementById('homeScopeTodayCnt'), c2 = document.getElementById('homeScopeAllCnt'), c3 = document.getElementById('homeScopePendCnt');
  if (c1) c1.textContent = String(todayCases.length);
  if (c2) c2.textContent = String(allActiveCourt.length);
  if (c3) c3.textContent = String(pendDateCases.length);

  document.getElementById('homeScopeTodayBtn')?.classList.toggle('active', homeCaseScope === 'today');
  document.getElementById('homeScopeAllBtn')?.classList.toggle('active', homeCaseScope === 'all');
  document.getElementById('homeScopePendingBtn')?.classList.toggle('active', homeCaseScope === 'pending');

  const headEl = document.getElementById('homeCaseListHeading');
  if (headEl) {
    headEl.textContent = homeCaseScope === 'all' ? 'सभी सक्रिय मुकदमे (Compact List)'
      : (homeCaseScope === 'pending' ? 'अगली तारीख बाकी (Date Pending)' : 'आज की पेशियाँ (Compact List)');
  }

  const body = document.getElementById('todayCauseListBody');
  if (!body) return;

  const listToShow = homeCaseScope === 'all' ? allActiveCourt : (homeCaseScope === 'pending' ? pendDateCases : todayCases);

  if (!listToShow.length) {
    const emptyMsg = homeCaseScope === 'today'
      ? `आज (${niceDate(today)}) कोई न्यायालय पेशी दर्ज नहीं है।`
      : (homeCaseScope === 'pending' ? 'सभी मुकदमों की अगली तारीख अपडेटेड है!' : 'अभी कोई सक्रिय मुकदमा दर्ज नहीं है।');
    body.innerHTML = `<div style="padding:14px 12px; border-radius:14px; background:var(--surface-soft); border:1px dashed var(--border); text-align:center;">
      <div style="font-weight:800; color:var(--text-strong); font-size:0.92rem;">${emptyMsg}</div>
      ${homeCaseScope === 'today' && allActiveCourt.length ? `<button type="button" class="btn btn-outline btn-sm" style="margin-top:9px;" onclick="setHomeCaseScope('all')">सभी ${allActiveCourt.length} सक्रिय मुकदमे (Compact List) देखें</button>` : ''}
    </div>`;
    return;
  }

  if (todaySortMode === 'court') {
    const groups = {};
    for (const c of listToShow) {
      const cname = (c.court || 'अन्य न्यायालय (Other Court)').trim();
      groups[cname] = groups[cname] || [];
      groups[cname].push(c);
    }
    body.innerHTML = Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0])).map(([courtName, list]) => `
      <div class="court-group-box">
        <div class="court-group-hdr">
          <span>${SVG.court} ${escapeHtml(courtName)}</span>
          <span class="pill-tag saved">${list.length} मुकदमे</span>
        </div>
        <div class="court-group-body" style="padding:6px;">${buildCompactCaseTableHtml(list, { idPrefix: 'hm' })}</div>
      </div>`).join('');
  } else {
    body.innerHTML = buildCompactCaseTableHtml(listToShow, { idPrefix: 'hm' });
  }
}

function shareTodayListWhatsApp() {
  const today = todayStr(0);
  const todayCases = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === today);
  const txt = todayCases.length
    ? `*आज की कोर्ट सूची (${niceHindiFullDate(today)})*\n_Rajvardhan And Associates_\n\n` + todayCases.map((c, i) => `${i + 1}. ${c.title}${c.court ? ' (' + c.court + ')' : ''}${c.section ? ' • u/s ' + c.section : ''}${c.stage ? ' • ' + c.stage : ''}`).join('\n')
    : `आज (${niceHindiFullDate(today)}) कोई कोर्ट पेशी दर्ज नहीं है।`;
  window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
}

function getNext7CalendarDaysIso() {
  const arr = [];
  for (let i = 1; i <= 7; i++) arr.push(todayStr(i));
  return arr;
}

function render7DayCourtPreview() {
  const btnEl = document.getElementById('dailyCourtCalBtn');
  if (btnEl) btnEl.innerHTML = `${SVG.bell} ${formatTime12(settings.courtBriefTime || '17:00')} Alarm`;

  const box = document.getElementById('sevenDayCourtPreview');
  if (!box) return;

  const daysIso = getNext7CalendarDaysIso();
  const rangeSub = document.getElementById('sevenDayRangeSub');
  if (rangeSub) rangeSub.textContent = `${niceDate(daysIso[0])}  →  ${niceDate(daysIso[daysIso.length - 1])}`;

  let totalUpcoming = 0;
  const blocksHtml = daysIso.map((iso, dayIdx) => {
    const isTomorrow = (dayIdx === 0);
    const dayCases = tasks
      .filter(t => t.status === 'pending' && t.type === 'court' && t.date === iso)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    totalUpcoming += dayCases.length;
    const hInfo = getHolidayInfo(iso);
    const isHol = Boolean(hInfo && hInfo.isHoliday);

    const statusBadge = dayCases.length
      ? `<span class="pill-tag saved">${isTomorrow ? 'कल • ' : ''}${dayCases.length} मुकदमे</span>`
      : (isHol ? `<span class="pill-tag red">अवकाश</span>` : `<span class="pill-tag" style="opacity:0.7;">0 केस</span>`);

    const bodyHtml = dayCases.length
      ? dayCases.map(c => {
          const st = getCaseParchiDispatchStats(c);
          const allDone = st.withPhoneCnt > 0 && st.sentCnt >= st.withPhoneCnt;
          const parchiLbl = allDone ? '✔ पर्ची Sent' : (st.withPhoneCnt > 1 ? `WA पर्ची (${st.sentCnt}/${st.withPhoneCnt})` : 'WA पर्ची');
          return `<div class="day-mini-case" style="flex-wrap:wrap;">
            <div style="min-width:160px; flex:1; cursor:pointer;" onclick="focusSingleCaseInDiary(${c.id})">
              <div style="font-weight:800; font-size:0.91rem; color:var(--text-strong);">${c.caseNo ? `<span class="intl-caseno-tag" style="margin-right:5px;">${escapeHtml(c.caseNo)}</span>` : ''}${escapeHtml(c.title)}</div>
              <div style="font-size:0.77rem; color:var(--muted); margin-top:2px;">${(() => { const _sc = c.section ? convertLegalSectionsSerial(c.section) : null; return [c.court, c.section ? 'u/s ' + c.section + (_sc ? ' (⇄ ' + _sc.compactBadge + ')' : '') : '', c.stage, formatTime12(c.time || '10:30')].filter(Boolean).map(escapeHtml).join(' • '); })()}</div>
            </div>
            <div style="display:flex; gap:5px; flex-shrink:0; align-items:center;">
              ${hasPerm('act_share_portal') ? `<button type="button" class="btn ${allDone ? 'btn-soft' : (isTomorrow ? 'btn-parchi-glow' : 'btn-wa')} btn-sm" style="padding:5px 10px; min-height:32px; font-size:0.75rem;" onclick="openPeshiParchiModal(${c.id})">🎫 ${parchiLbl}</button>` : ''}
              ${hasPerm('act_update_date') ? `<button class="btn btn-soft btn-sm" style="padding:4px 8px; min-height:32px; font-size:0.73rem;" onclick="openNextDateModal(${c.id})">Date</button>` : ''}
            </div>
          </div>`;
        }).join('')
      : `<div style="font-size:0.8rem; color:var(--muted); display:flex; justify-content:space-between; align-items:center;">
          <span>${isHol ? escapeHtml(hInfo.reason) : 'इस तिथि पर कोई पेशी दर्ज नहीं'}</span>
          ${(!isHol && hasPerm('act_add_case')) ? `<button class="btn btn-soft btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.73rem;" onclick="openAddTaskModal('court','${iso}')">+ Add</button>` : ''}
        </div>`;

    return `<div class="day-group-block ${isTomorrow ? 'tmrw-day-block' : ''}">
      <div class="day-group-hdr">
        <span>${isTomorrow ? '⚡ कल की पेशी: ' : ''}${niceHindiFullDate(iso)}</span>
        ${statusBadge}
      </div>
      <div class="day-group-body">${bodyHtml}</div>
    </div>`;
  }).join('');

  box.innerHTML = totalUpcoming > 0
    ? blocksHtml
    : `<div class="sub-note" style="margin-bottom:10px;">आने वाले 7 दिनों में अभी कोई पेशी दर्ज नहीं है — किसी भी तिथि पर सीधे "+ Add" से मुकदमा जोड़ें:</div>` + blocksHtml;
}

function open7DayViewModal() {
  const daysIso = [todayStr(0), ...getNext7CalendarDaysIso()];
  const today = todayStr(0);
  document.getElementById('sevenDayFullViewBody').innerHTML = daysIso.map((iso, idx) => {
    const dayCases = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === iso).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    const hInfo = getHolidayInfo(iso);
    const dayTag = iso === today ? '<span class="pill-tag saved">आज (TODAY)</span>' : (hInfo && hInfo.isHoliday ? '<span class="pill-tag red">Holiday</span>' : `<span class="pill-tag">Day +${idx}</span>`);
    const listHtml = dayCases.length ? dayCases.map(c => `<div style="padding:9px 0; border-top:1px dashed var(--border);"><b>${escapeHtml(c.title)}</b> ${c.court ? '<span class="meta-pill court-pill" style="margin-left:4px;">' + escapeHtml(c.court) + '</span>' : ''}<br><span style="font-size:0.84rem; color:var(--muted);">${formatTime12(c.time || '10:30')}${c.section ? ' • u/s ' + escapeHtml(c.section) : ''}${c.stage ? ' • Stage: ' + escapeHtml(c.stage) : ''}</span><div style="margin-top:7px; display:flex; gap:7px; flex-wrap:wrap;">${buildWaButton(c, 'WhatsApp')}<button class="btn btn-soft btn-sm" onclick="closeModal('sevenDayViewModal'); openNextDateModal(${c.id})">${SVG.cal} Next Date</button></div></div>`).join('') : `<div style="font-size:0.85rem; color:var(--muted); display:flex; justify-content:space-between; align-items:center;"><span>${hInfo && hInfo.isHoliday ? escapeHtml(hInfo.reason) : 'No hearing listed'}</span><button class="btn btn-soft btn-sm" onclick="closeModal('sevenDayViewModal'); openAddTaskModal('court','${iso}')">+ Add</button></div>`;
    return `<div class="day-row-block"><div class="day-row-head"><b>${niceHindiFullDate(iso)}</b>${dayTag}</div>${listHtml}</div>`;
  }).join('');
  openModal('sevenDayViewModal');
}

function getCourtListPlainText() {
  const daysIso = [todayStr(0), ...getNext7CalendarDaysIso()];
  const lines = [];
  for (const iso of daysIso) {
    const dc = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === iso);
    if (!dc.length) continue;
    lines.push(`*${niceHindiFullDate(iso)}:*`);
    dc.forEach((c, i) => lines.push(`  ${i + 1}. ${c.title}${c.court ? ' (' + c.court + ')' : ''}${c.section ? ' • u/s ' + c.section : ''}${c.stage ? ' • ' + c.stage : ''}`));
  }
  if (!lines.length) return 'आने वाले 7 दिनों में कोई कोर्ट पेशी दर्ज नहीं है।';
  return `*आगामी 7 दिनों की तिथिवार कोर्ट सूची*\n_Creation Of Rajvardhan And Associates_\n\n` + lines.join('\n');
}
function shareCourtListWhatsApp() { window.open(`https://wa.me/?text=${encodeURIComponent(getCourtListPlainText())}`, '_blank'); }

function getAccountTotals() {
  const feeRec = feeLedger.reduce((s, f) => s + Number(f.receivedFee || 0), 0);
  const feeDue = feeLedger.reduce((s, f) => s + Math.max(0, Number(f.totalFee || 0) - Number(f.receivedFee || 0)), 0);
  const expDue = expenseLedger.filter(e => e.status === 'due').reduce((s, e) => s + Number(e.amount || 0), 0);
  const expRec = expenseLedger.filter(e => e.status === 'paid').reduce((s, e) => s + Number(e.amount || 0), 0);
  return { feeRec, feeDue, expDue, expRec, grandDue: feeDue + expDue };
}

function renderDashboard() {
  const today = todayStr(0);
  const todayCourtCnt = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === today).length;
  const demandCnt = tasks.filter(isDateUpdatePending).length;

  const kToday = document.getElementById('kpiTodayCount');
  if (kToday) kToday.textContent = String(todayCourtCnt);
  const kSub = document.getElementById('kpiOverdueSub');
  if (kSub) {
    kSub.textContent = demandCnt > 0 ? `${demandCnt} तारीख भरना बाकी` : 'सभी तारीखें अपडेटेड';
    kSub.style.color = demandCnt > 0 ? 'var(--danger)' : 'var(--ok)';
  }

  const ov = getClientStatsOverview();
  const totalPerm = getAllUnifiedPermanentEvents().length;
  const kInst = document.getElementById('kpiStatsInstalled');
  if (kInst) kInst.textContent = `${totalPerm}`;
  const kViewsSub = document.getElementById('kpiStatsViewsSub');
  if (kViewsSub) kViewsSub.textContent = `${ov.installedCases} इंस्टॉल • ${associates.length} सहयोगी • लाइव देखें`;

  const hInfo = getHolidayInfo(today);
  document.getElementById('todayCourtStatusBox').innerHTML = (hInfo && hInfo.isHoliday) ? `<div class="alert-box alert-violet"><b>आज (${niceHindiFullDate(today)}):</b> ${escapeHtml(hInfo.reason)}</div>` : '';

  renderTodayCauseList();

  const habitsEl = document.getElementById('dailyHabitsList'), now = new Date();
  const dailyItems = tasks.filter(t => t.status === 'pending' && (t.type === 'medicine' || t.repeat !== 'once') && isTaskDueOnDate(t, now));
  habitsEl.innerHTML = dailyItems.length ? dailyItems.map(t => `<button class="habit-pill ${t.lastCompletedDate === today ? 'done' : ''}" onclick="toggleDailyHabit(${t.id})">${t.lastCompletedDate === today ? SVG.check : SVG.clock} ${escapeHtml(t.title)} (${formatTime12(t.time)})</button>`).join('') : `<span style="font-size:0.86rem; color:var(--muted);">No daily reminders yet. Tap "+ Add".</span>`;
}
function toggleDailyHabit(id) { hapticTap(10); const t = tasks.find(x => x.id === id); if (!t) return; const today = todayStr(0); t.lastCompletedDate = (t.lastCompletedDate === today) ? null : today; storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDiary(); syncRemindersToSW(); autoSyncToCloud(); }

function openAddTaskModal(defaultType = 'court', presetDate = null) {
  if (!requirePerm('act_add_case')) return;
  document.getElementById('tType').value = defaultType;
  document.getElementById('tRepeat').value = defaultType === 'medicine' ? 'daily' : 'once';
  document.getElementById('tDate').value = presetDate || todayStr(0);
  document.getElementById('tDateHolidayWarn').innerHTML = '';
  populatePartyContactsContainer('addPartyContactsList', []);
  refreshSmartDatalists();
  syncSmartTypingBadges();
  onTypeChange(); render7WorkingDayChips('next7WorkdaysChips', 'tDate', 'tDateHolidayWarn');
  updateLiveSectionConvPreview('tSection', 'tSectionConvPreview');
  openModal('addTaskModal');
}
function onTypeChange() { const isC = document.getElementById('tType').value === 'court'; document.getElementById('courtExtraFields').style.display = isC ? 'block' : 'none'; const fEx = document.getElementById('courtFeeExtraAdd'); if (fEx) fEx.style.display = isC ? 'block' : 'none'; }

async function addTaskFromForm() {
  if (!requirePerm('act_add_case')) return;
  const title = document.getElementById('tTitle').value.trim(); if (!title) { showToast('Enter title.'); return; }
  hapticTap(15); const perm = await ensureNotificationPermission(false);
  const dateVal = document.getElementById('tDate').value || todayStr(0), stageVal = document.getElementById('tStage').value.trim(), timeVal = document.getElementById('tTime').value || '10:00';
  const newId = Date.now();
  const initOrdSum = (document.getElementById('tOrderSummary')?.value || '').trim();
  const initFeeTotal = Number(document.getElementById('tFeeTotal')?.value || 0);
  const initFeePaid = Number(document.getElementById('tFeePaid')?.value || 0);
  const extraContacts = readPartyContactsFromContainer('addPartyContactsList');
  const mergedCoStr = mergeCoPartiesWithContacts((document.getElementById('tCoParties')?.value || '').trim(), extraContacts);
  const newObj = { id: newId, type: document.getElementById('tType').value, repeat: document.getElementById('tRepeat').value, title, court: document.getElementById('tCourt').value.trim(), caseNo: document.getElementById('tCaseNo').value.trim(), section: document.getElementById('tSection').value.trim(), policeStation: (document.getElementById('tPoliceStation')?.value || '').trim(), crimeNo: (document.getElementById('tCrimeNo')?.value || '').trim(), stage: stageVal, coParties: mergedCoStr, coPartyContacts: extraContacts, oppName: document.getElementById('tOppName').value.trim(), oppPhone: document.getElementById('tOppPhone').value.trim(), oppChamber: (document.getElementById('tOppChamber')?.value || '').trim(), lastOrderSummary: initOrdSum, date: dateVal, time: timeVal, person: document.getElementById('tPerson').value.trim(), phone: document.getElementById('tPhone').value.trim(), status: 'pending', lastCompletedDate: null, officialMessages: [], history: [{ date: dateVal, stage: stageVal || 'Initial Entry', orderSummary: initOrdSum }] };
  ensureCaseSecurityKeys(newObj);
  tasks.push(newObj);
  storeSet('sarthi_v3_tasks', tasks);
  if (newObj.type === 'court' && (initFeeTotal > 0 || initFeePaid > 0)) {
    const fTot = initFeeTotal > 0 ? initFeeTotal : initFeePaid;
    feeLedger.unshift({ id: Date.now() + 1, caseId: newId, client: title, miscDetail: '', phone: newObj.phone || '', totalFee: fTot, receivedFee: initFeePaid, date: todayStr(0), mode: 'Cash', note: 'Initial Case Fee', payments: initFeePaid > 0 ? [{ date: todayStr(0), amt: initFeePaid, mode: 'Cash', note: 'Initial Payment' }] : [] });
    storeSet('asr_v5_fees', feeLedger);
  }
  ['tTitle', 'tCourt', 'tCaseNo', 'tSection', 'tPoliceStation', 'tCrimeNo', 'tStage', 'tCoParties', 'tOppName', 'tOppPhone', 'tOppChamber', 'tPerson', 'tPhone', 'tFeeTotal', 'tFeePaid', 'tOrderSummary'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  connectAdvocateLiveInboxStream();
  closeModal('addTaskModal');
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); refreshClientDropdowns();
  await syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_add_case', 'add_task', { taskObj: newObj, initFeeTotal, initFeePaid }, `नया केस दर्ज किया: ${newObj.title}`); }
  else { recordPrincipalAudit('case', `नया केस / रिमाइंडर जोड़ा: ${newObj.title} (${niceDate(dateVal)})`, newId, newObj.title); autoSyncToCloud(newId); }
  showToast(perm === 'granted' ? `Saved! Notification set for ${formatTime12(timeVal)}.` : 'Saved to Diary!');
}
function openEditTaskModal(id) {
  if (!requirePerm('act_edit_case')) return;
  const t = tasks.find(x => x.id === id); if (!t) return; editTaskId = id;
  document.getElementById('edTitle').value = t.title || ''; document.getElementById('edDate').value = t.date || todayStr(0); document.getElementById('edTime').value = t.time || '10:30';
  document.getElementById('edCourt').value = t.court || ''; document.getElementById('edCaseNo').value = t.caseNo || ''; document.getElementById('edSection').value = t.section || ''; document.getElementById('edPoliceStation').value = t.policeStation || ''; document.getElementById('edCrimeNo').value = t.crimeNo || '';
  document.getElementById('edStage').value = t.stage || ''; document.getElementById('edPerson').value = t.person || ''; document.getElementById('edPhone').value = t.phone || '';
  document.getElementById('edCoParties').value = t.coParties || '';
  populatePartyContactsContainer('editPartyContactsList', Array.isArray(t.coPartyContacts) ? t.coPartyContacts : []);
  refreshSmartDatalists();
  syncSmartTypingBadges();
  document.getElementById('edOppName').value = t.oppName || ''; document.getElementById('edOppPhone').value = t.oppPhone || ''; document.getElementById('edOppChamber').value = t.oppChamber || ''; document.getElementById('edOrderSummary').value = t.lastOrderSummary || '';
  checkDateHolidayBanner('edDate', 'edHolidayWarn'); updateLiveSectionConvPreview('edSection', 'edSectionConvPreview'); openModal('editTaskModal');
}
function saveEditTask() {
  if (!requirePerm('act_edit_case')) return;
  const t = tasks.find(x => x.id === editTaskId); if (!t) return;
  hapticTap(12);
  ensureCaseSecurityKeys(t);
  const oldDate = t.date;
  const newEdDate = document.getElementById('edDate').value || t.date;
  t.title = document.getElementById('edTitle').value.trim() || t.title; t.date = newEdDate; t.time = document.getElementById('edTime').value || t.time;
  if (oldDate && newEdDate && oldDate !== newEdDate) {
    t.history = Array.isArray(t.history) ? t.history : [];
    if (!t.history.some(h => h && h.date === oldDate)) t.history.push({ date: oldDate, stage: t.stage || 'Previous Date', orderSummary: t.lastOrderSummary || '' });
    if (!t.history.some(h => h && h.date === newEdDate)) t.history.push({ date: newEdDate, stage: document.getElementById('edStage').value.trim() || 'Date Edited', orderSummary: '' });
  }
  t.court = document.getElementById('edCourt').value.trim(); t.caseNo = document.getElementById('edCaseNo').value.trim(); t.section = document.getElementById('edSection').value.trim(); t.policeStation = document.getElementById('edPoliceStation').value.trim(); t.crimeNo = document.getElementById('edCrimeNo').value.trim();
  t.stage = document.getElementById('edStage').value.trim(); t.person = document.getElementById('edPerson').value.trim(); t.phone = document.getElementById('edPhone').value.trim();
  t.coPartyContacts = readPartyContactsFromContainer('editPartyContactsList');
  t.coParties = mergeCoPartiesWithContacts(document.getElementById('edCoParties').value.trim(), t.coPartyContacts);
  t.oppName = (document.getElementById('edOppName')?.value || '').trim(); t.oppPhone = (document.getElementById('edOppPhone')?.value || '').trim(); t.oppChamber = (document.getElementById('edOppChamber')?.value || '').trim(); t.lastOrderSummary = (document.getElementById('edOrderSummary')?.value || '').trim();
  storeSet('sarthi_v3_tasks', tasks); closeModal('editTaskModal');
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); refreshClientDropdowns();
  syncRemindersToSW();
  const pushEvt = (oldDate !== t.date) ? { type: 'date_update', caseTitle: t.title, date: t.date, stage: t.stage || '', at: new Date().toISOString() } : { type: 'refresh', caseTitle: t.title, at: new Date().toISOString() };
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_edit_case', 'edit_task', { caseId: t.id, patch: { title: t.title, date: t.date, time: t.time, court: t.court, caseNo: t.caseNo, section: t.section, policeStation: t.policeStation, crimeNo: t.crimeNo, stage: t.stage, person: t.person, phone: t.phone, coParties: t.coParties, coPartyContacts: t.coPartyContacts, oppName: t.oppName, oppPhone: t.oppPhone, oppChamber: t.oppChamber, lastOrderSummary: t.lastOrderSummary } }, `केस एडिट किया: ${t.title}`); }
  else { recordPrincipalAudit('case', `केस एडिट किया: ${t.title} (${niceDate(t.date)})`, t.id, t.title); autoSyncToCloud(t.id, null, pushEvt); }
  showToast('केस विवरण व धारा अपडेट + लाइव सिंक!');
}
function openNextDateModal(id) {
  if (!requirePerm('act_update_date')) return;
  const t = tasks.find(x => x.id === id); if (!t) return; modalTaskId = id;
  document.getElementById('modalCaseTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}`;
  document.getElementById('modalStage').value = '';
  const osEl = document.getElementById('modalOrderSummary'); if (osEl) osEl.value = '';
  document.getElementById('modalSection').value = t.section || '';
  document.getElementById('modalPoliceStation').value = t.policeStation || '';
  document.getElementById('modalCrimeNo').value = t.crimeNo || '';
  document.getElementById('modalCustomDate').value = getNext7WorkingDays(todayStr(0), false)[0].iso;
  document.getElementById('modalHolidayWarn').innerHTML = '';
  render7WorkingDayChips('modal7Workdays', 'modalCustomDate', 'modalHolidayWarn'); updateLiveSectionConvPreview('modalSection', 'modalSectionConvPreview'); openModal('nextDateModal');
}
function confirmNextDate() {
  if (!requirePerm('act_update_date')) return;
  const t = tasks.find(x => x.id === modalTaskId); if (!t) return;
  const nd = document.getElementById('modalCustomDate').value; if (!nd) return;
  hapticTap(15);
  ensureCaseSecurityKeys(t);
  const note = document.getElementById('modalStage').value.trim();
  const sec = document.getElementById('modalSection').value.trim();
  const ps = document.getElementById('modalPoliceStation').value.trim();
  const cr = document.getElementById('modalCrimeNo').value.trim();
  const ordSum = (document.getElementById('modalOrderSummary')?.value || '').trim();
  t.history = Array.isArray(t.history) ? t.history : [];
  if (t.date && !t.history.some(h => h && h.date === t.date)) {
    t.history.push({ date: t.date, stage: t.stage || 'Previous Hearing', orderSummary: ordSum || t.lastOrderSummary || '' });
  } else if (t.date && ordSum) {
    const prevH = t.history.find(h => h && h.date === t.date);
    if (prevH && !prevH.orderSummary) prevH.orderSummary = ordSum;
  }
  t.history.push({ date: nd, stage: note || 'Next Date Fixed', orderSummary: ordSum });
  if (ordSum) t.lastOrderSummary = ordSum;
  t.date = nd; if (note) t.stage = note; if (sec) t.section = sec; if (ps) t.policeStation = ps; if (cr) t.crimeNo = cr; t.status = 'pending';
  storeSet('sarthi_v3_tasks', tasks); closeModal('nextDateModal');
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview();
  syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_update_date', 'update_date', { caseId: t.id, date: nd, stage: note, section: sec, policeStation: ps, crimeNo: cr, orderSummary: ordSum }, `${t.title} की अगली तारीख ${niceDate(nd)} चढ़ाई`); }
  else { recordPrincipalAudit('case', `अगली तारीख चढ़ाई: ${t.title} → ${niceDate(nd)}${note ? ' (' + note + ')' : ''}`, t.id, t.title); autoSyncToCloud(t.id, null, { type: 'date_update', caseTitle: t.title, date: nd, stage: t.stage || '', at: new Date().toISOString() }); }
  showToast(isCloudConfigured() ? 'अगली तारीख अपडेट + क्लाइंट फोन पर लाइव नोटिफिकेशन भेजा गया!' : 'अगली तारीख अपडेट हो गई!');
  const autoParchi = document.getElementById('modalAutoOpenParchi');
  if (autoParchi && autoParchi.checked && t.type === 'court' && hasPerm('act_share_portal')) {
    setTimeout(() => openPeshiParchiModal(t.id), 180);
  }
}
function markDone(id) {
  if (!requirePerm('act_edit_case')) return; hapticTap(10); const t = tasks.find(x => x.id === id); if (!t) return; if (t.repeat !== 'once') t.lastCompletedDate = todayStr(0); else { t.status = 'done'; t.completedMonth = todayStr(0).slice(0, 7); } storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_edit_case', 'task_status', { caseId: id, status: t.status, lastCompletedDate: t.lastCompletedDate }, `${t.title} को Done मार्क किया`); }
  else { recordPrincipalAudit('case', `केस पूर्ण (Done) मार्क किया: ${t.title}`, id, t.title); autoSyncToCloud(id); }
}
function openDisposeCaseModal(id) {
  if (!requirePerm('act_edit_case')) return;
  const t = tasks.find(x => x.id === Number(id)); if (!t) return;
  hapticTap(10);
  disposingCaseId = t.id;
  document.getElementById('dispCaseTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}${t.caseNo ? ' • ' + t.caseNo : ''}`;
  document.getElementById('dispDate').value = t.disposalDate || todayStr(0);
  document.getElementById('dispType').value = t.disposalType || 'Acquitted (दोषमुक्त / बरी)';
  document.getElementById('dispNotes').value = t.disposalNotes || '';
  openModal('disposeCaseModal');
}

function confirmCaseDisposal() {
  if (!requirePerm('act_edit_case')) return;
  const t = tasks.find(x => x.id === Number(disposingCaseId)); if (!t) return;
  const dDate = document.getElementById('dispDate').value || todayStr(0);
  const dType = document.getElementById('dispType').value || 'Disposed';
  const dNotes = document.getElementById('dispNotes').value.trim();
  hapticTap(16);
  ensureCaseSecurityKeys(t);
  t.status = 'disposed';
  t.disposed = true;
  t.disposalDate = dDate;
  t.disposalType = dType;
  t.disposalNotes = dNotes;
  t.completedMonth = dDate.slice(0, 7);
  t.stage = `Disposed: ${dType}`;
  if (dNotes) t.lastOrderSummary = dNotes;
  t.history = t.history || [];
  t.history.push({ date: dDate, stage: `⚖️ Case Disposed (${dType})`, orderSummary: dNotes });
  storeSet('sarthi_v3_tasks', tasks);
  closeModal('disposeCaseModal');
  renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary();
  syncRemindersToSW();
  const pushEvt = { type: 'date_update', caseTitle: t.title, date: dDate, stage: `⚖️ मुकदमा निस्तारित (${dType})`, at: new Date().toISOString() };
  if (isSharedAssociateMode()) {
    sendAssociateActionToPrincipal('act_edit_case', 'edit_task', { caseId: t.id, patch: { status: 'disposed', disposed: true, disposalDate: dDate, disposalType: dType, disposalNotes: dNotes, stage: t.stage, lastOrderSummary: t.lastOrderSummary } }, `मुकदमा डिस्पोज़ किया: ${t.title} (${dType})`);
  } else {
    recordPrincipalAudit('case', `⚖️ मुकदमा डिस्पोज़ किया: ${t.title} — ${dType} (${niceDate(dDate)})`, t.id, t.title);
    autoSyncToCloud(t.id, null, pushEvt);
  }
  showToast(`⚖️ ${t.title} डिस्पोज़ हो गया व क्लाइंट पोर्टल सिंक हो गया!`);
}

function restoreTask(id) {
  if (!requirePerm('act_edit_case')) return; const t = tasks.find(x => x.id === id); if (!t) return; t.status = 'pending'; t.disposed = false; t.lastCompletedDate = null; storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_edit_case', 'task_status', { caseId: id, status: 'pending', lastCompletedDate: null }, `${t.title} को Restore किया`); }
  else { recordPrincipalAudit('case', `केस पुनः सक्रिय (Restore) किया: ${t.title}`, id, t.title); autoSyncToCloud(id); }
}
function deleteTask(id) {
  if (!requirePerm('act_delete_case')) return; if (!confirm('क्या आप इसे डिलीट करना चाहते हैं? (यह 30-दिन के Recycle Bin में सुरक्षित रहेगा)')) return; const rm = tasks.find(x => x.id === id); if (rm) softDeleteToTrash('task', rm); tasks = tasks.filter(x => x.id !== id); storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); refreshClientDropdowns(); syncRemindersToSW();
  if (isSharedAssociateMode() && rm) { sendAssociateActionToPrincipal('act_delete_case', 'delete_task', { caseId: id }, `केस डिलीट किया: ${rm.title}`); }
  else { if (rm) recordPrincipalAudit('case', `केस Trash में भेजा: ${rm.title}`, id, rm.title); autoSyncToCloud(); }
}
function toggleMorePanel(id) { const el = document.getElementById('more_' + id); if (el) el.classList.toggle('open'); }
function toggleHistory(id) { const el = document.getElementById('hist_' + id); if (el) el.classList.toggle('open'); }
function filterDiary(f, btn) { hapticTap(8); diaryFilter = f; document.querySelectorAll('#diaryFilterChips .chip').forEach(c => c.classList.remove('active-filter')); if (btn) btn.classList.add('active-filter'); renderDiary(); }

function openECourtsCNR(caseNo) {
  const clean = String(caseNo || '').replace(/\s+/g, '').trim();
  if (clean && navigator.clipboard) navigator.clipboard.writeText(clean).catch(() => {});
  showToast(clean ? `Copied "${clean}"! Paste in eCourts.` : 'Opening eCourts...');
  window.open('https://services.ecourts.gov.in/ecourtindia_v6/', '_blank', 'noopener');
}
async function openCaseDocsModal(caseId) {
  if (!requirePerm('view_files_notes')) return; const t = tasks.find(x => x.id === caseId); if (!t) return; activeCaseDocsId = caseId; document.getElementById('caseDocsTitle').textContent = t.title; document.getElementById('caseDocUpload').value = ''; await renderCaseDocsList(); openModal('caseDocsModal'); }
async function saveCaseDocOffline(ev) {
  if (!requirePerm('act_manage_files')) return; const file = ev.target.files[0]; if (!file || !activeCaseDocsId) return; const ok = await dbPut('case_docs', { docId: `${activeCaseDocsId}_${Date.now()}`, caseId: activeCaseDocsId, name: file.name, type: file.type, date: todayStr(0), blob: file }); ev.target.value = ''; if (ok) { showToast('Saved offline!'); renderCaseDocsList(); } }
async function renderCaseDocsList() { const mine = (await dbGetAll('case_docs')).filter(d => d.caseId === activeCaseDocsId); document.getElementById('caseDocsList').innerHTML = mine.length ? mine.map(d => `<div class="item-card" style="padding:12px;"><div class="item-title" style="font-size:0.92rem;">${escapeHtml(d.name)}</div><div class="item-actions"><button class="btn btn-primary btn-sm" onclick="openStoredBlob('case_docs','${d.docId}')">Open</button>${hasPerm('act_manage_files') ? `<button class="btn btn-soft btn-sm" onclick="deleteCaseDoc('${d.docId}')">${SVG.trash}</button>` : ''}</div></div>`).join('') : '<p class="sub-note">No files attached yet.</p>'; }
async function deleteCaseDoc(docId) {
  if (!requirePerm('act_manage_files')) return;
  if (!confirm('क्या आप इस दस्तावेज़ को डिलीट करना चाहते हैं?')) return; await dbDelete('case_docs', docId); renderCaseDocsList(); }
async function openStoredBlob(s, k) { const rec = await dbGet(s, k); if (!rec || !rec.blob) { showToast('File not found.'); return; } window.open(URL.createObjectURL(rec.blob), '_blank'); }

function renderDiary() {
  const list = document.getElementById('diaryList'), focusBanner = document.getElementById('diaryFocusBanner');
  const pill = document.getElementById('diarySearchCountPill');
  document.getElementById('diaryViewListBtn')?.classList.toggle('active', diaryViewMode !== 'cards');
  document.getElementById('diaryViewFullBtn')?.classList.toggle('active', diaryViewMode === 'cards');

  let items = [];
  if (focusedCaseId) {
    items = tasks.filter(t => t.id === focusedCaseId);
    if (pill) pill.classList.remove('show');
    if (focusBanner) {
      focusBanner.innerHTML = `<div class="focus-filter-banner"><span>केवल चयनित मुकदमा खुला है</span><button type="button" class="btn btn-primary btn-sm" style="min-height:30px; padding:4px 10px; font-size:0.75rem;" onclick="clearDiaryFocus()">सभी केस देखें</button></div>`;
    }
  } else if (diarySearchQuery) {
    items = tasks.map(t => ({ t, s: scoreTaskSearch(t, diarySearchQuery) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.t);
    if (pill) { pill.textContent = `${items.length} मिले`; pill.classList.add('show'); }
    if (focusBanner) {
      focusBanner.innerHTML = `<div class="focus-filter-banner"><span>तुरंत सर्च "<b>${escapeHtml(diarySearchQuery)}</b>" — ${items.length} सटीक परिणाम</span><button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:4px 10px; font-size:0.75rem;" onclick="clearDiarySearch()">हटाएँ</button></div>`;
    }
  } else {
    if (pill) pill.classList.remove('show');
    if (focusBanner) focusBanner.innerHTML = '';
    if (diaryFilter === 'disposed') items = tasks.filter(t => t.status === 'disposed' || t.disposed);
    else if (diaryFilter === 'done') items = tasks.filter(t => t.status === 'done');
    else items = tasks.filter(t => t.status === 'pending');
    if (diaryFilter === 'demand') items = items.filter(isDateUpdatePending);
    if (diaryFilter === 'court') items = items.filter(t => t.type === 'court');
    if (diaryFilter === 'recurring') items = items.filter(t => t.repeat !== 'once');
    items.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  }

  if (!items.length) { list.innerHTML = '<p class="sub-note">इस खोज / फ़िल्टर में कोई मुकदमा नहीं मिला।</p>'; return; }

  if (diaryViewMode === 'cards') {
    list.innerHTML = `<div class="intl-case-list">${items.map(t => buildInternationalCaseRowHtml(t, { forceOpen: Boolean(focusedCaseId), highlightQuery: diarySearchQuery, idPrefix: 'dy' })).join('')}</div>`;
  } else {
    list.innerHTML = buildCompactCaseTableHtml(items, { forceOpenSingle: Boolean(focusedCaseId), highlightQuery: diarySearchQuery, preserveOrder: Boolean(diarySearchQuery), idPrefix: 'dy' });
  }
}

// ==================== 14. DIRECTORY & 3D 180° FLIP DOUBLE-SIDED VISITING CARDS ====================
function openDirectoryModal() {
  if (!requirePerm('view_directory')) return; renderDirectory(); openModal('directoryModal'); }
function addDirContact() {
  if (!requirePrincipalOnly()) return;
  const name = document.getElementById('dirName').value.trim(), role = document.getElementById('dirRole').value, phone = document.getElementById('dirPhone').value.trim();
  if (!name || !phone) { showToast('Enter Name & Phone.'); return; }
  chamberDirectory.unshift({ id: Date.now(), name, role, phone }); storeSet('asr_v7_directory', chamberDirectory);
  document.getElementById('dirName').value = ''; document.getElementById('dirPhone').value = '';
  renderDirectory(); refreshClientDropdowns(); autoSyncToCloud(); showToast('Contact saved!');
}
function deleteDirContact(id) {
  if (!requirePrincipalOnly()) return;
  if (!confirm('क्या आप इस संपर्क को डिलीट करना चाहते हैं?')) return; chamberDirectory = chamberDirectory.filter(c => c.id !== id); storeSet('asr_v7_directory', chamberDirectory); renderDirectory(); autoSyncToCloud(); }
function renderDirectory() {
  const q = (document.getElementById('dirSearchInput').value || '').trim().toLowerCase();
  const autoList = [], seen = new Set(chamberDirectory.map(c => cleanPhone(c.phone)));
  tasks.forEach(t => {
    if (t.person && t.phone && !seen.has(cleanPhone(t.phone))) { seen.add(cleanPhone(t.phone)); autoList.push({ id: 'ac_' + t.id, name: t.person, role: 'Client', phone: t.phone, isAuto: true }); }
    if (t.oppName && t.oppPhone && !seen.has(cleanPhone(t.oppPhone))) { seen.add(cleanPhone(t.oppPhone)); autoList.push({ id: 'ao_' + t.id, name: t.oppName, role: 'Opp. Counsel', phone: t.oppPhone, isAuto: true }); }
  });
  const combined = [...chamberDirectory, ...autoList].filter(c => !q || `${c.name} ${c.role} ${c.phone}`.toLowerCase().includes(q));
  document.getElementById('directoryListBox').innerHTML = combined.length ? combined.map(c => `<div class="item-card" style="padding:13px;"><div style="display:flex; justify-content:space-between; align-items:center;"><b>${escapeHtml(c.name)}</b><span class="pill-tag">${escapeHtml(c.role)}</span></div>${hasPerm('view_client_phones') ? `<div class="item-meta" style="margin:5px 0 8px;">${SVG.phone} ${escapeHtml(c.phone)}</div><div class="item-actions" style="border-top:none; padding-top:0; margin-top:4px;"><a class="btn btn-primary btn-sm" href="tel:${c.phone}">${SVG.phone} Call</a><a class="btn btn-wa btn-sm" href="https://wa.me/${cleanPhone(c.phone)}" target="_blank">${SVG.wa} WhatsApp</a>${(!c.isAuto && !isSharedAssociateMode()) ? `<button class="btn btn-soft btn-sm" onclick="deleteDirContact(${c.id})">${SVG.trash}</button>` : ''}</div>` : `<div class="item-meta" style="margin:5px 0 0;">(मोबाइल नंबर प्रतिबंधित)</div>`}</div>`).join('') : '<p class="sub-note">No contacts yet.</p>';
}

let activeVcDesign = Number(settings.vcDesign || 1);
function openVisitingCardModal() {
  hapticTap(10);
  document.getElementById('vcStage').classList.remove('flipped');
  selectVisitingCard(activeVcDesign || 1);
  openModal('visitingCardModal');
}
function flipVisitingCard() {
  hapticTap(14);
  document.getElementById('vcStage').classList.toggle('flipped');
}
function selectVisitingCard(num) {
  hapticTap(8);
  activeVcDesign = num; settings.vcDesign = num; storeSet('sarthi_v3_settings', settings);
  document.querySelectorAll('#vcSwitcher .vc-tab').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-vc')) === num));
  renderVisitingCardPreview();
}
function renderVisitingCardPreview() {
  const adv = settings.vcAdvName || 'Adv. Ankur S. Rajvardhan';
  const role = settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law';
  const addr = settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath';
  const phone = settings.vcPhone || '';
  const box = document.getElementById('visitingCardPreview');

  let frontInner = '';
  if (activeVcDesign === 1) {
    frontInner = `<div class="vc-top"><span class="vc-firm">Rajvardhan &amp; Associates</span><span class="vc-monogram">ASR</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else if (activeVcDesign === 2) {
    frontInner = `<div class="vc-top"><span class="vc-firm">Rajvardhan And Associates</span><span class="vc-monogram">EST. LAW</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div class="vc-contact-box"><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else if (activeVcDesign === 3) {
    frontInner = `<div class="vc-top"><span class="vc-monogram">ASR</span><span class="vc-firm">Rajvardhan<br>&amp; Associates</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else {
    frontInner = `<div class="vc-top"><span class="vc-monogram">ASR</span><span class="vc-firm">Rajvardhan And Associates</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  }

  const backInner = `<div class="vc-back-layout">
    <div style="flex:1; min-width:0;">
      <div class="vc-firm" style="margin-bottom:6px;">Scan to Save Contact</div>
      <div style="font-weight:800; font-size:1.05rem; margin-bottom:6px;">${escapeHtml(adv)}</div>
      <div class="vc-row">${SVG.court} <span>Criminal Defense • Civil Litigation • Revenue &amp; Property Law</span></div>
      ${settings.vcUpi ? `<div class="vc-row">${SVG.wallet} <span>UPI: ${escapeHtml(settings.vcUpi)}</span></div>` : ''}
    </div>
    <div class="vc-qr-box" id="vcBackQr"></div>
  </div>`;

  box.innerHTML = `
    <div class="vc-face vc-front"><div class="vc-card vc-${activeVcDesign}"><div class="vc-glare"></div>${frontInner}</div></div>
    <div class="vc-face vc-back"><div class="vc-card vc-${activeVcDesign}">${backInner}</div></div>`;

  // Scannable vCard 3.0 QR on the back of every 3D Visiting Card!
  const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${adv}\nORG:Rajvardhan And Associates\nTITLE:${role}\n${phone ? `TEL;TYPE=CELL:${phone}\n` : ''}ADR;TYPE=WORK:;;${addr};;;;\nEND:VCARD`;
  renderQrInto(document.getElementById('vcBackQr'), vcard);
}

function shareVisitingCardWA() {
  const txt = `*${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'}*\n_${settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law'}_\n*Rajvardhan And Associates*\nAddress: ${settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath'}${settings.vcPhone ? `\nPhone: ${settings.vcPhone}` : ''}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
}
function downloadVisitingCardPNG() {
  const W = 1600, H = 920, c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d'), adv = settings.vcAdvName || 'Adv. Ankur S. Rajvardhan', role = settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law', addr = settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath', phone = settings.vcPhone || '';
  const themes = { 1: { bg1: '#FFFDF8', bg2: '#F6ECDA', border: '#C99A52', accent: '#9A5B13', name: '#1C140E', text: '#3D3127', font: 'Georgia, serif' }, 2: { bg1: '#151412', bg2: '#25211B', border: '#F5B841', accent: '#F5B841', name: '#FFFFFF', text: '#E5DFD3', font: 'Georgia, serif' }, 3: { bg1: '#0A2E26', bg2: '#0F4D3F', border: '#5EEAD4', accent: '#6EE7B7', name: '#FFFFFF', text: '#DCFCE7', font: 'sans-serif' }, 4: { bg1: '#FFFFFF', bg2: '#F8F9FA', border: '#141417', accent: '#C26D0A', name: '#09090B', text: '#3F3F46', font: 'sans-serif' } };
  const st = themes[activeVcDesign] || themes[1], grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, st.bg1); grad.addColorStop(1, st.bg2); ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  if (activeVcDesign === 1) { ctx.strokeStyle = st.border; ctx.lineWidth = 4; ctx.strokeRect(36, 36, W - 72, H - 72); }
  else if (activeVcDesign === 2) { ctx.fillStyle = st.accent; ctx.fillRect(0, 0, 26, H); ctx.fillStyle = 'rgba(245,184,65,0.07)'; ctx.font = 'bold 340px Georgia, serif'; ctx.fillText('ASR', W - 720, H - 60); }
  else if (activeVcDesign === 4) { const bar = ctx.createLinearGradient(0, 0, W, 0); bar.addColorStop(0, '#D97706'); bar.addColorStop(0.5, '#0F766E'); bar.addColorStop(1, '#7048E8'); ctx.fillStyle = bar; ctx.fillRect(0, 0, W, 24); }
  ctx.fillStyle = st.accent; ctx.font = `700 34px ${st.font}`; ctx.fillText('RAJVARDHAN & ASSOCIATES', 96, 150);
  ctx.fillStyle = st.name; ctx.font = `700 78px ${st.font}`; ctx.fillText(adv, 96, 365);
  ctx.fillStyle = st.accent; ctx.font = '600 34px sans-serif'; ctx.fillText(role.toUpperCase(), 96, 435);
  ctx.strokeStyle = st.border; ctx.globalAlpha = 0.35; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(96, 515); ctx.lineTo(W - 96, 515); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.fillStyle = st.text; ctx.font = '500 34px sans-serif'; ctx.fillText('Chamber: ' + addr.slice(0, 72), 96, 610);
  if (phone) ctx.fillText('Contact:  ' + phone, 96, 680);
  ctx.fillStyle = st.accent; ctx.globalAlpha = 0.8; ctx.font = '700 26px sans-serif'; ctx.fillText('ASR SMART JUNIOR  •  CREATION OF RAJVARDHAN AND ASSOCIATES', 96, H - 84);
  const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `Rajvardhan_Visiting_Card_Design_${activeVcDesign}.png`; a.click();
  showToast('HD Visiting Card PNG saved!');
}

// ==================== 15. CLIENT DROPDOWN + MISC + UPI QR STATEMENT ====================
function switchAccountSub(sub, btn) {
  hapticTap(8);
  ['fees', 'expenses', 'income', 'statement'].forEach(s => document.getElementById('acc-sub-' + s).style.display = s === sub ? 'block' : 'none');
  btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active');
  if (sub === 'statement') renderClientStatement();
  if (sub === 'income') renderCashbook();
}
function getClientPhoneLookup() {
  const map = {};
  tasks.forEach(t => { if (t.phone) { if (t.person) map[t.person.toLowerCase()] = t.phone; if (t.title) map[t.title.toLowerCase()] = t.phone; } });
  feeLedger.forEach(f => { if (f.client && f.phone) map[f.client.toLowerCase()] = f.phone; });
  expenseLedger.forEach(e => { if (e.client && e.phone) map[e.client.toLowerCase()] = e.phone; });
  chamberDirectory.forEach(c => { if (c.name && c.phone) map[c.name.toLowerCase()] = c.phone; });
  return map;
}
function getAllSavedClientNames() {
  const names = new Set();
  tasks.forEach(t => { if (t.person && t.person.trim()) names.add(t.person.trim()); if (t.type === 'court' && t.title && t.title.trim()) names.add(t.title.trim()); });
  feeLedger.forEach(f => { if (f.client && f.client !== 'Miscellaneous') names.add(f.client.trim()); });
  expenseLedger.forEach(e => { if (e.client && e.client !== 'Miscellaneous') names.add(e.client.trim()); });
  chamberDirectory.forEach(c => { if (c.role === 'Client' && c.name) names.add(c.name.trim()); });
  return [...names].filter(Boolean).sort((a, b) => a.localeCompare(b));
}
function refreshClientDropdowns() {
  const courtCases = tasks.filter(t => t.type === 'court');
  const arr = getAllSavedClientNames();
  const buildFeeOptions = () =>
    `<option value="">-- Select Exact Case or Client --</option>` +
    (courtCases.length ? `<optgroup label="Court Cases (सीधे क्लाइंट पोर्टल से सिंक)">` + courtCases.map(c => `<option value="CASEID:${c.id}">${escapeHtml(c.title)}${c.person ? ' — ' + escapeHtml(c.person) : ''}</option>`).join('') + `</optgroup>` : '') +
    `<optgroup label="Saved Clients">` + arr.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('') + `</optgroup>` +
    `<option value="__MISC__">Miscellaneous / फुटकर कार्य (प्रार्थना पत्र, नोटिस, सलाह आदि)</option><option value="__NEW__">+ नया क्लाइंट / केस नाम लिखें...</option>`;

  ['feeClientSelect', 'expClientSelect'].forEach(selId => {
    const sel = document.getElementById(selId); if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = buildFeeOptions();
    if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  });
  const stmtSel = document.getElementById('stmtClientSelect');
  if (stmtSel) {
    const prevS = stmtSel.value, stmtNames = [...arr];
    if (feeLedger.some(f => f.client === 'Miscellaneous') || expenseLedger.some(e => e.client === 'Miscellaneous')) stmtNames.push('Miscellaneous');
    stmtSel.innerHTML = `<option value="">-- Select Client / Case --</option>` + stmtNames.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    if (stmtNames.includes(prevS)) stmtSel.value = prevS;
  }
}
function onFeeClientSelectChange() {
  const val = document.getElementById('feeClientSelect').value;
  document.getElementById('feeMiscBox').classList.toggle('open', val === '__MISC__');
  document.getElementById('feeNewClientBox').style.display = val === '__NEW__' ? 'block' : 'none';
  document.getElementById('feePaidLabel').textContent = val === '__MISC__' ? 'Received Fee — प्राप्त फीस (मैन्युअल भरें ₹)' : 'Received Now (प्राप्त फीस ₹)';
  if (val && val.startsWith('CASEID:')) { const c = tasks.find(x => x.id === Number(val.slice(7))); if (c && c.phone) document.getElementById('feePhone').value = c.phone; } else if (val && val !== '__MISC__' && val !== '__NEW__') { const ph = getClientPhoneLookup()[val.toLowerCase()]; if (ph) document.getElementById('feePhone').value = ph; }
}
function onExpClientSelectChange() {
  const val = document.getElementById('expClientSelect').value;
  document.getElementById('expMiscBox').classList.toggle('open', val === '__MISC__');
  document.getElementById('expNewClientBox').style.display = val === '__NEW__' ? 'block' : 'none';
  if (val && val.startsWith('CASEID:')) { const c = tasks.find(x => x.id === Number(val.slice(7))); if (c && c.phone) document.getElementById('expPhone').value = c.phone; } else if (val && val !== '__MISC__' && val !== '__NEW__') { const ph = getClientPhoneLookup()[val.toLowerCase()]; if (ph) document.getElementById('expPhone').value = ph; }
}
function filterAccountClientDropdown(searchInputId, selectId) {
  const q = (document.getElementById(searchInputId)?.value || '').trim().toLowerCase();
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const toks = q ? q.split(/\s+/).filter(Boolean) : [];
  let firstMatchVal = '';
  Array.from(sel.options).forEach(opt => {
    const val = opt.value;
    if (!val || val === '__MISC__' || val === '__NEW__') {
      opt.hidden = false;
      return;
    }
    const hay = `${opt.textContent || ''} ${val}`.toLowerCase();
    const ok = !toks.length || toks.every(tk => hay.includes(tk));
    opt.hidden = !ok;
    if (ok && !firstMatchVal) firstMatchVal = val;
  });
  if (q && firstMatchVal) {
    sel.value = firstMatchVal;
    if (selectId === 'feeClientSelect') onFeeClientSelectChange();
    else if (selectId === 'expClientSelect') onExpClientSelectChange();
    else if (selectId === 'stmtClientSelect') renderClientStatement();
  }
}

function renderAccountsAll() {
  const tot = getAccountTotals();
  const cbIn = cashbook.filter(c => c.type === 'in').reduce((s, c) => s + Number(c.amount || 0), 0);
  const cbOut = cashbook.filter(c => c.type === 'out').reduce((s, c) => s + Number(c.amount || 0), 0);
  const chamberCashNet = (tot.feeRec + cbIn) - cbOut;

  const ccEl = document.getElementById('statChamberCash');
  if (ccEl) ccEl.textContent = `₹${chamberCashNet.toLocaleString('en-IN')}`;
  const ccSub = document.getElementById('statChamberCashSub');
  if (ccSub) ccSub.textContent = `प्राप्त: ₹${(tot.feeRec + cbIn).toLocaleString('en-IN')} • दफ़्तर खर्चा: ₹${cbOut.toLocaleString('en-IN')}`;

  const erEl = document.getElementById('statExpRec');
  if (erEl) erEl.textContent = `₹${tot.expRec.toLocaleString('en-IN')}`;
  const erSub = document.getElementById('statExpSub');
  if (erSub) erSub.textContent = tot.expDue > 0 ? `प्राप्त खर्चा (अन्य बकाया: ₹${tot.expDue.toLocaleString('en-IN')})` : `तिथिवार कुल एक्सपेंस प्राप्त`;

  renderFeeList(); renderExpenseList(); renderCashbook();
}
function openQuickCaseFeeModal(caseId) {
  if (!requirePerm('act_add_fee')) return;
  const t = tasks.find(x => x.id === caseId); if (!t) return;
  hapticTap(10);
  quickCaseFeeId = caseId;
  const sum = getFeeSummaryForCase(t);
  document.getElementById('cfqTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}`;
  document.getElementById('cfqCurrentSummary').innerHTML = `<b>वर्तमान फीस स्थिति:</b> तय ₹${sum.feeTotal.toLocaleString('en-IN')} • जमा <b style="color:var(--ok);">₹${sum.feeRec.toLocaleString('en-IN')}</b> • बकाया <b style="color:var(--danger);">₹${sum.feeDue.toLocaleString('en-IN')}</b>`;
  document.getElementById('cfqTotal').value = sum.feeTotal > 0 ? sum.feeTotal : '';
  document.getElementById('cfqAddPaid').value = '';
  document.getElementById('cfqMode').value = 'UPI';
  document.getElementById('cfqDate').value = todayStr(0);
  document.getElementById('cfqNote').value = '';
  openModal('caseFeeQuickModal');
}

async function saveQuickCaseFee() {
  if (!requirePerm('act_add_fee')) return;
  const t = tasks.find(x => x.id === quickCaseFeeId); if (!t) return;
  const newTotal = Number(document.getElementById('cfqTotal').value || 0);
  const addPaid = Number(document.getElementById('cfqAddPaid').value || 0);
  const mode = document.getElementById('cfqMode').value || 'Cash';
  const dt = document.getElementById('cfqDate').value || todayStr(0);
  const note = document.getElementById('cfqNote').value.trim() || 'Case Fee Update';

  if (newTotal <= 0 && addPaid <= 0) { showToast('तय कुल फीस या प्राप्त राशि भरें।'); return; }
  hapticTap(15);

  const existing = getFeesForCase(t);
  if (existing.length) {
    const primary = existing[0];
    primary.caseId = t.id;
    const otherTotals = existing.slice(1).reduce((s, f) => s + Number(f.totalFee || 0), 0);
    if (newTotal > 0) primary.totalFee = Math.max(0, newTotal - otherTotals);
    if (addPaid > 0) {
      primary.receivedFee = Number(primary.receivedFee || 0) + addPaid;
      primary.payments = primary.payments || [];
      primary.payments.push({ date: dt, amt: addPaid, mode, note });
    }
    if (!primary.phone && t.phone) primary.phone = t.phone;
  } else {
    feeLedger.unshift({
      id: Date.now(),
      caseId: t.id,
      client: t.title,
      miscDetail: '',
      phone: t.phone || '',
      totalFee: newTotal > 0 ? newTotal : addPaid,
      receivedFee: addPaid,
      date: dt,
      mode,
      note,
      payments: addPaid > 0 ? [{ date: dt, amt: addPaid, mode, note }] : []
    });
  }

  storeSet('asr_v5_fees', feeLedger);
  closeModal('caseFeeQuickModal');
  renderAccountsAll(); renderDashboard(); renderDiary(); refreshClientDropdowns();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_add_fee', 'quick_fee', { caseId: t.id, newTotal, addPaid, mode, dt, note }, `${t.title} की फीस अपडेट की (तय ₹${newTotal}, जमा +₹${addPaid})`); showToast('फीस प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!'); }
  else { recordPrincipalAudit('finance', `केस फीस अपडेट की: ${t.title} (तय ₹${newTotal}, आज जमा ₹${addPaid})`, t.id, t.title); await syncFeeUpdateToClients(t.id, t.title, t.phone); }
}

function openEditFeeModal(id) {
  if (!requirePerm('act_edit_fee')) return;
  const f = feeLedger.find(x => x.id === id); if (!f) return;
  hapticTap(10);
  editFeeId = id;
  document.getElementById('edFeeTitle').textContent = f.miscDetail || f.client;
  const sel = document.getElementById('edFeeCaseSelect');
  const courtCases = tasks.filter(x => x.type === 'court');
  sel.innerHTML = `<option value="">-- Name/Phone से ऑटो-लिंक --</option>` +
    courtCases.map(c => `<option value="${c.id}" ${Number(f.caseId) === c.id ? 'selected' : ''}>${escapeHtml(c.title)}${c.person ? ' (' + escapeHtml(c.person) + ')' : ''}</option>`).join('');
  document.getElementById('edFeeTotal').value = Number(f.totalFee || 0);
  document.getElementById('edFeeRec').value = Number(f.receivedFee || 0);
  document.getElementById('edFeeMode').value = f.mode || 'Cash';
  document.getElementById('edFeePhone').value = f.phone || '';
  document.getElementById('edFeeNote').value = f.note || '';
  openModal('editFeeModal');
}

async function saveEditFee() {
  if (!requirePerm('act_edit_fee')) return;
  const f = feeLedger.find(x => x.id === editFeeId); if (!f) return;
  hapticTap(14);
  const oldRec = Number(f.receivedFee || 0);
  const newTotal = Number(document.getElementById('edFeeTotal').value || 0);
  const newRec = Number(document.getElementById('edFeeRec').value || 0);
  const linkedCaseVal = document.getElementById('edFeeCaseSelect').value;
  f.caseId = linkedCaseVal ? Number(linkedCaseVal) : null;
  f.totalFee = newTotal;
  f.receivedFee = newRec;
  f.mode = document.getElementById('edFeeMode').value || 'Cash';
  f.phone = document.getElementById('edFeePhone').value.trim();
  f.note = document.getElementById('edFeeNote').value.trim();
  if (newRec > oldRec) {
    f.payments = f.payments || [];
    f.payments.push({ date: todayStr(0), amt: newRec - oldRec, mode: f.mode, note: f.note || 'Updated Payment' });
  }
  storeSet('asr_v5_fees', feeLedger);
  closeModal('editFeeModal');
  renderAccountsAll(); renderDashboard(); renderDiary();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_edit_fee', 'edit_fee', { feeId: f.id, patch: { caseId: f.caseId, totalFee: f.totalFee, receivedFee: f.receivedFee, mode: f.mode, phone: f.phone, note: f.note } }, `फीस एडिट की: ${f.client}`); showToast('फीस बदलाव लाइव सिंक हो गया!'); }
  else { recordPrincipalAudit('finance', `फीस एडिट की: ${f.client} (जमा ₹${f.receivedFee} / तय ₹${f.totalFee})`, f.caseId, f.client); await syncFeeUpdateToClients(f.caseId, f.client, f.phone); }
}

async function addFeeEntry() {
  if (!requirePerm('act_add_fee')) return;
  const selVal = document.getElementById('feeClientSelect').value;
  let client = '', miscDetail = '', linkedCaseId = null, note = document.getElementById('feeNote').value.trim();
  if (selVal === '__MISC__') {
    const desc = document.getElementById('feeMiscDesc').value.trim(), person = document.getElementById('feeMiscPerson').value.trim();
    if (!desc && !person) { showToast('Miscellaneous कार्य का विवरण लिखें।'); return; }
    client = 'Miscellaneous'; miscDetail = [desc, person].filter(Boolean).join(' — '); if (!note) note = miscDetail;
  } else if (selVal === '__NEW__') {
    client = document.getElementById('feeClientNew').value.trim(); if (!client) { showToast('नए क्लाइंट का नाम लिखें।'); return; }
  } else if (selVal && selVal.startsWith('CASEID:')) {
    const matchedC = tasks.find(x => x.id === Number(selVal.slice(7)));
    if (matchedC) { client = matchedC.title; linkedCaseId = matchedC.id; }
    else { client = selVal; }
  } else if (selVal) {
    client = selVal;
    const matchedC = tasks.find(x => x.type === 'court' && (normalizeMatchStr(x.title) === normalizeMatchStr(selVal) || normalizeMatchStr(x.person) === normalizeMatchStr(selVal)));
    if (matchedC) linkedCaseId = matchedC.id;
  } else { showToast('पहले क्लाइंट या Miscellaneous चुनें।'); return; }

  const totalFee = Number(document.getElementById('feeTotal').value || 0), receivedFee = Number(document.getElementById('feePaid').value || 0);
  const date = document.getElementById('feeDate').value || todayStr(0), mode = document.getElementById('feeMode').value, phone = document.getElementById('feePhone').value.trim();
  if (!totalFee && !receivedFee) { showToast('राशि भरें।'); return; }
  hapticTap(14);
  const finalTotal = totalFee > 0 ? totalFee : receivedFee;
  feeLedger.unshift({ id: Date.now(), caseId: linkedCaseId, client, miscDetail, phone, totalFee: finalTotal, receivedFee, date, mode, note, payments: receivedFee > 0 ? [{ date, amt: receivedFee, mode, note: note || 'Fee Received' }] : [] });
  storeSet('asr_v5_fees', feeLedger);
  ['feeClientNew', 'feeMiscDesc', 'feeMiscPerson', 'feePhone', 'feeTotal', 'feePaid', 'feeNote'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('feeDate').value = todayStr(0); document.getElementById('feeClientSelect').value = ''; onFeeClientSelectChange();
  renderAccountsAll(); renderDashboard(); renderDiary(); refreshClientDropdowns();
  if (receivedFee > 0) showReceiptBanner(miscDetail || client, phone, receivedFee, Math.max(0, finalTotal - receivedFee), 'Professional Fee', date);
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_add_fee', 'add_fee', { entry: feeLedger[0] }, `नई फीस दर्ज की: ${client} (₹${receivedFee}/${finalTotal})`); showToast('फीस प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!'); }
  else { recordPrincipalAudit('finance', `फीस दर्ज की: ${client} (प्राप्त ₹${receivedFee} / तय ₹${finalTotal})`, linkedCaseId, client); await syncFeeUpdateToClients(linkedCaseId, client, phone); }
}

function openFeePayModal(id) {
  if (!requirePerm('act_add_fee')) return;
  const f = feeLedger.find(x => x.id === id); if (!f) return; activeFeePayId = id;
  const due = Math.max(0, f.totalFee - f.receivedFee);
  document.getElementById('feePayTitle').textContent = `${f.miscDetail || f.client} — Pending Fee: ₹${due.toLocaleString('en-IN')}`;
  document.getElementById('feePayAmt').value = due; document.getElementById('feePayDate').value = todayStr(0); document.getElementById('feePayNote').value = '';
  openModal('feePayModal');
}

async function confirmFeeInstallment() {
  if (!requirePerm('act_add_fee')) return;
  const f = feeLedger.find(x => x.id === activeFeePayId); if (!f) return;
  const amt = Number(document.getElementById('feePayAmt').value || 0), dt = document.getElementById('feePayDate').value || todayStr(0), note = document.getElementById('feePayNote').value.trim() || 'Installment';
  if (amt <= 0) { showToast('Enter valid amount.'); return; }
  hapticTap(14);
  f.receivedFee = Number(f.receivedFee || 0) + amt; f.payments = f.payments || []; f.payments.push({ date: dt, amt, mode: 'Cash/UPI', note });
  storeSet('asr_v5_fees', feeLedger); closeModal('feePayModal'); renderAccountsAll(); renderDashboard(); renderDiary();
  showReceiptBanner(f.miscDetail || f.client, f.phone, amt, Math.max(0, f.totalFee - f.receivedFee), 'Professional Fee', dt);
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_add_fee', 'fee_installment', { feeId: f.id, amt, dt, note }, `किश्त चढ़ाई: ${f.client} (₹${amt})`); showToast('किश्त प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!'); }
  else { recordPrincipalAudit('finance', `फीस किश्त दर्ज की: ${f.client} (+₹${amt})`, f.caseId, f.client); await syncFeeUpdateToClients(f.caseId, f.client, f.phone); }
}

async function deleteFeeEntry(id) {
  if (!requirePerm('act_edit_fee')) return;
  if (!confirm('क्या आप इस फीस एंट्री को डिलीट करना चाहते हैं?')) return;
  const old = feeLedger.find(x => x.id === id);
  if (old) softDeleteToTrash('fee', old);
  feeLedger = feeLedger.filter(x => x.id !== id);
  storeSet('asr_v5_fees', feeLedger);
  renderAccountsAll(); renderDashboard(); renderDiary(); refreshClientDropdowns();
  if (isSharedAssociateMode() && old) { sendAssociateActionToPrincipal('act_edit_fee', 'delete_fee', { feeId: id }, `फीस डिलीट की: ${old.client}`); }
  else { if (old) recordPrincipalAudit('finance', `फीस Trash में भेजी: ${old.client}`, old.caseId, old.client); await syncFeeUpdateToClients(old ? old.caseId : null, old ? old.client : null, old ? old.phone : null); }
}

function renderFeeList() {
  const box = document.getElementById('feeListBox');
  if (!feeLedger.length) { box.innerHTML = '<p class="sub-note">No fee records yet.</p>'; return; }
  box.innerHTML = feeLedger.map(f => {
    const due = Math.max(0, Number(f.totalFee) - Number(f.receivedFee)), paid = due === 0;
    const displayClient = f.client === 'Miscellaneous' ? `Miscellaneous${f.miscDetail ? ' — ' + f.miscDetail : ''}` : f.client;
    const msg = `*अधिकृत फीस विवरण — राजवर्धन एंड एसोसिएट्स*\nपक्षकार: ${displayClient}\nतय कुल फीस: ₹${Number(f.totalFee).toLocaleString('en-IN')} | प्राप्त फीस: ₹${Number(f.receivedFee).toLocaleString('en-IN')} | *बकाया फीस: ₹${due.toLocaleString('en-IN')}*\nकृपया बकाया फीस समय पर जमा कराना सुनिश्चित करें।`;
    const ph = cleanPhone(f.phone), waHref = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    const payHist = (f.payments || []).map(p => `• ${niceDate(p.date)}: ₹${Number(p.amt).toLocaleString('en-IN')} (${escapeHtml(p.note || '')})`).join('<br>');
    return `<div class="item-card ${paid ? 'done-today' : 'soon'}"><div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;"><div class="item-title" style="margin:0;">${escapeHtml(displayClient)}</div><span class="pill-tag ${paid ? 'saved' : 'red'}">${paid ? 'Settled' : 'Due ₹' + due.toLocaleString('en-IN')}</span></div><div class="item-meta" style="margin-top:6px;">Agreed: ₹${Number(f.totalFee).toLocaleString('en-IN')} • Received: ₹${Number(f.receivedFee).toLocaleString('en-IN')} • ${niceDate(f.date)}${payHist ? '<br>' + payHist : ''}</div><div class="item-actions">${(!paid && hasPerm('act_add_fee')) ? `<button class="btn btn-primary btn-sm" onclick="openFeePayModal(${f.id})">${SVG.wallet} + Receive</button>` : ''}${hasPerm('act_edit_fee') ? `<button class="btn btn-soft btn-sm" onclick="openEditFeeModal(${f.id})">${SVG.edit} Edit</button>` : ''}${(hasPerm('act_share_portal') && hasPerm('view_client_phones')) ? `<a class="btn btn-wa btn-sm" href="${waHref}" target="_blank">${SVG.wa} WhatsApp</a>` : ''}${hasPerm('act_edit_fee') ? `<button class="btn btn-soft btn-sm" onclick="deleteFeeEntry(${f.id})">${SVG.trash}</button>` : ''}</div></div>`;
  }).join('');
}

function pickExpType(label, btn) { document.querySelectorAll('#expPresetChips .chip').forEach(c => c.classList.remove('active-filter')); if (btn) btn.classList.add('active-filter'); const inp = document.getElementById('expHead'); inp.value = label; if (!label) inp.focus(); }
function addExpenseEntry() {
  if (!requirePerm('act_manage_expense')) return;
  const selVal = document.getElementById('expClientSelect').value; let client = '', miscDetail = '';
  if (selVal === '__MISC__') { miscDetail = document.getElementById('expMiscDesc').value.trim(); if (!miscDetail) { showToast('Miscellaneous कार्य का नाम लिखें।'); return; } client = 'Miscellaneous'; }
  else if (selVal === '__NEW__') { client = document.getElementById('expClientNew').value.trim(); if (!client) { showToast('नए क्लाइंट का नाम लिखें।'); return; } }
  else if (selVal && selVal.startsWith('CASEID:')) { const mc = tasks.find(x => x.id === Number(selVal.slice(7))); client = mc ? mc.title : selVal; }
  else if (selVal) { client = selVal; } else { showToast('पहले क्लाइंट या Miscellaneous चुनें।'); return; }
  const head = document.getElementById('expHead').value.trim(), amount = Number(document.getElementById('expAmt').value || 0), date = document.getElementById('expDate').value || todayStr(0), status = document.getElementById('expStatus').value, phone = document.getElementById('expPhone').value.trim();
  if (!head || !amount) { showToast('खर्चे का विवरण और राशि भरें।'); return; }
  hapticTap(14);
  expenseLedger.unshift({ id: Date.now(), client, miscDetail, phone, head, amount, date, status });
  storeSet('asr_v5_expenses', expenseLedger);
  ['expClientNew', 'expMiscDesc', 'expAmt', 'expPhone'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('expDate').value = todayStr(0); document.getElementById('expStatus').value = 'paid'; if(document.getElementById('expClientSearch')) document.getElementById('expClientSearch').value=''; refreshClientDropdowns(); document.getElementById('expClientSelect').value = ''; onExpClientSelectChange();
  renderAccountsAll(); renderDashboard(); refreshClientDropdowns();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_expense', 'add_expense', { entry: expenseLedger[0] }, `खर्चा दर्ज किया: ${head} (₹${amount})`); }
  else { recordPrincipalAudit('finance', `केस खर्चा दर्ज किया: ${head} — ₹${amount} (${client})`, null, client); autoSyncToCloud(); }
  showToast(`Expense Received "${head}" सेव हो गया!`);
}
function toggleExpenseStatus(id) {
  if (!requirePerm('act_manage_expense')) return; const e = expenseLedger.find(x => x.id === id); if (!e) return; e.status = e.status === 'paid' ? 'due' : 'paid'; storeSet('asr_v5_expenses', expenseLedger); renderAccountsAll(); renderDashboard();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_expense', 'toggle_expense', { expId: id, status: e.status }, `खर्चा स्थिति बदली: ${e.head} -> ${e.status}`); }
  else { recordPrincipalAudit('finance', `खर्चा स्थिति एडिट की: ${e.head} (₹${e.amount}) → ${e.status === 'paid' ? 'प्राप्त' : 'बकाया'}`, null, e.client || ''); autoSyncToCloud(); }
}
function deleteExpenseEntry(id) {
  if (!requirePerm('act_manage_expense')) return; if (!confirm('क्या आप इस एक्सपेंस एंट्री को डिलीट करना चाहते हैं?')) return; const oldE = expenseLedger.find(x => x.id === id); if (oldE) softDeleteToTrash('expense', oldE); expenseLedger = expenseLedger.filter(x => x.id !== id); storeSet('asr_v5_expenses', expenseLedger); renderAccountsAll(); renderDashboard(); refreshClientDropdowns();
  if (isSharedAssociateMode() && oldE) { sendAssociateActionToPrincipal('act_manage_expense', 'delete_expense', { expId: id }, `खर्चा डिलीट किया: ${oldE.head}`); }
  else { if (oldE) recordPrincipalAudit('finance', `खर्चा हटाया (डिलीट): ${oldE.head} — ₹${oldE.amount}`, null, oldE.client || ''); autoSyncToCloud(); }
}
function renderExpenseList() {
  const box = document.getElementById('expenseListBox');
  if (!expenseLedger.length) { box.innerHTML = '<p class="sub-note">अभी कोई एक्सपेंस प्राप्त (Expense Received) दर्ज नहीं है।</p>'; return; }
  box.innerHTML = [...expenseLedger].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(e => {
    const isPaid = e.status === 'paid', who = e.client === 'Miscellaneous' ? `Miscellaneous${e.miscDetail ? ' — ' + e.miscDetail : ''}` : e.client;
    return `<div class="item-card ${isPaid ? 'done-today' : 'soon'}"><div style="display:flex; justify-content:space-between; align-items:center; gap:8px;"><div class="item-title" style="margin:0;">${escapeHtml(e.head)}</div><b style="color:${isPaid ? 'var(--ok)' : 'var(--primary)'};">₹${Number(e.amount).toLocaleString('en-IN')}</b></div><div class="item-meta" style="margin-top:5px;"><b>${escapeHtml(who)}</b> • ${niceDate(e.date)} • <b>${isPaid ? '✔ Expense Received (एक्सपेंस प्राप्त)' : 'Pending / बकाया'}</b></div>${hasPerm('act_manage_expense') ? `<div class="item-actions"><button class="btn btn-soft btn-sm" onclick="toggleExpenseStatus(${e.id})">${isPaid ? 'Mark Pending' : '✔ Mark Received'}</button><button class="btn btn-soft btn-sm" onclick="deleteExpenseEntry(${e.id})">${SVG.trash}</button></div>` : ''}</div>`;
  }).join('');
}
function addCashbookEntry() {
  if (!requirePerm('act_manage_cashbook')) return;
  const type = document.getElementById('cbType').value, date = document.getElementById('cbDate').value || todayStr(0), title = document.getElementById('cbTitle').value.trim(), amount = Number(document.getElementById('cbAmt').value || 0);
  if (!title || !amount) { showToast('Enter details and amount.'); return; }
  cashbook.unshift({ id: Date.now(), type, date, title, amount }); storeSet('asr_v8_cashbook', cashbook);
  document.getElementById('cbTitle').value = ''; document.getElementById('cbAmt').value = ''; renderCashbook();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_cashbook', 'add_cashbook', { entry: cashbook[0] }, `कैशबुक एंट्री: ${title} (₹${amount})`); }
  else { recordPrincipalAudit('finance', `कैशबुक (${type === 'in' ? 'आमदनी' : 'खर्चा'}): ${title} — ₹${amount}`, null, ''); autoSyncToCloud(); }
  showToast('Recorded in Chamber Cashbook!');
}
function deleteCashbook(id) {
  if (!requirePerm('act_manage_cashbook')) return;
  if (!confirm('क्या आप इस एंट्री को डिलीट करना चाहते हैं?')) return; const oldCb = cashbook.find(x => x.id === id); cashbook = cashbook.filter(x => x.id !== id); storeSet('asr_v8_cashbook', cashbook); renderCashbook();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_cashbook', 'delete_cashbook', { cbId: id }, `कैशबुक एंट्री हटाई`); }
  else { recordPrincipalAudit('finance', `कैशबुक एंट्री हटाई (डिलीट): ${oldCb ? oldCb.title + ' (₹' + oldCb.amount + ')' : ''}`, null, ''); autoSyncToCloud(); }
}
function renderCashbook() {
  const feeIn = feeLedger.reduce((s, f) => s + Number(f.receivedFee || 0), 0), cbIn = cashbook.filter(c => c.type === 'in').reduce((s, c) => s + Number(c.amount || 0), 0), cbOut = cashbook.filter(c => c.type === 'out').reduce((s, c) => s + Number(c.amount || 0), 0);
  document.getElementById('cbTotalIn').textContent = '₹' + (feeIn + cbIn).toLocaleString('en-IN');
  document.getElementById('cbTotalOut').textContent = '₹' + cbOut.toLocaleString('en-IN');
  const box = document.getElementById('cashbookListBox');
  if (!cashbook.length) { box.innerHTML = '<p class="sub-note">No chamber cashbook entries yet.</p>'; return; }
  box.innerHTML = cashbook.map(c => `<div class="item-card ${c.type === 'in' ? 'done-today' : 'demand-red'}" style="padding:13px;"><div style="display:flex; justify-content:space-between; align-items:center;"><b>${c.type === 'in' ? '+' : '−'} ${escapeHtml(c.title)}</b><b style="color:${c.type === 'in' ? 'var(--ok)' : 'var(--danger)'};">₹${Number(c.amount).toLocaleString('en-IN')}</b></div><div class="item-meta" style="margin:4px 0 6px;">${niceDate(c.date)}</div>${hasPerm('act_manage_cashbook') ? `<button class="btn btn-soft btn-sm" onclick="deleteCashbook(${c.id})">${SVG.trash}</button>` : ''}</div>`).join('');
}

let latestStatementText = '';
function renderClientStatement() {
  const client = document.getElementById('stmtClientSelect').value, out = document.getElementById('stmtOutputBox');
  if (!client) { out.innerHTML = '<p class="sub-note">Select a Client / Case / Miscellaneous above.</p>'; latestStatementText = ''; return; }
  const myFees = feeLedger.filter(f => f.client.toLowerCase() === client.toLowerCase());
  const myExps = expenseLedger.filter(e => e.client.toLowerCase() === client.toLowerCase()).sort((a, b) => a.date.localeCompare(b.date));
  const feeTotal = myFees.reduce((s, f) => s + Number(f.totalFee || 0), 0), feeRec = myFees.reduce((s, f) => s + Number(f.receivedFee || 0), 0), feeDue = Math.max(0, feeTotal - feeRec);
  const expTotal = myExps.reduce((s, e) => s + Number(e.amount || 0), 0), expPaid = myExps.filter(e => e.status === 'paid').reduce((s, e) => s + Number(e.amount || 0), 0), expDue = expTotal - expPaid, netBalance = feeDue + expDue;

  const feeRows = myFees.flatMap(f => (f.payments && f.payments.length) ? f.payments.map(p => ({ ...p, detail: f.miscDetail || p.note || 'Fee' })) : [{ date: f.date, amt: f.receivedFee, detail: f.miscDetail || f.note || 'Fee' }]).map(p => `<tr><td>${niceDate(p.date)}</td><td>${escapeHtml(p.detail)}</td><td>₹${Number(p.amt || 0).toLocaleString('en-IN')}</td></tr>`).join('') || '<tr><td colspan="3">No fee payments</td></tr>';
  const expRows = myExps.map(e => `<tr><td>${niceDate(e.date)}</td><td>${escapeHtml(e.head)}${e.miscDetail ? ' — ' + escapeHtml(e.miscDetail) : ''} (${e.status === 'paid' ? 'Paid' : 'Due'})</td><td>₹${Number(e.amount).toLocaleString('en-IN')}</td></tr>`).join('') || '<tr><td colspan="3">No expenses</td></tr>';

  const upiId = (settings.vcUpi || '').trim();
  const upiUri = (upiId && netBalance > 0)
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(settings.vcAdvName || 'Rajvardhan And Associates')}&am=${netBalance}&cu=INR&tn=${encodeURIComponent('Legal Fee - ' + client)}`
    : '';

  out.innerHTML = `<div style="border:1.5px solid var(--border); border-radius:18px; padding:16px; background:var(--surface);">
    <div style="display:flex; justify-content:space-between; border-bottom:2px solid var(--primary); padding-bottom:8px; margin-bottom:10px;">
      <div><b style="color:var(--primary); font-size:1.05rem;">Rajvardhan And Associates</b><br><small>Statement: ${escapeHtml(client)}</small></div>
      <div style="text-align:right; font-size:0.82rem;">${niceDate(todayStr(0))}</div>
    </div>
    ${hasPerm('view_fees') ? `<h3 style="margin:8px 0 4px; font-size:0.94rem;">Part A: Professional Fees (फीस)</h3>
    <table class="clean-table"><tr><th>Date</th><th>Particulars</th><th>Received</th></tr>${feeRows}</table>
    <div style="font-size:0.86rem; margin:6px 0 12px;">Agreed: <b>₹${feeTotal.toLocaleString('en-IN')}</b> | Received: <b>₹${feeRec.toLocaleString('en-IN')}</b> | Fee Due: <b style="color:var(--danger);">₹${feeDue.toLocaleString('en-IN')}</b></div>` : ''}
    ${hasPerm('view_expenses') ? `<h3 style="margin:8px 0 4px; font-size:0.94rem;">Part B: Expense Received (तिथिवार एक्सपेंस प्राप्त)</h3>
    <table class="clean-table"><tr><th>Date</th><th>Expense Detail</th><th>Amount</th></tr>${expRows}</table>
    <div style="font-size:0.86rem; margin:6px 0 12px;">Total Expenses: <b>₹${expTotal.toLocaleString('en-IN')}</b> | Recovered: <b>₹${expPaid.toLocaleString('en-IN')}</b> | Expense Due: <b style="color:var(--danger);">₹${expDue.toLocaleString('en-IN')}</b></div>` : ''}
    <div class="alert-box alert-blue" style="margin:0; text-align:right; font-size:1.02rem;"><b>Net Balance Payable: ₹${netBalance.toLocaleString('en-IN')}</b></div>
    ${upiUri ? `<div class="upi-pay-card">
      <div class="upi-qr-wrap" id="stmtUpiQr"></div>
      <div style="flex:1; min-width:170px;">
        <div style="font-weight:800; font-size:0.94rem;">Scan &amp; Pay via UPI (GPay / PhonePe)</div>
        <div style="font-size:0.82rem; color:var(--muted); margin:3px 0 10px;">UPI ID: <b>${escapeHtml(upiId)}</b> • Payable: <b>₹${netBalance.toLocaleString('en-IN')}</b></div>
        <a class="btn btn-primary btn-sm no-print" href="${upiUri}">Pay ₹${netBalance.toLocaleString('en-IN')} Now</a>
      </div>
    </div>` : (netBalance > 0 ? `<div class="status-line no-print">Tip: Settings में अपनी UPI ID भरते ही यहाँ ऑटोमेटिक स्कैन होने वाला UPI QR कोड आ जाएगा।</div>` : '')}
  </div>`;

  if (upiUri) renderQrInto(document.getElementById('stmtUpiQr'), upiUri);

  const expText = myExps.map(e => `• ${niceDate(e.date)} - ${e.head}: ₹${e.amount} (${e.status === 'paid' ? 'Paid' : 'Due'})`).join('\n') || 'None';
  latestStatementText = `*Rajvardhan And Associates*\nAccount Statement: *${client}*\nDate: ${niceDate(todayStr(0))}\n\n*A. Professional Fees:*\nAgreed: ₹${feeTotal} | Paid: ₹${feeRec} | *Fee Due: ₹${feeDue}*\n\n*B. Case Expenses:*\n${expText}\n*Expense Due: ₹${expDue}*\n\n*Net Balance Due: ₹${netBalance}*${upiId && netBalance > 0 ? `\n\nUPI ID for Payment: *${upiId}*` : ''}`;
}
function shareStatementWhatsApp() { if (!latestStatementText) { showToast('Select a client first.'); return; } window.open(`https://wa.me/?text=${encodeURIComponent(latestStatementText)}`, '_blank'); }
function showReceiptBanner(client, phone, got, due, label, dt) {
  const msg = `*अधिकृत फीस रसीद — राजवर्धन एंड एसोसिएट्स*\nपक्षकार: ${client}\nदिनांक ${niceDate(dt)} को ${label} मद में ₹${Number(got).toLocaleString('en-IN')} प्राप्त हुए। शेष बकाया: ₹${Number(due).toLocaleString('en-IN')}।`;
  const ph = cleanPhone(phone), href = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  document.getElementById('lastReceiptBox').innerHTML = `<div class="alert-box alert-green"><b>₹${Number(got).toLocaleString('en-IN')} Recorded!</b> (Balance: ₹${Number(due).toLocaleString('en-IN')})<div style="margin-top:8px; display:flex; gap:7px;"><a class="btn btn-wa btn-sm" href="${href}" target="_blank">${SVG.wa} WhatsApp Receipt</a><button class="btn btn-soft btn-sm" onclick="document.getElementById('lastReceiptBox').innerHTML=''">Dismiss</button></div></div>`;
}

// ==================== 16. BARE ACTS, 2027 HC CALENDAR & SMART SEC. 4 LIMITATION CALCULATOR ====================
function switchLibrarySub(sub, btn) { ['acts', 'sections', 'cal2027'].forEach(s => document.getElementById('lib-sub-' + s).style.display = s === sub ? 'block' : 'none'); btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); if (sub === 'cal2027') render2027Calendar(); }
async function refreshSavedPdfIds() { savedPdfIds = new Set((await dbGetAll('bare_acts')).map(x => x.id)); }
function filterActs(cat, btn) { actCategoryFilter = cat; document.querySelectorAll('#actCatChips .chip').forEach(c => c.classList.remove('active-filter')); if (btn) btn.classList.add('active-filter'); renderBareActs(); }
async function renderBareActs() {
  await refreshSavedPdfIds();
  const q = (document.getElementById('actSearchInput').value || '').trim().toLowerCase();
  const allActs = [...MAJOR_BARE_ACTS, ...customActs].filter(a => (actCategoryFilter === 'all' || a.cat === actCategoryFilter) && (!q || `${a.en} ${a.hi}`.toLowerCase().includes(q)));
  const box = document.getElementById('bareActsList');
  if (!allActs.length) { box.innerHTML = '<p class="sub-note">No matching act found.</p>'; return; }
  box.innerHTML = allActs.map(a => {
    const isSaved = savedPdfIds.has(a.id), browserUrl = `https://www.google.com/search?q=${encodeURIComponent(a.q || (a.en + ' Hindi PDF'))}`;
    return `<div class="item-card ${isSaved ? 'done-today' : ''}"><div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;"><div class="item-title" style="margin:0;">${escapeHtml(a.en)}</div><span class="pill-tag ${isSaved ? 'saved' : ''}">${isSaved ? 'Offline PDF' : a.cat.toUpperCase()}</span></div><div class="item-meta" style="margin-top:4px;">${escapeHtml(a.hi)}</div><div class="item-actions">${isSaved ? `<button class="btn btn-primary btn-sm" onclick="openStoredBlob('bare_acts','${a.id}')">${SVG.book} Open Offline PDF</button><button class="btn btn-soft btn-sm" onclick="triggerActPdfAttach('${a.id}')">Replace</button>` : `<a class="btn btn-primary btn-sm" href="${browserUrl}" target="_blank" rel="noopener noreferrer">${SVG.globe} Open Hindi PDF in Browser</a><button class="btn btn-soft btn-sm" onclick="triggerActPdfAttach('${a.id}')">${SVG.download} Save Offline</button>`}</div></div>`;
  }).join('');
}
function triggerActPdfAttach(actId) { pendingBareActId = actId; document.getElementById('bareActPdfInput').click(); }
async function handleBareActPdfUpload(ev) { const file = ev.target.files[0]; if (!file || !pendingBareActId) return; const ok = await dbPut('bare_acts', { id: pendingBareActId, name: file.name, blob: file, savedAt: todayStr(0) }); ev.target.value = ''; if (ok) { showToast('Hindi Bare Act PDF saved offline!'); renderBareActs(); } }
function openCustomActModal() { openModal('customActModal'); }
async function saveCustomAct() {
  const name = document.getElementById('cActName').value.trim(), cat = document.getElementById('cActCat').value, file = document.getElementById('cActPdf').files[0];
  if (!name) { showToast('Enter Act Name.'); return; }
  const id = 'cust_' + Date.now(); customActs.unshift({ id, cat, en: name, hi: 'Custom Bare Act', q: name + ' Hindi PDF' });
  storeSet('asr_v5_custom_acts', customActs); if (file) await dbPut('bare_acts', { id, name: file.name, blob: file, savedAt: todayStr(0) });
  document.getElementById('cActName').value = ''; document.getElementById('cActPdf').value = ''; closeModal('customActModal'); renderBareActs(); autoSyncToCloud(); showToast('Custom Act added!');
}
function renderSectionTable() {
  const q = (document.getElementById('secSearchInput').value || '').trim().toLowerCase();
  const rows = SECTION_CONVERTER.filter(r => !q || `${r[0]} ${r[1]} ${r[2]}`.toLowerCase().includes(q));
  document.getElementById('secRefTable').innerHTML = `<tr><th>Old Law</th><th>New Law (2023)</th><th>Subject</th></tr>` + (rows.length ? rows.map(r => `<tr><td><b>${r[0]}</b></td><td><b style="color:var(--primary);">${r[1]}</b></td><td>${r[2]}</td></tr>`).join('') : `<tr><td colspan="3">No match found.</td></tr>`);
}

function initCalMonthSelect() { const sel = document.getElementById('calMonthSelect'); sel.innerHTML = FULL_MONTHS.map((m, i) => `<option value="${i}">${m} 2027</option>`).join(''); sel.value = calMonth; }
function changeCalMonth(delta) { calMonth = Math.max(0, Math.min(11, calMonth + delta)); document.getElementById('calMonthSelect').value = calMonth; render2027Calendar(); }
function render2027Calendar() {
  calMonth = Number(document.getElementById('calMonthSelect').value || 0);
  const grid = document.getElementById('cal2027Grid'), firstDow = new Date(2027, calMonth, 1).getDay(), daysInMonth = new Date(2027, calMonth + 1, 0).getDate();
  const caseDatesSet = new Set(tasks.filter(t => t.status === 'pending' && t.type === 'court').map(t => t.date)), today = todayStr(0);
  let html = EN_DAYS.map(d => `<div class="cal-dow">${d}</div>`).join('');
  for (let i = 0; i < firstDow; i++) html += `<div class="cal-cell empty"></div>`;
  const monthHolidays = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `2027-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`, dObj = new Date(2027, calMonth, day), dow = dObj.getDay();
    const isSat2 = (dow === 6 && day >= 8 && day <= 14), hasGaz = Boolean(HC_2027_HOLIDAYS[iso] || localHolidays[iso]);
    let cls = hasGaz ? 'holiday' : (dow === 0 ? 'sunday' : (isSat2 ? 'sat2' : ''));
    if (iso === today) cls += ' today-cell'; if (iso === selectedCalIso) cls += ' selected-cell';
    if (hasGaz || isSat2) monthHolidays.push({ iso, label: localHolidays[iso] ? `Local: ${localHolidays[iso]}` : (HC_2027_HOLIDAYS[iso] || 'Second Saturday (द्वितीय शनिवार)') });
    html += `<div class="cal-cell ${cls}" onclick="selectCalDay('${iso}')">${day}${caseDatesSet.has(iso) ? '<span class="cal-dot"></span>' : ''}</div>`;
  }
  grid.innerHTML = html;
  selectCalDay(selectedCalIso.startsWith(`2027-${String(calMonth + 1).padStart(2, '0')}`) ? selectedCalIso : `2027-${String(calMonth + 1).padStart(2, '0')}-01`, false);
  let mHtml = calMonth === 5 ? `<div class="alert-box alert-violet"><b>June Summer Vacation:</b> Civil Courts closed; Criminal Courts remain open.</div>` : '';
  mHtml += monthHolidays.length ? monthHolidays.map(h => `<div style="padding:8px 0; border-bottom:1px dashed var(--border); font-size:0.9rem;"><b>${niceDate(h.iso)}</b> — ${escapeHtml(h.label)}</div>`).join('') : '<p class="sub-note">Only Sundays are holidays this month.</p>';
  document.getElementById('calMonthHolidayList').innerHTML = mHtml;
}
function selectCalDay(iso, rerender = true) {
  selectedCalIso = iso; if (rerender) render2027Calendar();
  const info = getHolidayInfo(iso), dayCases = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === iso);
  document.getElementById('calSelectedDayInfo').innerHTML = (info && info.isHoliday)
    ? `<div class="alert-box alert-red" style="margin-bottom:0;"><b>Court Holiday — ${niceDate(iso)}</b><br>${escapeHtml(info.reason)}</div>`
    : `<div class="alert-box alert-green" style="margin-bottom:0;"><b>Court Working Day — ${niceDate(iso)}</b>${info && info.summerCivilNote ? '<br>' + escapeHtml(info.summerCivilNote) : ''}${dayCases.length ? '<br>Cases: ' + dayCases.map(c => escapeHtml(c.title)).join(', ') : '<br>No cases listed on this date.'}</div>`;
}
function openLocalHolidayModal() { document.getElementById('locHolDate').value = selectedCalIso || '2027-01-15'; document.getElementById('locHolName').value = ''; openModal('localHolidayModal'); }
function saveLocalHoliday() { const dt = document.getElementById('locHolDate').value, nm = document.getElementById('locHolName').value.trim(); if (!dt || !nm) { showToast('Enter date and name.'); return; } localHolidays[dt] = nm; storeSet('asr_v5_local_holidays', localHolidays); closeModal('localHolidayModal'); render2027Calendar(); renderDashboard(); autoSyncToCloud(); showToast('Local Holiday added!'); }

// SMART SECTION 4 LIMITATION ACT CALCULATOR
function runLimCalc() {
  const dStr = document.getElementById('limDate').value, days = Number(document.getElementById('limDays').value || 90);
  if (!dStr) return;
  const rawEnd = new Date(parseLocalDate(dStr).getTime() + days * 86400000);
  const rawIso = formatDateObj(rawEnd);
  const hol = getHolidayInfo(rawIso);
  let effDate = new Date(rawEnd.getTime()), sec4Note = '';
  if (hol && hol.isHoliday) {
    let g = 0;
    while (!isCourtWorkingDay(effDate) && g < 30) { effDate.setDate(effDate.getDate() + 1); g++; }
    sec4Note = `<br>• <b>Sec. 4 Limitation Act Relief:</b> ${niceDate(rawIso)} को अवकाश (${escapeHtml(hol.reason)}) है → <b>अंतिम वैध दाखिला तिथि: ${niceDate(formatDateObj(effDate))}</b>`;
  }
  const effIso = formatDateObj(effDate), left = daysBetween(todayStr(0), effIso);
  document.getElementById('limOut').innerHTML = `• <b>Calculated Expiry:</b> <b>${niceDate(rawIso)}</b>${sec4Note}<br>• <b>Status:</b> ${left < 0 ? `<b style="color:var(--danger);">Expired ${Math.abs(left)} days ago</b>` : `<b style="color:var(--ok);">${left} days remaining</b>`}`;
}
function runAgeCalc() {
  const f = document.getElementById('ageFrom').value, t = document.getElementById('ageTo').value; if (!f || !t) return;
  const d1 = parseLocalDate(f), d2 = parseLocalDate(t); if (d2 < d1) { document.getElementById('ageOut').innerHTML = '"To Date" must be after "From Date".'; return; }
  let yrs = d2.getFullYear() - d1.getFullYear(), mos = d2.getMonth() - d1.getMonth(), dys = d2.getDate() - d1.getDate();
  if (dys < 0) { mos--; dys += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate(); }
  if (mos < 0) { yrs--; mos += 12; }
  document.getElementById('ageOut').innerHTML = `<b>Exact Duration / Age:</b> <b>${yrs} Years, ${mos} Months, ${dys} Days</b> (Total: ${daysBetween(f, t).toLocaleString('en-IN')} days)`;
}
function runIntCalc() { const p = Number(document.getElementById('intAmt').value || 0), r = Number(document.getElementById('intRate').value || 0), m = Number(document.getElementById('intMonths').value || 0); if (!p) { document.getElementById('intOut').textContent = 'Enter principal for simple interest.'; return; } const i = (p * r * (m / 12)) / 100; document.getElementById('intOut').innerHTML = `Principal: ₹${p.toLocaleString('en-IN')} | Interest: <b>₹${i.toFixed(2)}</b><br>Total: <b>₹${(p + i).toLocaleString('en-IN', {maximumFractionDigits:2})}</b>`; }

// ==================== 17. STREAMING DUAL-ENGINE (GOOGLE + GROQ) ====================
function getActiveGoogleModel() { return settings.model === 'custom' ? (settings.customModel || 'gemini-flash-latest') : (settings.model || 'gemini-flash-latest'); }
function cleanKey(k) { return String(k || '').replace(/\s+/g, '').trim(); }

async function fetchWithTimeout(url, options = {}, timeoutMs = 14000) {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try { const res = await fetch(url, { ...options, signal: ctrl.signal }); clearTimeout(timer); return res; }
  catch (e) { clearTimeout(timer); if (e.name === 'AbortError') throw new Error('TIMEOUT'); throw e; }
}
async function callGoogleNonStream(modelId, combinedText, extraParts) {
  const key = cleanKey(settings.apiKey);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(key)}`;
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [...(extraParts || []), { text: combinedText }] }] })
  }, 25000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  const j = await res.json();
  const parts = j?.candidates?.[0]?.content?.parts || [];
  const txt = parts.filter(p => p && p.text && !p.thought).map(p => p.text).join('').trim();
  return { ok: Boolean(txt), status: 200, text: txt, errMsg: txt ? '' : 'Empty response' };
}

async function streamGoogleModel(modelId, combinedText, extraParts, onChunk) {
  const key = cleanKey(settings.apiKey), url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;
  const res = await fetchWithTimeout(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ role: 'user', parts: [...(extraParts || []), { text: combinedText }] }] }) }, 25000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  if (!res.body || !res.body.getReader) {
    const fb = await callGoogleNonStream(modelId, combinedText, extraParts);
    if (fb.ok && onChunk) onChunk(fb.text);
    return fb;
  }
  const reader = res.body.getReader(), decoder = new TextDecoder('utf-8'); let full = '', buf = '';
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    buf += decoder.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
    for (const ln of lines) { if (!ln.startsWith('data:')) continue; const payload = ln.slice(5).trim(); if (!payload || payload === '[DONE]') continue; try { const parts = JSON.parse(payload)?.candidates?.[0]?.content?.parts || []; for (const p of parts) { if (p.text && !p.thought) { full += p.text; if (onChunk) onChunk(full); } } } catch (e) {} }
  }
  if (!full.trim()) {
    const fb = await callGoogleNonStream(modelId, combinedText, extraParts);
    if (fb.ok && onChunk) onChunk(fb.text);
    return fb;
  }
  return { ok: true, status: 200, text: full.trim() };
}

async function discoverLiveGroqModels(gKey) {
  const res = await fetchWithTimeout('https://api.groq.com/openai/v1/models', { headers: { 'Authorization': `Bearer ${gKey}` } }, 12000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} throw new Error(`Groq Key Error (${res.status}): ${em}`); }
  const ids = ((await res.json()).data || []).map(m => m.id).filter(id => !/whisper|guard|tts|playai|audio|vision|prompt-guard|safeguard/i.test(id));
  return [...new Set([...ids.filter(i => i.includes('llama-3.3-70b-versatile')), ...ids.filter(i => i.includes('llama-3.1-8b-instant')), ...ids.filter(i => /llama-4|qwen|gpt-oss/i.test(i)), ...ids])];
}

async function streamGroqCloud(systemText, userPrompt, onChunk) {
  const gKey = cleanKey(settings.groqKey); if (!gKey) return { ok: false, status: 0, errMsg: 'No Groq key.' };
  let modelId = settings.groqModel;
  if (!modelId || modelId === 'auto') {
    const live = (settings.groqDiscovered && settings.groqDiscovered.length) ? settings.groqDiscovered : await discoverLiveGroqModels(gKey);
    if (!live.length) return { ok: false, status: 404, errMsg: 'No active chat models on Groq key.' };
    settings.groqDiscovered = live; settings.groqModel = live[0]; modelId = live[0]; storeSet('sarthi_v3_settings', settings); populateGroqDropdown(live);
  }
  // Keep Groq system context safely within free TPM limits so it NEVER fails with HTTP 413!
  const safeSys = systemText.length > 11500 ? (systemText.slice(0, 11000) + '\n...[truncated for speed]') : systemText;
  const res = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${gKey}` }, body: JSON.stringify({ model: modelId, stream: true, temperature: 0.25, messages: [{ role: 'system', content: safeSys }, { role: 'user', content: userPrompt }] }) }, 20000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  const reader = res.body.getReader(), decoder = new TextDecoder('utf-8'); let full = '', buf = '';
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    buf += decoder.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
    for (const ln of lines) { if (!ln.startsWith('data:')) continue; const p = ln.slice(5).trim(); if (!p || p === '[DONE]') continue; try { const d = JSON.parse(p)?.choices?.[0]?.delta?.content; if (d) { full += d; if (onChunk) onChunk(full); } } catch (e) {} }
  }
  return { ok: Boolean(full.trim()), status: 200, text: full.trim() };
}

async function callCloudFast(systemText, userPrompt, extraParts = [], onChunk = null) {
  const mode = settings.provider || 'auto', combined = `${systemText}\n\n---\nUSER:\n${userPrompt}`, hasMedia = extraParts && extraParts.length > 0; let errs = [];
  if (mode === 'groq' && !hasMedia) { const gr = await streamGroqCloud(systemText, userPrompt, onChunk); if (gr.ok) return gr.text; throw new Error(`Groq Error (${gr.status}): ${gr.errMsg}`); }
  if (cleanKey(settings.apiKey) && mode !== 'groq') {
    const activeG = getActiveGoogleModel();
    const chain = [...new Set([
      ...(activeG && activeG !== 'gemini-3.8-flash' ? [activeG] : []),
      'gemini-2.5-flash',
      'gemini-flash-latest',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash',
      ...(settings.discoveredModels || []).filter(m => /flash/i.test(m)).slice(0, 2)
    ])];
    for (const mId of chain) {
      try {
        const r = await streamGoogleModel(mId, combined, extraParts, onChunk);
        if (r.ok) return r.text;
        errs.push(`${mId} (${r.status}${r.errMsg ? ': ' + r.errMsg.slice(0, 60) : ''})`);
        if (r.status === 401 || r.status === 403) break;
      } catch (e) { errs.push(`${mId} (${e.message})`); }
    }
  }
  if (cleanKey(settings.groqKey) && !hasMedia) {
    try { const gr = await streamGroqCloud(systemText, userPrompt, onChunk); if (gr.ok) return gr.text; errs.push(`Groq (${gr.status}${gr.errMsg ? ': ' + gr.errMsg.slice(0, 60) : ''})`); } catch (e) { errs.push(`Groq (${e.message})`); }
  }
  if (cleanKey(settings.orKey) && !hasMedia) {
    for (const orModel of ['deepseek/deepseek-chat-v3-0324:free', 'meta-llama/llama-3.3-70b-instruct:free']) {
      try {
        const orRes = await fetchWithTimeout('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${cleanKey(settings.orKey)}` },
          body: JSON.stringify({ model: orModel, temperature: 0.25, messages: [{ role: 'system', content: systemText.slice(0, 14000) }, { role: 'user', content: userPrompt }] })
        }, 22000);
        if (orRes.ok) {
          const j = await orRes.json();
          const txt = j?.choices?.[0]?.message?.content || '';
          if (txt.trim()) { if (onChunk) onChunk(txt.trim()); return txt.trim(); }
        } else errs.push(`OpenRouter (${orRes.status})`);
      } catch (e) { errs.push(`OpenRouter (${e.message})`); }
    }
  }
  throw new Error(`Cloud Engine जवाब नहीं दे पाया (${errs.join(' | ') || 'कोई AI Key सेव नहीं'}). ऊपर "🧪 Test AI" या "⚙ AI Key" दबाएँ।`);
}
async function autoFindGoogleModel() {
  saveSettings(); const diag = document.getElementById('diagBox'); diag.style.display = 'block';
  const key = cleanKey(settings.apiKey); if (!key) { diag.innerHTML = 'पहले Primary Key पेस्ट करें।'; return; }
  diag.innerHTML = 'तेज़ मॉडल खोजा जा रहा है...';
  try {
    const res = await fetchWithTimeout(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`, {}, 10000);
    if (!res.ok) throw new Error(`Key rejected (HTTP ${res.status})`);
    const live = ((await res.json()).models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '')).filter(n => n.includes('gemini') && !/embedding|tts|image|vision|audio/i.test(n));
    settings.discoveredModels = live; populateModelDropdown(live);
    const toTest = [...new Set([...live.filter(m => m === 'gemini-2.5-flash'), ...live.filter(m => m === 'gemini-flash-latest'), ...live.filter(m => m === 'gemini-2.5-flash-lite'), ...live.filter(m => m === 'gemini-2.0-flash'), ...live.filter(m => m.includes('flash') && !m.includes('exp')), ...live])].slice(0, 5);
    let logs = [`${live.length} मॉडल मिले। लाइव जाँच...`]; diag.innerHTML = logs.join('<br>');
    for (const mId of toTest) {
      const r = await streamGoogleModel(mId, 'Reply with OK', [], null);
      if (r.ok) { settings.model = mId; storeSet('sarthi_v3_settings', settings); document.getElementById('modelSelect').value = mId; toggleCustomModel(); logs.push(`<b style="color:var(--ok);">${mId} → Connected & Saved!</b>`); diag.innerHTML = logs.join('<br>'); showToast(`Connected: ${mId}`); return; }
      else { logs.push(`• ${mId} → HTTP ${r.status}`); diag.innerHTML = logs.join('<br>'); }
    }
    logs.push('Google व्यस्त है — Groq Auto-Connect आज़माएँ।'); diag.innerHTML = logs.join('<br>');
  } catch (e) { diag.innerHTML = escapeHtml(e.message); }
}
async function testGoogleSelected() { saveSettings(); const diag = document.getElementById('diagBox'); diag.style.display = 'block'; const mId = getActiveGoogleModel(); diag.innerHTML = `Checking <b>${escapeHtml(mId)}</b>...`; try { const r = await streamGoogleModel(mId, 'Reply with OK', [], null); diag.innerHTML = r.ok ? `<b style="color:var(--ok);">${escapeHtml(mId)} Connected & Fast!</b>` : `HTTP ${r.status}: ${escapeHtml(r.errMsg)}`; } catch (e) { diag.innerHTML = escapeHtml(e.message); } }
async function autoFindGroqModel() {
  saveSettings(); const diag = document.getElementById('diagBox'); diag.style.display = 'block';
  const gKey = cleanKey(settings.groqKey); if (!gKey) { diag.innerHTML = 'पहले Groq Key पेस्ट करें।'; return; }
  diag.innerHTML = 'Groq मॉडल खोजा जा रहा है...';
  try {
    const live = await discoverLiveGroqModels(gKey); if (!live.length) throw new Error('No active models.');
    settings.groqDiscovered = live; populateGroqDropdown(live);
    let logs = [`Groq पर ${live.length} मॉडल मिले...`];
    for (const mId of live.slice(0, 4)) { settings.groqModel = mId; const r = await streamGroqCloud('Reply OK.', 'Say OK', null); if (r.ok) { storeSet('sarthi_v3_settings', settings); document.getElementById('groqModelSelect').value = mId; logs.push(`<b style="color:var(--ok);">${mId} → Active & Saved!</b>`); diag.innerHTML = logs.join('<br>'); showToast(`Groq Active: ${mId}`); return; } else { logs.push(`• ${mId} → HTTP ${r.status}`); diag.innerHTML = logs.join('<br>'); } }
  } catch (e) { diag.innerHTML = escapeHtml(e.message); }
}
function populateModelDropdown(list) { const sel = document.getElementById('modelSelect'), cur = settings.model || 'gemini-flash-latest', merged = [...new Set(['gemini-flash-latest', 'gemini-3.8-flash', ...(list || [])])]; sel.innerHTML = merged.map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('') + `<option value="custom">Custom Model ID</option>`; sel.value = merged.includes(cur) ? cur : 'custom'; toggleCustomModel(); }
function populateGroqDropdown(list) { const sel = document.getElementById('groqModelSelect'), cur = settings.groqModel || 'auto'; sel.innerHTML = `<option value="auto">Auto-Detect Live Groq Model</option>` + (list || []).map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join(''); sel.value = (list || []).includes(cur) ? cur : 'auto'; }

// ==================== 18. ULTRA-INTELLIGENT FREE CHAMBER AI (PAST / PRESENT / FUTURE • ZERO FREEZE • INTERACTIVE CARDS) ====================
const AI_MONTH_MAP = {
  jan: 1, january: 1, 'जनवरी': 1, 'जन': 1,
  feb: 2, february: 2, 'फ़रवरी': 2, 'फरवरी': 2, 'फ़र': 2, 'फर': 2,
  mar: 3, march: 3, 'मार्च': 3,
  apr: 4, april: 4, 'अप्रैल': 4, 'अप्रै': 4,
  may: 5, 'मई': 5,
  jun: 6, june: 6, 'जून': 6,
  jul: 7, july: 7, 'जुलाई': 7,
  aug: 8, august: 8, 'अगस्त': 8,
  sep: 9, sept: 9, september: 9, 'सितंबर': 9, 'सितम्बर': 9,
  oct: 10, october: 10, 'अक्टूबर': 10, 'अक्तूबर': 10,
  nov: 11, november: 11, 'नवंबर': 11, 'नवम्बर': 11,
  dec: 12, december: 12, 'दिसंबर': 12, 'दिसम्बर': 12
};

function convertDevanagariDigits(str) {
  const map = { '०':'0','१':'1','२':'2','३':'3','४':'4','५':'5','६':'6','७':'7','८':'8','९':'9' };
  return String(str || '').replace(/[०-९]/g, ch => map[ch] || ch);
}

function buildAiInteractiveCaseCardHtml(c, extraLine = '') {
  const statusBadge = (c.status === 'disposed' || c.disposed)
    ? `<span class="disposal-pill">⚖️ ${escapeHtml(c.disposalType || 'Disposed')}</span>`
    : (c.status === 'done' ? `<span class="pill-tag saved">✔ Completed</span>` : `<span class="pill-tag">${niceDate(c.date)}</span>`);
  const fSum = c.type === 'court' ? getFeeSummaryForCase(c) : null;
  const feeLine = (fSum && (fSum.feeTotal > 0 || fSum.feeRec > 0) && hasPerm('view_fees'))
    ? `<div style="font-size:0.79rem; color:var(--muted); margin-top:2px;">फीस: जमा ₹${fSum.feeRec.toLocaleString('en-IN')} / तय ₹${fSum.feeTotal.toLocaleString('en-IN')}${fSum.feeDue > 0 ? ` • <b style="color:var(--danger);">बकाया ₹${fSum.feeDue.toLocaleString('en-IN')}</b>` : ' • <b style="color:var(--ok);">पूर्ण</b>'}</div>`
    : '';
  return `<div class="ai-mini-case-card">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px; flex-wrap:wrap;">
      <b style="color:var(--text-strong);">${escapeHtml(c.title)}${c.caseNo ? ' (' + escapeHtml(c.caseNo) + ')' : ''}</b>
      ${statusBadge}
    </div>
    <div style="font-size:0.80rem; color:var(--muted); margin-top:2px;">${(() => { const _sc = c.section ? convertLegalSectionsSerial(c.section) : null; return [c.court, c.section ? 'u/s ' + c.section + (_sc ? ' [⇄ ' + _sc.compactBadge + ']' : '') : '', c.stage, c.person ? 'पक्षकार: ' + c.person : ''].filter(Boolean).map(escapeHtml).join(' • '); })()}</div>
    ${extraLine ? `<div style="font-size:0.80rem; color:var(--primary); font-weight:700; margin-top:3px;">${escapeHtml(extraLine)}</div>` : ''}
    ${feeLine}
    <div class="ai-mini-actions">
      <button type="button" class="btn btn-soft btn-sm" onclick="closeChatSheet(); focusSingleCaseInDiary(${c.id})">खोलें</button>
      ${(c.status === 'pending' && hasPerm('act_update_date')) ? `<button type="button" class="btn btn-primary btn-sm" onclick="closeChatSheet(); openNextDateModal(${c.id})">Next Date</button>` : ''}
      ${(c.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="btn btn-wa btn-sm" onclick="closeChatSheet(); openPeshiParchiModal(${c.id})">🎫 पर्ची</button>` : ''}
      ${(c.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="btn btn-outline btn-sm" onclick="closeChatSheet(); openClientShareModal(${c.id})">Portal</button>` : ''}
    </div>
  </div>`;
}

function extractQueryDatesFromText(rawText) {
  const txt = convertDevanagariDigits(rawText);
  const low = txt.toLowerCase();
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth() + 1;
  const curDay = now.getDate();
  const found = new Set();

  // 1. ISO YYYY-MM-DD
  let m;
  const isoRe = /\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/g;
  while ((m = isoRe.exec(txt)) !== null) {
    found.add(`${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}`);
  }

  // 2. DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY
  const dmyRe = /\b(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](20\d{2}|\d{2})\b/g;
  while ((m = dmyRe.exec(txt)) !== null) {
    const yr = m[3].length === 2 ? '20' + m[3] : m[3];
    const mo = Number(m[2]), dy = Number(m[1]);
    if (mo >= 1 && mo <= 12 && dy >= 1 && dy <= 31) {
      found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`);
    }
  }

  // 3. Natural Hindi/English dates: "1 दिसंबर 2026", "1, 2 दिसंबर", "1 से 3 दिसंबर", "dec 2"
  const monthKeys = Object.keys(AI_MONTH_MAP).sort((a, b) => b.length - a.length).join('|');
  const multiDayRe = new RegExp(`(\\d{1,2})\\s*(?:,|और|व|and|&|से|to|\\-)\\s*(\\d{1,2})\\s*(?:तारीख\\s*)?(${monthKeys})(?:\\s*,?\\s*(20\\d{2}))?`, 'gi');
  while ((m = multiDayRe.exec(txt)) !== null) {
    const d1 = Number(m[1]), d2 = Number(m[2]), mo = AI_MONTH_MAP[m[3].toLowerCase()];
    const yr = m[4] ? Number(m[4]) : curYear;
    if (mo && d1 >= 1 && d1 <= 31 && d2 >= 1 && d2 <= 31) {
      const isRange = /(?:से|to|\-)/i.test(m[0]) && Math.abs(d2 - d1) <= 15;
      if (isRange) {
        for (let d = Math.min(d1, d2); d <= Math.max(d1, d2); d++) found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
      } else {
        found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(d1).padStart(2, '0')}`);
        found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(d2).padStart(2, '0')}`);
      }
    }
  }
  const natRe1 = new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:तारीख\\s*)?(${monthKeys})(?:\\s*,?\\s*(20\\d{2}))?`, 'gi');
  while ((m = natRe1.exec(txt)) !== null) {
    const dy = Number(m[1]), mo = AI_MONTH_MAP[m[2].toLowerCase()];
    const yr = m[3] ? Number(m[3]) : curYear;
    if (mo && dy >= 1 && dy <= 31) found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`);
  }
  const natRe2 = new RegExp(`(${monthKeys})\\s*(\\d{1,2})(?:st|nd|rd|th)?(?:\\s*,?\\s*(20\\d{2}))?`, 'gi');
  while ((m = natRe2.exec(txt)) !== null) {
    const mo = AI_MONTH_MAP[m[1].toLowerCase()], dy = Number(m[2]);
    const yr = m[3] ? Number(m[3]) : curYear;
    if (mo && dy >= 1 && dy <= 31) found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`);
  }

  // 4. Bare day-of-month like "1 तारीख", "2 तारीख", "1 और 2 तारीख", "1 tarikh" (auto-uses current or previous month!)
  if (!found.size) {
    const bareRe = /\b(\d{1,2})\s*(?:तारीख|tarikh|tareekh|date)\b/gi;
    while ((m = bareRe.exec(txt)) !== null) {
      const dy = Number(m[1]);
      if (dy >= 1 && dy <= 31) {
        let mo = curMonth, yr = curYear;
        if (dy > curDay && /(पिछल|आए|आया|थे|था|मिला|मिले|हुए|हुआ|लगे|लगी)/i.test(rawText)) {
          mo--; if (mo < 1) { mo = 12; yr--; }
        }
        found.add(`${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`);
      }
    }
  }

  // 5. Relative past/future N days & "पिछले हफ्ते / last week"
  const pastN = txt.match(/(?:पिछले|बीते|last|past)\s*(\d{1,2})\s*(?:दिन|दिनों|days?)/i);
  if (pastN) {
    const n = Math.min(31, Math.max(1, Number(pastN[1])));
    for (let i = n; i >= 1; i--) found.add(todayStr(-i));
  } else if (/(पिछले\s*हफ्ते|पिछले\s*सप्ताह|last\s*week|past\s*week)/i.test(low)) {
    for (let i = 7; i >= 1; i--) found.add(todayStr(-i));
  }
  const nextN = txt.match(/(?:आने वाले|अगले|आगामी|next|upcoming)\s*(\d{1,2})\s*(?:दिन|दिनों|days?)/i);
  if (nextN) {
    const n = Math.min(31, Math.max(1, Number(nextN[1])));
    for (let i = 0; i < n; i++) found.add(todayStr(i));
  }

  // 6. Relative single days (Today / Yesterday / Tomorrow — smart past detection for "कल कितने पैसे आए"!)
  if (!found.size) {
    if (/(आज|today)/i.test(low)) found.add(todayStr(0));
    const isFutureKal = /(tomorrow|आने वाला कल|कल.*(?:हैं|होंगे|लगेंगे|लगेगी|होगा|पेशी)|कल\s+की\s+पेशी)/i.test(low);
    const isPastKal = /(yesterday|बीता कल|बीते कल|कल.*(?:थे|था|लगे|लगी|हुए|हुई|आए|आया|मिला|मिले|दिए|कमाए|जमा|अपडेट|रिपोर्ट)|कल\s+के\s+(?:केस|मुकदमे|पैसे))/i.test(low);
    if (isPastKal) found.add(todayStr(-1));
    else if (isFutureKal) found.add(todayStr(1));
    if (/(परसों.*(?:थे|था|लगे|आए|आया|हुए)|day before yesterday)/i.test(low)) found.add(todayStr(-2));
    else if (/(परसों.*(?:हैं|होंगे|लगेंगे)|day after tomorrow)/i.test(low)) found.add(todayStr(2));
  }

  return [...found].sort();
}

function extractWholeMonthQuery(rawText) {
  const txt = convertDevanagariDigits(rawText);
  if (/(इस\s*महीने|this\s*month)/i.test(txt)) return todayStr(0).slice(0, 7);
  if (/(पिछले\s*महीने|last\s*month)/i.test(txt)) {
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  const monthKeys = Object.keys(AI_MONTH_MAP).sort((a, b) => b.length - a.length).join('|');
  const m = txt.match(new RegExp(`(${monthKeys})(?:\\s*,?\\s*(20\\d{2}))?`, 'i'));
  if (!m) return null;
  const mo = AI_MONTH_MAP[m[1].toLowerCase()];
  const yr = m[2] ? Number(m[2]) : new Date().getFullYear();
  if (!mo) return null;
  return `${yr}-${String(mo).padStart(2, '0')}`;
}

// COMPLETE EXACT DAILY MONEY BREAKDOWN (FEES + EXPENSE RECEIVED + CASHBOOK IN/OUT FOR ANY DATE!)
function getDateMoneyBreakdown(isoDate) {
  const feeItems = [];
  for (const f of (feeLedger || [])) {
    if (!f) continue;
    const nm = f.miscDetail || f.client || 'Client';
    if (Array.isArray(f.payments) && f.payments.length) {
      for (const p of f.payments) {
        if (p && p.date === isoDate && Number(p.amt || 0) > 0) {
          feeItems.push({ client: nm, amt: Number(p.amt), mode: p.mode || f.mode || 'Cash', note: p.note || f.note || '' });
        }
      }
    } else if (f.date === isoDate && Number(f.receivedFee || 0) > 0) {
      feeItems.push({ client: nm, amt: Number(f.receivedFee), mode: f.mode || 'Cash', note: f.note || '' });
    }
  }
  const expRecItems = (expenseLedger || []).filter(e => e && e.date === isoDate && e.status === 'paid' && Number(e.amount || 0) > 0)
    .map(e => ({ client: e.miscDetail || e.client || 'Client', head: e.head || 'Expense Received', amt: Number(e.amount) }));
  const expDueItems = (expenseLedger || []).filter(e => e && e.date === isoDate && e.status !== 'paid' && Number(e.amount || 0) > 0)
    .map(e => ({ client: e.miscDetail || e.client || 'Client', head: e.head || 'Expense', amt: Number(e.amount) }));
  const cbInItems = (cashbook || []).filter(c => c && c.date === isoDate && c.type === 'in' && Number(c.amount || 0) > 0)
    .map(c => ({ title: c.title || 'Income', amt: Number(c.amount) }));
  const cbOutItems = (cashbook || []).filter(c => c && c.date === isoDate && c.type === 'out' && Number(c.amount || 0) > 0)
    .map(c => ({ title: c.title || 'Office Expense', amt: Number(c.amount) }));

  const feeSum = feeItems.reduce((s, x) => s + x.amt, 0);
  const expRecSum = expRecItems.reduce((s, x) => s + x.amt, 0);
  const cbInSum = cbInItems.reduce((s, x) => s + x.amt, 0);
  const cbOutSum = cbOutItems.reduce((s, x) => s + x.amt, 0);
  const totalIn = feeSum + expRecSum + cbInSum;
  return { feeItems, expRecItems, expDueItems, cbInItems, cbOutItems, feeSum, expRecSum, cbInSum, cbOutSum, totalIn, net: totalIn - cbOutSum, hasAny: (totalIn > 0 || cbOutSum > 0 || expDueItems.length > 0) };
}

function renderMoneyBreakdownHtml(isoDate, mb) {
  if (!mb || !mb.hasAny) {
    return `<div style="font-size:0.83rem; color:var(--muted); margin-top:4px;">• इस तारीख (${niceDate(isoDate)}) पर कोई फीस, एक्सपेंस या कैशबुक लेनदेन दर्ज नहीं है।</div>`;
  }
  const lines = [];
  mb.feeItems.forEach(x => lines.push(`• <b>फीस प्राप्त:</b> ${escapeHtml(x.client)} — <b style="color:var(--ok);">₹${x.amt.toLocaleString('en-IN')}</b> (${escapeHtml(x.mode)})`));
  mb.expRecItems.forEach(x => lines.push(`• <b>एक्सपेंस प्राप्त:</b> ${escapeHtml(x.client)} (${escapeHtml(x.head)}) — <b style="color:var(--primary);">₹${x.amt.toLocaleString('en-IN')}</b>`));
  mb.cbInItems.forEach(x => lines.push(`• <b>कैशबुक आमदनी:</b> ${escapeHtml(x.title)} — <b style="color:var(--ok);">₹${x.amt.toLocaleString('en-IN')}</b>`));
  mb.cbOutItems.forEach(x => lines.push(`• <b>दफ़्तर खर्चा:</b> ${escapeHtml(x.title)} — <b style="color:var(--danger);">−₹${x.amt.toLocaleString('en-IN')}</b>`));
  return `<div style="margin-top:6px; padding:9px 11px; border-radius:12px; background:var(--ok-bg); border-left:3.5px solid var(--ok); font-size:0.83rem; line-height:1.55;">
    <b>💰 कुल पैसा आया: ₹${mb.totalIn.toLocaleString('en-IN')}</b> (फीस ₹${mb.feeSum.toLocaleString('en-IN')} + एक्सपेंस प्राप्त ₹${mb.expRecSum.toLocaleString('en-IN')}${mb.cbInSum > 0 ? ` + आमदनी ₹${mb.cbInSum.toLocaleString('en-IN')}` : ''})${mb.cbOutSum > 0 ? ` • <b style="color:var(--danger);">दफ़्तर खर्चा: ₹${mb.cbOutSum.toLocaleString('en-IN')}</b>` : ''}<br>
    ${lines.join('<br>')}
  </div>`;
}

function getAllRecordedTransactionDates() {
  const ds = new Set();
  for (const f of (feeLedger || [])) {
    if (Array.isArray(f.payments) && f.payments.length) f.payments.forEach(p => { if (p && p.date) ds.add(p.date); });
    else if (f && f.date && Number(f.receivedFee || 0) > 0) ds.add(f.date);
  }
  for (const e of (expenseLedger || [])) { if (e && e.date) ds.add(e.date); }
  for (const c of (cashbook || [])) { if (c && c.date) ds.add(c.date); }
  return [...ds].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort((a, b) => b.localeCompare(a));
}

// FORENSIC 7-SOURCE CHAMBER DATABASE SEARCH BY EXACT DATE (CASES + EXACT DAILY MONEY + AUDIT LOG!)
function findAllCasesForDate(isoDate) {
  const hitsMap = new Map();
  const addHit = (t, reason) => {
    if (!t) return;
    if (!hitsMap.has(t.id)) hitsMap.set(t.id, { task: t, reasons: [] });
    const entry = hitsMap.get(t.id);
    if (reason && !entry.reasons.includes(reason)) entry.reasons.push(reason);
  };

  for (const t of tasks) {
    if (t.date === isoDate) addHit(t, `नियत तिथि (${t.stage || 'पेशी'})`);
    if (Array.isArray(t.history)) {
      t.history.filter(h => h && h.date === isoDate).forEach(h => {
        addHit(t, `इतिहास: ${h.stage || 'पेशी'}${h.orderSummary ? ' — ' + h.orderSummary : ''}`);
      });
    }
    if (t.disposalDate === isoDate) addHit(t, `⚖️ निस्तारित (${t.disposalType || 'Disposed'})`);
    if (!hitsMap.has(t.id) && t.id && Number(t.id) > 1500000000000) {
      try {
        if (formatDateObj(new Date(Number(t.id))) === isoDate && t.type === 'court') {
          addHit(t, `इस तिथि को डायरी में दर्ज (वर्तमान अगली तारीख: ${niceDate(t.date)})`);
        }
      } catch (e) {}
    }
  }

  Object.keys(waSentMap || {}).forEach(k => {
    if (k.includes('_' + isoDate)) {
      const cid = Number(k.split('_')[0]);
      const t = tasks.find(x => x.id === cid);
      if (t) addHit(t, `WhatsApp रिकॉर्ड (${niceDate(isoDate)})`);
    }
  });
  Object.keys(parchiSentMap || {}).forEach(k => {
    if (k.includes('_' + isoDate + '_')) {
      const cid = Number(k.split('_')[0]);
      const t = tasks.find(x => x.id === cid);
      if (t) addHit(t, `पेशी पर्ची रिकॉर्ड (${niceDate(isoDate)})`);
    }
  });

  const allAudit = getAllUnifiedPermanentEvents();
  const niceDtStr = niceDate(isoDate).toLowerCase();
  const auditHits = allAudit.filter(ev => {
    const sameDay = ev.at && formatDateObj(new Date(ev.at)) === isoDate;
    const mentionsDate = ev.summary && (ev.summary.toLowerCase().includes(isoDate) || ev.summary.toLowerCase().includes(niceDtStr));
    if (mentionsDate && ev.caseId) {
      const t = tasks.find(x => x.id === Number(ev.caseId));
      if (t) addHit(t, `लॉग रिकॉर्ड: ${ev.summary.slice(0, 70)}`);
    }
    return sameDay || mentionsDate;
  });

  const money = getDateMoneyBreakdown(isoDate);
  return { hits: [...hitsMap.values()], auditHits, money };
}

function findBestCaseInQuery(raw) {
  const lowRaw = cleanSearchTokenStr(raw);
  let bestCase = null, bestScore = 0;
  for (const c of tasks.filter(x => x.type === 'court')) {
    let sc = 0;
    const ct = cleanSearchTokenStr(c.title), cn = cleanSearchTokenStr(c.caseNo), cp = cleanSearchTokenStr(c.person);
    if (ct && ct.length >= 3 && lowRaw.includes(ct)) sc += 120;
    if (cn && cn.length >= 2 && lowRaw.includes(cn)) sc += 100;
    if (cp && cp.length >= 3 && lowRaw.includes(cp)) sc += 60;
    ct.split(' ').filter(w => w.length >= 3 && w !== 'state' && w !== 'vs').forEach(w => { if (lowRaw.includes(w)) sc += 22; });
    if (sc > bestScore) { bestScore = sc; bestCase = c; }
  }
  return bestScore >= 22 ? bestCase : null;
}

async function tryLocalCommand(text) {
  const raw = (text || '').trim(), low = raw.toLowerCase();
  const isMoneyQ = /(पैसा|पैसे|रुपए|रुपये|फीस|कमाई|आमदनी|इनकम|एक्सपेंस|खर्चा|कैश|हिसाब|collection|money|cash|fee|fees|income|payment|paid|received|kitne paise)/i.test(raw);
  const isMutationVerb = /(नया केस|जोड़ो|जोड़ दो|डाल दो|अपडेट करो|बदलो|भर दो|सेव करो|डिस्पोज करो|रिमाइंडर लगा|add case|create|remind me)/i.test(raw);

  // 1. Instant Multi-Section Serial Conversion (Chat allows both BNS/BNSS and explicit IPC/CrPC lookups!)
  if (raw.length < 150 && !isMutationVerb && !/(अगली तारीख|तारीख.*कर|फीस.*जमा|हाजिरी माफी.*बना)/i.test(raw)) {
    const serialConv = convertLegalSectionsSerial(raw, true);
    if (serialConv && (/(bns|bnss|bsa|ipc|crpc|iea|धारा|कन्वर्जन|पुरानी|नई|convert)/i.test(raw) || serialConv.allDetailed.length >= 2)) {
      const rowsHtml = serialConv.allDetailed.map((x, idx) =>
        `<div style="padding:5px 0; border-bottom:1px dashed var(--border);"><b>${idx + 1}. ${escapeHtml(x.srcAct)} ${escapeHtml(x.src)}</b>  ⇄  <b style="color:var(--primary);">${escapeHtml(x.targetAct)} ${escapeHtml(x.dst)}</b><br><small style="color:var(--muted);">${escapeHtml(x.desc || '')}</small></div>`
      ).join('');
      const h = `<b>⚖️ क्रमशः धारा कन्वर्जन (Serial Conversion):</b><div class="drawer-sec-conv-strip" style="margin:6px 0;"><b>${escapeHtml(serialConv.serialText)}</b></div>${rowsHtml}`;
      return { handled: true, reply: `${serialConv.serialText}\n${serialConv.pairedText}`, html: h };
    }
  }

  // 2. INSTANT 1-TAP COURT DRAFT GENERATOR INSIDE CHAT
  if (/(हाजिरी माफी|haziri mafi|स्थगन|adjournment|नकल सवाल|मुआयना)/i.test(raw) && /(बना|लिख|ड्राफ्ट|तैयार|दे दो|draft|generate|application)/i.test(raw)) {
    const target = findBestCaseInQuery(raw) || tasks.find(x => x.type === 'court' && x.status === 'pending');
    const kind = /(स्थगन|adjournment)/i.test(raw) ? 'adjournment' : (/(नकल|मुआयना)/i.test(raw) ? 'nakal' : 'haziri');
    const draft = buildCourtApplicationDraftText(target, kind, '');
    const draftId = 'aiDraft_' + Date.now();
    return {
      handled: true,
      reply: draft,
      html: `<b>📜 तैयार कोर्ट प्रार्थना पत्र (${target ? escapeHtml(target.title) : 'सामान्य'}):</b><div id="${draftId}" class="court-draft-paper" style="margin-top:8px; max-height:260px;">${escapeHtml(draft)}</div><div class="ai-mini-actions"><button type="button" class="btn btn-primary btn-sm" onclick="copyText('${draftId}')">📋 कॉपी करें</button><button type="button" class="btn btn-wa btn-sm" onclick="shareTextToWhatsApp('${draftId}')">WhatsApp (टाइपिस्ट)</button>${target ? `<button type="button" class="btn btn-outline btn-sm" onclick="closeChatSheet(); openCourtDraftModal(${target.id},'${kind}')">फुल स्क्रीन / प्रिंट</button>` : ''}</div>`
    };
  }

  // 3. INSTANT FREE OFFLINE DATE UPDATE COMMAND
  const isUpdateDateCmd = /(अगली तारीख|तारीख.*(?:कर दो|अपडेट|बदल|भर|सेट|fix|update|change)|next date)/i.test(raw);
  const extractedDates = extractQueryDatesFromText(raw);
  if (isUpdateDateCmd && extractedDates.length === 1 && hasPerm('act_update_date')) {
    const targetIso = extractedDates[0];
    const bestCase = findBestCaseInQuery(raw);
    if (bestCase) {
      ensureCaseSecurityKeys(bestCase);
      bestCase.history = Array.isArray(bestCase.history) ? bestCase.history : [];
      if (bestCase.date && !bestCase.history.some(h => h && h.date === bestCase.date)) {
        bestCase.history.push({ date: bestCase.date, stage: bestCase.stage || 'Previous Date', orderSummary: bestCase.lastOrderSummary || '' });
      }
      bestCase.history.push({ date: targetIso, stage: bestCase.stage || 'Updated via AI Junior' });
      bestCase.date = targetIso;
      bestCase.status = 'pending';
      storeSet('sarthi_v3_tasks', tasks);
      renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary();
      await syncRemindersToSW();
      recordPrincipalAudit('case', `AI से तारीख बदली: ${bestCase.title} → ${niceDate(targetIso)}`, bestCase.id, bestCase.title);
      autoSyncToCloud(bestCase.id, null, { type: 'date_update', caseTitle: bestCase.title, date: targetIso, stage: bestCase.stage || '', at: new Date().toISOString() });
      return {
        handled: true,
        reply: `✔ अगली तारीख अपडेट: ${bestCase.title} → ${niceHindiFullDate(targetIso)}`,
        html: `<b>✔ अगली तारीख अपडेट + क्लाइंट पोर्टल लाइव सिंक हो गया!</b>${buildAiInteractiveCaseCardHtml(bestCase, 'नई नियत तिथि: ' + niceHindiFullDate(targetIso))}`
      };
    }
  }

  // 4. INSTANT FREE OFFLINE FEE / EXPENSE RECORDING
  const amtM = convertDevanagariDigits(raw).match(/\b(\d{2,7})\b/);
  if (amtM && /(फीस.*(?:जमा|मिली|प्राप्त|लिख|दर्ज)|fee.*(?:paid|received|add))/i.test(raw) && !/(कितन|बताओ|दिखाओ|\?)/i.test(raw) && hasPerm('act_add_fee')) {
    const amt = Number(amtM[1]);
    const target = findBestCaseInQuery(raw);
    if (target && amt > 0) {
      const res = upsertFeeFromAI({ case_id: target.id, title_match: target.title, client: target.title, receivedFee: amt, is_installment: true, date: todayStr(0), note: 'Recorded via AI Chat' });
      if (res) {
        storeSet('asr_v5_fees', feeLedger);
        renderAccountsAll(); renderDashboard(); renderDiary(); refreshClientDropdowns();
        syncFeeUpdateToClients(res.caseId, res.client, res.phone);
        const h = `<b>✔ फीस दर्ज व क्लाइंट पोर्टल लाइव सिंक हो गया!</b><br>• मुकदमा: <b>${escapeHtml(res.client)}</b><br>• अभी जमा: ₹${amt.toLocaleString('en-IN')} • कुल जमा: ₹${res.receivedFee.toLocaleString('en-IN')} / तय ₹${res.totalFee.toLocaleString('en-IN')} • बकाया: <b>₹${res.due.toLocaleString('en-IN')}</b>`;
        return { handled: true, reply: h.replace(/<[^>]+>/g, ''), html: h };
      }
    }
  }
  if (amtM && /(एक्सपेंस|खर्चा|हाजिरी माफी|नकल).*(?:दर्ज|लिख|जोड़|प्राप्त|जमा|add)/i.test(raw) && !/(कितन|बताओ|दिखाओ|\?)/i.test(raw) && hasPerm('act_manage_expense')) {
    const amt = Number(amtM[1]);
    const target = findBestCaseInQuery(raw);
    if (target && amt > 0) {
      const head = /हाजिरी/i.test(raw) ? 'हाजिरी माफी (Haziri Mafi)' : (/नकल/i.test(raw) ? 'नकल शुल्क (Copying/Nakal)' : 'Expense Received');
      expenseLedger.unshift({ id: Date.now(), client: target.title, miscDetail: '', phone: target.phone || '', head, amount: amt, date: todayStr(0), status: 'paid' });
      storeSet('asr_v5_expenses', expenseLedger);
      renderAccountsAll(); renderDashboard(); refreshClientDropdowns(); autoSyncToCloud();
      const h = `<b>✔ एक्सपेंस प्राप्त दर्ज!</b><br>• मुकदमा: <b>${escapeHtml(target.title)}</b> • मद: ${escapeHtml(head)} • राशि: <b style="color:var(--ok);">₹${amt.toLocaleString('en-IN')}</b>`;
      return { handled: true, reply: h.replace(/<[^>]+>/g, ''), html: h };
    }
  }

  // 5. EXACT DATE / MULTI-DATE / RANGE CASES + EXACT DAILY MONEY REPORT (100% FREE & INSTANT!)
  if (extractedDates.length > 0 && !isMutationVerb) {
    let htmlParts = [], plainParts = [], totalFound = 0, grandMoneyIn = 0, grandMoneyOut = 0;

    for (const iso of extractedDates) {
      const { hits, auditHits, money } = findAllCasesForDate(iso);
      totalFound += hits.length;
      grandMoneyIn += money.totalIn;
      grandMoneyOut += money.cbOutSum;
      if (extractedDates.length > 4 && !hits.length && !auditHits.length && !money.hasAny) continue;

      let secHtml = `<div style="margin-top:8px;"><b style="color:var(--primary);">📅 ${niceHindiFullDate(iso)} (${niceDate(iso)})</b>`;
      let secPlain = `📅 ${niceHindiFullDate(iso)}: कुल पैसा आया ₹${money.totalIn}, मुकदमे ${hits.length}`;

      if (isMoneyQ) {
        secHtml += renderMoneyBreakdownHtml(iso, money);
        if (hits.length) secHtml += `<div style="font-size:0.78rem; color:var(--muted); margin-top:4px;">इस तारीख के मुकदमे (${hits.length}): ${hits.map(h => escapeHtml(h.task.title)).join(', ')}</div>`;
      } else {
        if (money.hasAny) secHtml += renderMoneyBreakdownHtml(iso, money);
        if (hits.length) {
          secHtml += `<div style="font-size:0.80rem; font-weight:800; color:var(--text-strong); margin-top:5px;">मुकदमे (${hits.length}):</div>` + hits.map(h => buildAiInteractiveCaseCardHtml(h.task, h.reasons.join(' • '))).join('');
        } else if (!money.hasAny) {
          secHtml += `<div style="font-size:0.84rem; color:var(--muted); margin-top:4px;">• इस तारीख पर कोई मुकदमा या लेनदेन दर्ज नहीं मिला।</div>`;
        }
        if (auditHits.length) {
          secHtml += `<div style="font-size:0.78rem; color:var(--muted); margin-top:6px;"><b>📝 चैंबर लॉग (${auditHits.length}):</b><br>` +
            auditHits.slice(0, 6).map(a => `• [${fmtShortStamp(a.at)}] <b>${escapeHtml(a.actorName)}</b>: ${escapeHtml(a.summary)}`).join('<br>') + `</div>`;
        }
      }
      secHtml += `</div>`;
      htmlParts.push(secHtml);
      plainParts.push(secPlain);
    }

    const summaryBanner = isMoneyQ
      ? `<b>💰 तिथिवार आमदनी / प्राप्त धन रिपोर्ट — कुल पैसा आया: <span style="color:var(--ok);">₹${grandMoneyIn.toLocaleString('en-IN')}</span>${grandMoneyOut > 0 ? ` • खर्चा: ₹${grandMoneyOut.toLocaleString('en-IN')}` : ''}</b>`
      : `<b>⚡ तिथिवार संपूर्ण रिपोर्ट (${totalFound} मुकदमे${grandMoneyIn > 0 ? ` • कुल प्राप्त ₹${grandMoneyIn.toLocaleString('en-IN')}` : ''}):</b>`;

    if (!htmlParts.length) {
      const emptyTxt = `चुनी गई तिथियों (${niceDate(extractedDates[0])} से ${niceDate(extractedDates[extractedDates.length - 1])}) में कोई मुकदमा या पैसा दर्ज नहीं मिला।`;
      return { handled: true, reply: emptyTxt, html: `${summaryBanner}<br><div style="margin-top:5px; color:var(--muted);">${escapeHtml(emptyTxt)}</div>` };
    }
    return { handled: true, reply: plainParts.join('\n'), html: summaryBanner + htmlParts.join('<hr style="border:none;border-top:1px dashed var(--border);margin:9px 0;">') };
  }

  // 6. GENERAL "पिछली तारीख / पुरानी तारीख में कितने पैसे आए?" (WITHOUT SPECIFIC DATE -> SHOWS ALL RECENT PAST TRANSACTION DATES!)
  if (/(पिछली|पुरानी|बीती|previous|past|old)/i.test(raw) && isMoneyQ && !isMutationVerb) {
    const today = todayStr(0);
    const allDates = getAllRecordedTransactionDates().filter(d => d <= today);
    if (!allDates.length) {
      return { handled: true, reply: 'अभी किसी पिछली तारीख में कोई फीस, एक्सपेंस या कैशबुक एंट्री दर्ज नहीं है।', html: '<b>💰 पिछली तारीखों का पैसा रिकॉर्ड</b><br>अभी तक खातों में किसी पिछली तारीख का लेनदेन दर्ज नहीं है।' };
    }
    let grandIn = 0;
    const parts = allDates.slice(0, 12).map(iso => {
      const mb = getDateMoneyBreakdown(iso);
      grandIn += mb.totalIn;
      return `<div style="margin-top:8px;"><b style="color:var(--primary);">📅 ${niceHindiFullDate(iso)} (${niceDate(iso)})</b>${renderMoneyBreakdownHtml(iso, mb)}</div>`;
    });
    const hdr = `<b>💰 पिछली तारीखों में प्राप्त कुल पैसा (अंतिम ${Math.min(12, allDates.length)} लेनदेन तिथियाँ • कुल ₹${grandIn.toLocaleString('en-IN')}):</b>`;
    return { handled: true, reply: `पिछली तिथियों में कुल ₹${grandIn.toLocaleString('en-IN')} प्राप्त।`, html: hdr + parts.join('') };
  }

  // 7. GENERAL "पिछली तारीख / पुरानी तारीख के केस" (WITHOUT SPECIFIC DATE -> SHOWS ALL PAST HEARING DATES & RECENT LOGS!)
  if (/(पिछली\s*तारीख|पुरानी\s*तारीख|पिछली\s*पेशी|पुराने\s*केस|previous\s*date|past\s*hearings?|past\s*dates?)/i.test(raw) && !isMutationVerb) {
    const today = todayStr(0);
    const pastHits = [];
    for (const t of tasks.filter(x => x.type === 'court')) {
      const pastDates = [];
      if (t.date && t.date < today) pastDates.push(`${niceDate(t.date)} (वर्तमान/पेंडिंग)`);
      if (Array.isArray(t.history)) {
        t.history.filter(h => h && h.date && h.date < today).forEach(h => {
          const lbl = `${niceDate(h.date)}${h.stage ? ' — ' + h.stage : ''}${h.orderSummary ? ' (' + h.orderSummary + ')' : ''}`;
          if (!pastDates.includes(lbl)) pastDates.push(lbl);
        });
      }
      if (pastDates.length) {
        const latestPastIso = [t.date < today ? t.date : '', ...(t.history || []).map(h => (h && h.date && h.date < today) ? h.date : '')].filter(Boolean).sort().pop() || '';
        pastHits.push({ t, pastDates, latestPastIso });
      }
    }
    pastHits.sort((a, b) => b.latestPastIso.localeCompare(a.latestPastIso));
    const recentAudit = getAllUnifiedPermanentEvents().filter(e => e.at && e.at.slice(0, 10) <= today).slice(0, 8);
    const hdr = `<b>📅 पिछली तारीखों के मुकदमे व इतिहास (${pastHits.length} मुकदमे मिले):</b>`;
    const cards = pastHits.length
      ? pastHits.slice(0, 15).map(p => buildAiInteractiveCaseCardHtml(p.t, 'पिछली तारीखें: ' + p.pastDates.slice(-3).join(' | '))).join('')
      : '<div style="margin-top:5px; color:var(--muted);">डायरी में अभी कोई पुरानी तारीख दर्ज नहीं मिली। (नए केस की तारीख बदलते ही पुरानी तारीख अपने आप इतिहास में सेव होती है।)</div>';
    const auditHtml = recentAudit.length ? `<div style="font-size:0.79rem; color:var(--muted); margin-top:8px;"><b>📝 हालिया चैंबर गतिविधि:</b><br>` + recentAudit.map(a => `• [${fmtShortStamp(a.at)}] ${escapeHtml(a.summary)}`).join('<br>') + `</div>` : '';
    return { handled: true, reply: `पिछली तारीखों वाले ${pastHits.length} मुकदमे मिले।`, html: hdr + cards + auditHtml };
  }

  // 8. WHOLE MONTH CASE OR MONEY QUERY ("नवंबर 2026 में कितने पैसे आए" / "दिसंबर के मुकदमे")
  const wholeYm = !isMutationVerb ? extractWholeMonthQuery(raw) : null;
  if (wholeYm && (isMoneyQ || /(मुकदमे|मुकदमा|केस|पेशी|लिस्ट|सूची|cases|list|show|बताओ|दिखाओ)/i.test(raw))) {
    if (isMoneyQ) {
      const mDates = getAllRecordedTransactionDates().filter(d => d.startsWith(wholeYm));
      let mIn = 0, mOut = 0;
      const mParts = mDates.map(iso => {
        const mb = getDateMoneyBreakdown(iso);
        mIn += mb.totalIn; mOut += mb.cbOutSum;
        return `<div style="margin-top:7px;"><b style="color:var(--primary);">📅 ${niceDate(iso)}</b>${renderMoneyBreakdownHtml(iso, mb)}</div>`;
      });
      const hdr = `<b>💰 माह ${wholeYm} की कुल आमदनी: <span style="color:var(--ok);">₹${mIn.toLocaleString('en-IN')}</span>${mOut > 0 ? ` • खर्चा: ₹${mOut.toLocaleString('en-IN')}` : ''} (${mDates.length} तिथियाँ):</b>`;
      return { handled: true, reply: `माह ${wholeYm}: कुल ₹${mIn.toLocaleString('en-IN')}`, html: hdr + (mParts.length ? mParts.join('') : '<div style="margin-top:6px; color:var(--muted);">इस माह कोई लेनदेन दर्ज नहीं मिला।</div>') };
    }
    const mHits = tasks.filter(t => (t.date || '').startsWith(wholeYm) || (t.disposalDate || '').startsWith(wholeYm) || (Array.isArray(t.history) && t.history.some(h => h && (h.date || '').startsWith(wholeYm))))
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const hdr = `<b>📅 माह ${wholeYm} के संपूर्ण मुकदमे (${mHits.length}):</b>`;
    const bodyHtml = mHits.length
      ? mHits.slice(0, 30).map(c => buildAiInteractiveCaseCardHtml(c)).join('')
      : `<div style="margin-top:6px; color:var(--muted);">इस माह (${wholeYm}) में कोई मुकदमा दर्ज नहीं मिला।</div>`;
    return { handled: true, reply: `माह ${wholeYm}: ${mHits.length} मुकदमे`, html: hdr + bodyHtml };
  }

  // 9. PENDING DATE DEMAND / OVERDUE CASES
  if (/(तारीख बाकी|पेंडिंग तारीख|छूटी तारीख|overdue|pending date|date demand)/i.test(low)) {
    const pend = tasks.filter(isDateUpdatePending).sort((a, b) => a.date.localeCompare(b.date));
    const hdr = `<b>🔴 अगली तारीख भरना बाकी (${pend.length} फाइलें):</b>`;
    return {
      handled: true,
      reply: `तारीख बाकी: ${pend.length} फाइलें`,
      html: hdr + (pend.length ? pend.map(c => buildAiInteractiveCaseCardHtml(c, 'पिछली तारीख: ' + niceDate(c.date))).join('') : '<div style="margin-top:5px;">सभी मुकदमों की तारीखें अपडेटेड हैं ✔</div>')
    };
  }

  // 10. DISPOSED CASES LIST
  if (/(disposed|डिस्पोज|निस्तारित)/i.test(low) && !isMutationVerb) {
    const disp = tasks.filter(t => t.status === 'disposed' || t.disposed);
    const hdr = `<b>⚖️ निस्तारित मुकदमे (${disp.length}):</b>`;
    return {
      handled: true,
      reply: `निस्तारित मुकदमे: ${disp.length}`,
      html: hdr + (disp.length ? disp.map(c => buildAiInteractiveCaseCardHtml(c, `${c.disposalType || 'Disposed'} • ${niceDate(c.disposalDate || c.date)}`)).join('') : '<div style="margin-top:5px;">अभी कोई मुकदमा Disposed श्रेणी में नहीं है।</div>')
    };
  }

  // 11. TOTAL / ALL ACTIVE CASES SUMMARY
  if (/(कुल कितने केस|कुल मुकदमे|सभी केस|all cases|how many cases|kitne case|कितने मुकदमे)/i.test(low)) {
    const act = tasks.filter(t => t.type === 'court' && t.status === 'pending');
    const disp = tasks.filter(t => t.status === 'disposed' || t.disposed);
    const done = tasks.filter(t => t.status === 'done');
    const todayCnt = act.filter(t => t.date === todayStr(0)).length;
    const hdr = `<b>📊 चैंबर केस सारांश:</b><br>• कुल सक्रिय कोर्ट केस: <b>${act.length}</b><br>• आज की पेशियाँ: <b>${todayCnt}</b><br>• निस्तारित (Disposed): <b>${disp.length}</b> • पूर्ण: <b>${done.length}</b>`;
    const sample = act.slice(0, 8).map(c => buildAiInteractiveCaseCardHtml(c)).join('');
    return { handled: true, reply: `सक्रिय केस: ${act.length}, आज: ${todayCnt}, निस्तारित: ${disp.length}`, html: hdr + sample };
  }

  // 12. CHAMBER CASH & EXPENSE RECEIVED SUMMARY + INDIVIDUAL CLIENT FEE LOOKUP
  if (isMoneyQ && !isMutationVerb && !/\d{3,}/.test(raw)) {
    const specificFees = feeLedger.filter(f => {
      const nm = cleanSearchTokenStr(f.miscDetail || f.client);
      return nm.length >= 3 && cleanSearchTokenStr(raw).includes(nm);
    });
    if (specificFees.length) {
      const txt = specificFees.map(f => {
        const due = Math.max(0, Number(f.totalFee || 0) - Number(f.receivedFee || 0));
        return `• <b>${escapeHtml(f.miscDetail || f.client)}</b><br>तय फीस: ₹${Number(f.totalFee || 0).toLocaleString('en-IN')} | जमा: <b style="color:var(--ok);">₹${Number(f.receivedFee || 0).toLocaleString('en-IN')}</b> | बकाया: <b style="color:${due > 0 ? 'var(--danger)' : 'var(--ok)'};">₹${due.toLocaleString('en-IN')}</b>`;
      }).join('<br><br>');
      return { handled: true, reply: txt.replace(/<[^>]+>/g, ''), html: `<b>💰 क्लाइंट फीस विवरण:</b><br><br>${txt}` };
    }
    const tot = getAccountTotals();
    const cbIn = cashbook.filter(c => c.type === 'in').reduce((s, c) => s + Number(c.amount || 0), 0);
    const cbOut = cashbook.filter(c => c.type === 'out').reduce((s, c) => s + Number(c.amount || 0), 0);
    const netCash = (tot.feeRec + cbIn) - cbOut;
    const recentDates = getAllRecordedTransactionDates().slice(0, 5);
    const dailySnap = recentDates.map(iso => {
      const mb = getDateMoneyBreakdown(iso);
      return `• <b>${niceDate(iso)}:</b> कुल प्राप्त ₹${mb.totalIn.toLocaleString('en-IN')}${mb.cbOutSum > 0 ? ` (खर्चा ₹${mb.cbOutSum.toLocaleString('en-IN')})` : ''}`;
    }).join('<br>');
    const outHtml = `<b>💰 चैंबर कैश व एक्सपेंस प्राप्त सारांश:</b><br>• <b>चैंबर कैश (Net):</b> ₹${netCash.toLocaleString('en-IN')}<br>• कुल प्राप्त फीस + आमदनी: ₹${(tot.feeRec + cbIn).toLocaleString('en-IN')}<br>• दफ़्तर खर्चा: ₹${cbOut.toLocaleString('en-IN')}<br>• <b>एक्सपेंस प्राप्त (Expense Received):</b> ₹${tot.expRec.toLocaleString('en-IN')}${dailySnap ? '<br><br><b>तिथिवार हालिया आमदनी:</b><br>' + dailySnap : ''}`;
    return { handled: true, reply: outHtml.replace(/<[^>]+>/g, '\n'), html: outHtml };
  }

  // 13. INSTANT REMINDER CREATION
  if (/(remind|रिमाइंडर|याद दिला|अलार्म|दवाई)/i.test(raw) && !low.includes('show') && !low.includes('दिखा') && raw.length < 160) {
    const perm = await ensureNotificationPermission(true), isDaily = /(daily|every day|रोज|रोज़|प्रतिदिन|हर दिन)/i.test(raw), isTmrw = /(tomorrow|कल)/i.test(raw);
    let dateVal = isTmrw ? todayStr(1) : todayStr(0), timeStr = '';
    const relMinM = raw.match(/(?:in\s+)?(\d{1,3})\s*(?:minutes?|mins?|मिनट)\s*(?:बाद|baad|later)?/i), hiTimeM = raw.match(/(\d{1,2})\s*बजकर\s*(\d{1,2})\s*मिनट/i), stdTimeM = raw.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|बजे)?/i);
    if (relMinM && /(बाद|baad|later|in\s+\d+)/i.test(raw)) {
      const dt = new Date(Date.now() + Math.max(1, parseInt(relMinM[1], 10)) * 60000); dateVal = formatDateObj(dt); timeStr = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
    } else if (hiTimeM) {
      let hh = parseInt(hiTimeM[1], 10), mm = parseInt(hiTimeM[2], 10); if (/(शाम|evening|रात|night|दोपहर|pm)/i.test(raw) && hh < 12) hh += 12; timeStr = `${String(Math.min(23, hh)).padStart(2, '0')}:${String(Math.min(59, mm)).padStart(2, '0')}`;
    } else if (stdTimeM) {
      let hh = parseInt(stdTimeM[1], 10), mm = parseInt(stdTimeM[2] || '0', 10), mer = (stdTimeM[3] || '').toLowerCase();
      if (mer === 'pm' && hh < 12) hh += 12; if (mer === 'am' && hh === 12) hh = 0; if (!mer && /(शाम|evening|रात|night|दोपहर)/i.test(raw) && hh < 12) hh += 12;
      timeStr = `${String(Math.min(23, hh)).padStart(2, '0')}:${String(Math.min(59, mm)).padStart(2, '0')}`;
    } else { const dt = new Date(Date.now() + 5 * 60000); timeStr = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`; }

    const typeVal = /(medicine|tablet|दवा|दवाई)/i.test(raw) ? 'medicine' : 'life';
    let cleanTitle = raw.replace(/(remind me to|set a|add a|daily|reminder for|reminder|रिमाइंडर लगाओ|रिमाइंडर लगा दो|रिमाइंडर|याद दिलाओ|रोज़|रोज|कल|आज अभी|शाम|सुबह|दोपहर|रात|का|की|in\s+\d+\s*(?:minutes?|mins?)|\d+\s*मिनट\s*बाद|\d{1,2}\s*बजकर\s*\d{1,2}\s*मिनट|at\s*\d{1,2}(:\d{2})?\s*(am|pm)?|\d{1,2}(:\d{2})?\s*(am|pm|बजे)?)/gi, '').replace(/\s+/g, ' ').trim();
    if (!cleanTitle || cleanTitle.length < 2) cleanTitle = typeVal === 'medicine' ? 'दवाई खानी है' : 'Important Reminder';
    const newId = Date.now();
    tasks.push({ id: newId, type: typeVal, repeat: isDaily ? 'daily' : 'once', title: cleanTitle, court: '', stage: '', date: dateVal, time: timeStr, person: '', phone: '', status: 'pending', lastCompletedDate: null, history: [{ date: dateVal, stage: 'Instant Reminder' }] });
    storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); renderDiary(); await syncRemindersToSW(); autoSyncToCloud();
    const reply = `रिमाइंडर सहेजा गया!\n• कार्य: ${cleanTitle}\n• तारीख: ${niceDate(dateVal)}\n• समय: ${formatTime12(timeStr)}${isDaily ? ' (रोज़ाना)' : ''}`;
    return { handled: true, taskId: newId, needPerm: perm !== 'granted', reply, html: escapeHtml(reply).replace(/\n/g, '<br>') };
  }

  // 14. FREE INSTANT CASE / CLIENT / COURT / SECTION NATURAL LOOKUP
  if (!isMutationVerb && raw.length >= 2) {
    const cleanQ = cleanSearchTokenStr(raw)
      .replace(/\b(case|cases|status|detail|details|show|find|list|tell|court|section|ke|ka|ki|mein|me|kya|hai|hain|batao|dikhao|मुकदमा|मुकदमे|केस|का|की|के|में|क्या|है|हैं|बताओ|दिखाओ|स्टेटस|विवरण|कोर्ट|धारा|कब)\b/gi, ' ')
      .replace(/\s+/g, ' ').trim();
    if (cleanQ.length >= 2) {
      const matched = tasks.map(t => ({ t, s: scoreTaskSearch(t, cleanQ) })).filter(x => x.s >= 25).sort((a, b) => b.s - a.s);
      if (matched.length > 0 && ((!cleanKey(settings.apiKey) && !cleanKey(settings.groqKey) && !cleanKey(settings.orKey)) || /(स्टेटस|विवरण|तारीख|कब|दिखाओ|बताओ|status|detail|date|court|find|show)/i.test(raw))) {
        const top = matched.slice(0, 8);
        const hdr = `<b>⚡ "${escapeHtml(cleanQ)}" से जुड़े ${matched.length} मुकदमे मिले:</b>`;
        return {
          handled: true,
          reply: top.map(x => `${x.t.title} (${niceDate(x.t.date)})`).join('\n'),
          html: hdr + top.map(x => buildAiInteractiveCaseCardHtml(x.t)).join('')
        };
      }
    }
  }

  return { handled: false };
}

function renderChatHistory() {
  const box = document.getElementById('chatBox');
  if (!box) return;
  if (!Array.isArray(chatHistory)) chatHistory = [];
  if (!chatHistory.length) {
    box.innerHTML = `<div class="msg msg-bot"><b>✦ ASR Smart Junior v40 (Local Senior + Cloud AI)</b> तैयार है।<br><br>आप कुछ भी सीधे पूछें या आदेश दें:<br>• <i>"1 दिसंबर को कितने पैसे आए?"</i> या <i>"पिछली तारीख में कितने पैसे आए?"</i><br>• <i>"पिछली तारीख के सभी मुकदमे दिखाओ"</i><br>• <i>"115(2), 352, 351(2), 109 BNS"</i> या <i>"173(4), 187, 482 BNSS"</i><br>• <i>"State vs Ramesh की अगली तारीख 15 दिसंबर कर दो"</i></div>`;
    box.scrollTop = 0;
    return;
  }
  box.innerHTML = chatHistory.map(m => {
    let tools = '';
    if (m.role === 'bot' && m.waHref) tools += `<a class="btn btn-wa btn-sm" href="${m.waHref}" target="_blank">${SVG.wa} Send WhatsApp</a>`;
    if (m.role === 'bot' && m.taskId) tools += `<button class="btn btn-outline btn-sm" onclick="addTaskToGoogleCal(${m.taskId})">${SVG.bell} Lock-Screen Alarm</button>`;
    if (m.role === 'bot' && m.needPerm) tools += `<button class="btn btn-primary btn-sm" onclick="testPhoneNotification()">Enable Notifications</button>`;
    return `<div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-bot'}">${m.html || escapeHtml(m.plain || '')}${tools ? `<div class="msg-tools">${tools}</div>` : ''}</div>`;
  }).join('');
  // CRITICAL UX FIX: Scroll to the TOP of the LATEST USER QUESTION so long answers ALWAYS read from Line #1 (NEVER drop at bottom!)
  requestAnimationFrame(() => {
    const users = box.querySelectorAll('.msg-user');
    if (users.length) {
      const lastU = users[users.length - 1];
      box.scrollTop = Math.max(0, lastU.offsetTop - 10);
    } else {
      box.scrollTop = 0;
    }
  });
}
function clearChatHistory() { if (!confirm('क्या आप चैट हिस्ट्री को डिलीट करना चाहते हैं?')) return; chatHistory = []; storeSet('sarthi_v3_chat', chatHistory); renderChatHistory(); }

function upsertFeeFromAI(feeObj, newlyCreatedCaseMap = null) {
  if (!feeObj || typeof feeObj !== 'object') return null;
  const today = todayStr(0);

  const rawTotal = Number(feeObj.totalFee ?? feeObj.total_fee ?? feeObj.agreedFee ?? feeObj.agreed_fee ?? feeObj.total ?? 0);
  const rawRec = Number(feeObj.receivedFee ?? feeObj.received_fee ?? feeObj.paid ?? feeObj.paid_fee ?? feeObj.received ?? feeObj.installment ?? feeObj.amount ?? 0);
  const isInstallment = Boolean(feeObj.is_installment || feeObj.isInstallment || (rawTotal <= 0 && rawRec > 0));
  if (rawTotal <= 0 && rawRec <= 0) return null;

  const explicitCaseId = Number(feeObj.case_id ?? feeObj.caseId ?? 0);
  const titleHint = String(feeObj.title_match ?? feeObj.case_title ?? feeObj.caseTitle ?? feeObj.title ?? '').trim();
  const clientHint = String(feeObj.client ?? feeObj.person ?? feeObj.name ?? titleHint).trim();
  const phoneHint = String(feeObj.phone || '').trim();
  const modeVal = String(feeObj.mode || 'Cash').trim() || 'Cash';
  const dtVal = /^\d{4}-\d{2}-\d{2}$/.test(feeObj.date || '') ? feeObj.date : today;
  const noteVal = String(feeObj.note || (isInstallment ? 'Installment via AI' : 'Fee via AI')).trim();

  let targetCase = null;
  if (explicitCaseId) targetCase = tasks.find(x => x.id === explicitCaseId && x.type === 'court');
  if (!targetCase && newlyCreatedCaseMap && titleHint) {
    const lowH = normalizeMatchStr(titleHint);
    for (const [k, obj] of newlyCreatedCaseMap.entries()) {
      if (k === lowH || k.includes(lowH) || lowH.includes(k)) { targetCase = obj; break; }
    }
  }
  if (!targetCase) {
    const searchKey = normalizeMatchStr(titleHint || clientHint);
    if (searchKey) {
      targetCase = tasks.find(x => x.type === 'court' && (
        normalizeMatchStr(x.title) === searchKey ||
        normalizeMatchStr(x.person) === searchKey ||
        normalizeMatchStr(x.title).includes(searchKey) ||
        searchKey.includes(normalizeMatchStr(x.title))
      ));
    }
  }
  if (!targetCase && phoneHint) {
    const ph = cleanPhone(phoneHint);
    if (ph.length >= 10) targetCase = tasks.find(x => x.type === 'court' && cleanPhone(x.phone) === ph);
  }

  const linkedCaseId = targetCase ? targetCase.id : null;
  const finalClient = targetCase ? targetCase.title : (clientHint || 'Client');
  const finalPhone = phoneHint || (targetCase ? (targetCase.phone || '') : '');

  let existing = targetCase ? getFeesForCase(targetCase)[0] : null;
  if (!existing && finalClient) {
    const lowC = normalizeMatchStr(finalClient);
    existing = feeLedger.find(f => normalizeMatchStr(f.client) === lowC);
  }

  if (existing) {
    if (linkedCaseId) existing.caseId = linkedCaseId;
    if (finalPhone && !existing.phone) existing.phone = finalPhone;
    const prevRec = Number(existing.receivedFee || 0);
    if (rawTotal > 0) existing.totalFee = rawTotal;
    if (isInstallment && rawRec > 0) {
      existing.receivedFee = prevRec + rawRec;
      existing.payments = existing.payments || [];
      existing.payments.push({ date: dtVal, amt: rawRec, mode: modeVal, note: noteVal });
    } else if (!isInstallment && rawRec > 0) {
      if (rawRec > prevRec) {
        existing.payments = existing.payments || [];
        existing.payments.push({ date: dtVal, amt: rawRec - prevRec, mode: modeVal, note: noteVal });
      }
      existing.receivedFee = rawRec;
    }
    if (Number(existing.totalFee || 0) < Number(existing.receivedFee || 0) && rawTotal <= 0) {
      existing.totalFee = existing.receivedFee;
    }
    existing.date = dtVal;
    existing.mode = modeVal;
    if (noteVal) existing.note = noteVal;
    return {
      caseId: existing.caseId || linkedCaseId,
      client: existing.client,
      phone: existing.phone || finalPhone,
      totalFee: Number(existing.totalFee || 0),
      receivedFee: Number(existing.receivedFee || 0),
      due: Math.max(0, Number(existing.totalFee || 0) - Number(existing.receivedFee || 0))
    };
  }

  const finalTotal = rawTotal > 0 ? rawTotal : rawRec;
  const newEntry = {
    id: Date.now() + Math.floor(Math.random() * 999),
    caseId: linkedCaseId,
    client: finalClient,
    miscDetail: '',
    phone: finalPhone,
    totalFee: finalTotal,
    receivedFee: rawRec,
    date: dtVal,
    mode: modeVal,
    note: noteVal,
    payments: rawRec > 0 ? [{ date: dtVal, amt: rawRec, mode: modeVal, note: noteVal }] : []
  };
  feeLedger.unshift(newEntry);
  return {
    caseId: linkedCaseId,
    client: finalClient,
    phone: finalPhone,
    totalFee: finalTotal,
    receivedFee: rawRec,
    due: Math.max(0, finalTotal - rawRec)
  };
}

async function sendChat(audioPart = null, displayLabel = null) {
  if (!requirePerm('act_use_ai')) return;
  const userText = (displayLabel || '').trim();
  if (!userText && !audioPart) return;

  // STEP 1: IMMEDIATELY RENDER USER QUESTION SO IT IS ALWAYS 100% VISIBLE!
  if (!Array.isArray(chatHistory)) chatHistory = [];
  chatHistory.push({ role: 'user', html: escapeHtml(userText || '🎙 Voice Command'), plain: userText || 'Voice Command' });
  storeSet('sarthi_v3_chat', chatHistory);
  renderChatHistory();

  const st = document.getElementById('chatStatus');
  if (st) st.textContent = 'प्रोसेस हो रहा है...';

  // STEP 2: RUN ULTRA-FAST 100% FREE LOCAL INTELLIGENCE ENGINE INSIDE SAFE TRY/CATCH!
  try {
    if (!audioPart) {
      const localRes = await tryLocalCommand(userText);
      if (localRes && localRes.handled) {
        chatHistory.push({
          role: 'bot',
          html: localRes.html || escapeHtml(localRes.reply || 'Done!').replace(/\n/g, '<br>'),
          plain: localRes.reply || '',
          taskId: localRes.taskId || null,
          needPerm: Boolean(localRes.needPerm)
        });
        storeSet('sarthi_v3_chat', chatHistory);
        renderChatHistory();
        if (st) st.textContent = '⚡ तुरंत सटीक उत्तर (100% Free Local Chamber Engine)';
        return;
      }
    }
  } catch (localErr) {
    // Fall through cleanly to Cloud AI if local parser hit any edge case
  }

  // STEP 3: IF NO CLOUD KEY IS SAVED, GIVE HELPFUL FREE CHAMBER RESPONSE INSTEAD OF DEAD SILENCE!
  if (!cleanKey(settings.apiKey) && !cleanKey(settings.groqKey) && !cleanKey(settings.orKey)) {
    const helpHtml = `<b>✦ ऑफलाइन फ्री चैंबर AI सक्रिय है:</b><br>मैंने आपकी डायरी चेक की। इस प्रश्न के लिए कोई सीधा केस/तारीख नहीं मिली। आप सीधे ये काम मुफ्त में बोल/लिख सकते हैं:<br>• <i>"1 दिसंबर 2026 और 2 दिसंबर 2026 को कौन से मुकदमे थे?"</i><br>• <i>"पिछले 7 दिन के केस दिखाओ"</i> या <i>"दिसंबर 2026 के सभी केस"</i><br>• <i>"[केस नाम] की अगली तारीख 18 दिसंबर 2026 कर दो"</i><br>• <i>"चैंबर कैश / एक्सपेंस प्राप्त / IPC 420 / Disposed केस"</i><br><br><small style="color:var(--muted);">विस्तृत कानूनी ड्राफ्टिंग व मुक्त-चर्चा के लिए Settings → Admin Vault में अपनी मुफ्त Google/Groq Key जोड़ें।</small>`;
    chatHistory.push({ role: 'bot', html: helpHtml, plain: 'Local Chamber AI Help' });
    storeSet('sarthi_v3_chat', chatHistory);
    renderChatHistory();
    if (st) st.textContent = 'Free Offline Mode Active.';
    return;
  }

  // STEP 4: STREAMING CLOUD AI WITH FULL PAST/PRESENT/FUTURE DATABASE CONTEXT!
  const box = document.getElementById('chatBox'), liveDiv = document.createElement('div');
  liveDiv.className = 'msg msg-bot'; liveDiv.textContent = 'सोच रहा है...';
  if (box) { box.appendChild(liveDiv); box.scrollTop = box.scrollHeight; }
  if (st) st.textContent = 'जवाब आ रहा है...';

  const today = todayStr(0), tot = getAccountTotals(), isHindiInput = /[\u0900-\u097F]/.test(userText);
  const cbIn = cashbook.filter(c => c.type === 'in').reduce((s, c) => s + Number(c.amount || 0), 0);
  const cbOut = cashbook.filter(c => c.type === 'out').reduce((s, c) => s + Number(c.amount || 0), 0);
  const netChamberCash = (tot.feeRec + cbIn) - cbOut;

  const allCasesKnowledge = tasks.map(t => {
    const fSum = t.type === 'court' ? getFeeSummaryForCase(t) : null;
    const fTxt = fSum ? ` | Fee:Total ₹${fSum.feeTotal},Paid ₹${fSum.feeRec},Due ₹${fSum.feeDue}` : '';
    const histDates = (Array.isArray(t.history) && t.history.length)
      ? ' | PastDates:[' + t.history.map(h => `${h.date}(${h.stage || ''}${h.orderSummary ? ':' + h.orderSummary.slice(0, 40) : ''})`).join(', ') + ']'
      : '';
    const dispTxt = (t.status === 'disposed' || t.disposed) ? ` | DISPOSED:${t.disposalDate || t.date}(${t.disposalType || ''})` : '';
    return `[ID:${t.id}|${t.status}|${t.type}] ${t.title} | Court:${t.court || '-'} | No:${t.caseNo || '-'} | Sec:${t.section || '-'} | PS:${t.policeStation || '-'} | Cr:${t.crimeNo || '-'} | Stage:${t.stage || '-'} | Date:${t.date} | Client:${t.person || '-'}(${t.phone || '-'})${fTxt}${dispTxt}${histDates}`;
  }).join('\n') || 'None';

  const recentConv = chatHistory.slice(-17, -1).map(m => `${m.role === 'user' ? 'ADVOCATE' : 'AI'}: ${String(m.plain || (m.html || '').replace(/<[^>]+>/g, ' ')).slice(0, 260)}`).join('\n');
  const recentAudit = getAllUnifiedPermanentEvents().slice(0, 25).map(e => `[${e.at.slice(0, 10)}] ${e.actorName}: ${e.summary}`).join('\n');
  const dailyMoneyLog = getAllRecordedTransactionDates().slice(0, 30).map(iso => {
    const mb = getDateMoneyBreakdown(iso);
    const dItems = [
      ...mb.feeItems.map(x => `Fee:${x.client} ₹${x.amt}`),
      ...mb.expRecItems.map(x => `ExpRec:${x.client}(${x.head}) ₹${x.amt}`),
      ...mb.cbInItems.map(x => `In:${x.title} ₹${x.amt}`),
      ...mb.cbOutItems.map(x => `Out:${x.title} -₹${x.amt}`)
    ].join('; ');
    return `[${iso}] TotalIn:₹${mb.totalIn} Out:₹${mb.cbOutSum} | ${dItems}`;
  }).join('\n') || 'None';

  const sysText = `You are "ASR Smart Junior", an exceptionally sharp, reliable Senior Legal Chamber AI for Adv. Ankur S. Rajvardhan (Rajvardhan & Associates, District & Sessions Court Muzaffarnagar & Jansath, UP).
CRITICAL INTELLIGENCE RULES:
1. You have COMPLETE access to PAST (history dates, past proceedings, disposed cases, audit logs), PRESENT (today's cases, chamber cash, fees, expenses received), and FUTURE (upcoming hearings, limitation, strategy). Check BOTH Date AND PastDates:[...] of EVERY case below!
2. LANGUAGE FOR REPLY: ${isHindiInput ? 'Reply in crisp, sharp, practical Hindi (Devanagari).' : 'Mirror the user language clearly.'}
3. LANGUAGE FOR DATABASE FIELDS: Inside <<<ACTION>>> JSON, ALL case fields (title, court, section, policeStation, crimeNo, caseNo, stage, person) MUST be in clean searchable ENGLISH.
4. FEES & EXPENSE RULES: Never create duplicate cases when updating fees. Expenses default to status "paid" (Expense Received). You can also dispose cases via "dispose_cases".
5. ADVOCATE-TO-CLIENT DIGNITY: Never write "Namaste" in notices/drafts; use formal "अधिकृत चैंबर सूचना — राजवर्धन एंड एसोसिएट्स".
Today: ${today} (${niceDate(today)}).
Chamber Cash (Net): ₹${netChamberCash} | Expense Received: ₹${tot.expRec}.
COMPLETE CHAMBER CASES & FULL PAST HISTORY (${tasks.length} total):
${allCasesKnowledge}
DATE-WISE MONEY TRANSACTIONS (FEES + EXPENSE RECEIVED + CASHBOOK):
${dailyMoneyLog}
RECENT ACTIVITY LOG:
${recentAudit || 'None'}
RECENT CONVERSATION MEMORY:
${recentConv || 'New session'}
ONLY when the user asks to perform an action (add/update/dispose case, record fee/expense received, send notice, or WhatsApp draft), append at the very end:
<<<ACTION>>>
{"add_tasks":[{"type":"court|medicine|expiry|life","repeat":"once|daily|weekly|monthly|workdays","title":"English Case Title","court":"English Court","caseNo":"","section":"","policeStation":"","crimeNo":"","stage":"","date":"YYYY-MM-DD","time":"10:30","person":"","phone":""}],"update_cases":[{"id":0,"title_match":"","date":"YYYY-MM-DD","stage":"","section":"","policeStation":"","crimeNo":"","court":"","orderSummary":""}],"dispose_cases":[{"id":0,"title_match":"","disposalDate":"YYYY-MM-DD","disposalType":"Acquitted|Decreed|Compromised|Dismissed|Disposed","disposalNotes":""}],"send_notices":[{"case_id":0,"title_match":"","text":""}],"add_fees":[{"case_id":0,"title_match":"","client":"","totalFee":0,"receivedFee":0,"is_installment":false,"mode":"Cash|UPI","date":"YYYY-MM-DD","note":"","phone":""}],"add_expenses":[{"client":"","head":"","amount":0,"date":"YYYY-MM-DD","status":"paid"}],"whatsapp_draft":null}
<<<END>>>`;

  try {
    const raw = await callCloudFast(sysText, audioPart ? 'Listen to the attached voice command and reply in the same language.' : userText, audioPart ? [audioPart] : [], (partial) => {
      const visible = partial.split('<<<ACTION>>>')[0].trim(); if (visible) { liveDiv.textContent = visible; }
    });
    let displayTxt = raw, actionObj = null;
    const match = raw.match(/<<<ACTION>>>([\s\S]*?)<<<END>>>/);
    if (match) { displayTxt = raw.replace(match[0], '').trim(); try { actionObj = JSON.parse(match[1].replace(/```json|```/gi, '').trim()); } catch (e) {} }
    let html = escapeHtml(displayTxt || 'Done!').replace(/\n/g, '<br>'), waHref = '', addedTaskId = null;

    if (actionObj) {
      const newlyCreatedCaseMap = new Map();
      const embeddedFeeItems = [];

      if (Array.isArray(actionObj.add_tasks) && actionObj.add_tasks.length && hasPerm('act_add_case')) {
        await ensureNotificationPermission(true); const names = [];
        for (const nt of actionObj.add_tasks) {
          if (!nt || !nt.title) continue;
          const dupExisting = (nt.type === 'court')
            ? tasks.find(x => x.type === 'court' && normalizeMatchStr(x.title) === normalizeMatchStr(nt.title))
            : null;
          let targetObj = dupExisting;
          if (!targetObj) {
            const nid = Date.now() + Math.floor(Math.random() * 999);
            addedTaskId = nid;
            targetObj = { id: nid, type: nt.type || 'life', repeat: nt.repeat || 'once', title: nt.title, court: nt.court || '', caseNo: nt.caseNo || '', section: nt.section || '', policeStation: nt.policeStation || '', crimeNo: nt.crimeNo || '', stage: nt.stage || '', date: nt.date || today, time: nt.time || '10:30', person: nt.person || '', phone: nt.phone || '', status: 'pending', lastCompletedDate: null, officialMessages: [], history: [{ date: nt.date || today, stage: nt.stage || 'Via Smart Junior' }] };
            ensureCaseSecurityKeys(targetObj);
            tasks.push(targetObj);
            names.push(`• ${nt.title} (${niceDate(nt.date || today)})`);
          }
          newlyCreatedCaseMap.set(normalizeMatchStr(targetObj.title), targetObj);
          const embT = Number(nt.totalFee ?? nt.total_fee ?? nt.fee ?? 0);
          const embR = Number(nt.receivedFee ?? nt.received_fee ?? nt.paid ?? 0);
          if (embT > 0 || embR > 0) {
            embeddedFeeItems.push({ case_id: targetObj.id, title_match: targetObj.title, client: targetObj.title, totalFee: embT, receivedFee: embR, phone: targetObj.phone || '', date: nt.date || today });
          }
        }
        if (names.length) { storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); refreshClientDropdowns(); await syncRemindersToSW(); autoSyncToCloud(addedTaskId); html += `<br><br><b>डायरी में दर्ज (English):</b><br>` + escapeHtml(names.join('\n')).replace(/\n/g, '<br>'); }
      }

      if (Array.isArray(actionObj.update_cases) && actionObj.update_cases.length && hasPerm('act_update_date')) {
        const ups = [];
        for (const uc of actionObj.update_cases) {
          const target = tasks.find(x => (uc.id && x.id === Number(uc.id)) || (uc.title_match && x.title.toLowerCase().includes(String(uc.title_match).toLowerCase())));
          if (!target) continue;
          ensureCaseSecurityKeys(target);
          if (uc.date && /^\d{4}-\d{2}-\d{2}$/.test(uc.date)) { target.history = target.history || []; target.history.push({ date: uc.date, stage: uc.stage || 'Updated via AI', orderSummary: uc.orderSummary || '' }); target.date = uc.date; }
          if (uc.stage) target.stage = uc.stage;
          if (uc.section) target.section = uc.section;
          if (uc.policeStation) target.policeStation = uc.policeStation;
          if (uc.crimeNo) target.crimeNo = uc.crimeNo;
          if (uc.court) target.court = uc.court;
          if (uc.orderSummary) target.lastOrderSummary = uc.orderSummary;
          ups.push(`• ${target.title} (${niceDate(target.date)}${target.section ? ', u/s ' + target.section : ''})`);
          autoSyncToCloud(target.id, null, { type: 'date_update', caseTitle: target.title, date: target.date, stage: target.stage || '', at: new Date().toISOString() });
          const uT = Number(uc.totalFee ?? uc.total_fee ?? uc.fee ?? 0);
          const uR = Number(uc.receivedFee ?? uc.received_fee ?? uc.paid ?? 0);
          if (uT > 0 || uR > 0) {
            embeddedFeeItems.push({ case_id: target.id, title_match: target.title, client: target.title, totalFee: uT, receivedFee: uR, phone: target.phone || '', date: today });
          }
        }
        if (ups.length) { storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); await syncRemindersToSW(); html += `<br><br><b>केस अपडेट व क्लाइंट सिंक:</b><br>` + escapeHtml(ups.join('\n')).replace(/\n/g, '<br>'); }
      }

      if (Array.isArray(actionObj.dispose_cases) && actionObj.dispose_cases.length && hasPerm('act_edit_case')) {
        const disps = [];
        for (const dc of actionObj.dispose_cases) {
          const target = tasks.find(x => (dc.id && x.id === Number(dc.id)) || (dc.title_match && x.title.toLowerCase().includes(String(dc.title_match).toLowerCase())));
          if (!target) continue;
          ensureCaseSecurityKeys(target);
          const dDate = (dc.disposalDate && /^\d{4}-\d{2}-\d{2}$/.test(dc.disposalDate)) ? dc.disposalDate : today;
          const dType = dc.disposalType || 'Disposed';
          const dNotes = dc.disposalNotes || '';
          target.status = 'disposed'; target.disposed = true; target.disposalDate = dDate; target.disposalType = dType; target.disposalNotes = dNotes;
          target.stage = `Disposed: ${dType}`; if (dNotes) target.lastOrderSummary = dNotes;
          target.history = target.history || []; target.history.push({ date: dDate, stage: `⚖️ Case Disposed (${dType})`, orderSummary: dNotes });
          disps.push(`• ${target.title} (${dType})`);
          recordPrincipalAudit('case', `AI द्वारा मुकदमा डिस्पोज़: ${target.title} (${dType})`, target.id, target.title);
          autoSyncToCloud(target.id, null, { type: 'date_update', caseTitle: target.title, date: dDate, stage: `⚖️ मुकदमा निस्तारित (${dType})`, at: new Date().toISOString() });
        }
        if (disps.length) { storeSet('sarthi_v3_tasks', tasks); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); html += `<br><br><b>⚖️ मुकदमा डिस्पोज़ व क्लाइंट सिंक:</b><br>` + escapeHtml(disps.join('\n')).replace(/\n/g, '<br>'); }
      }

      if (Array.isArray(actionObj.send_notices) && actionObj.send_notices.length && hasPerm('act_send_notice')) {
        const sentN = [];
        for (const sn of actionObj.send_notices) {
          if (!sn || !sn.text) continue;
          const target = tasks.find(x => (sn.case_id && x.id === Number(sn.case_id)) || (sn.title_match && x.title.toLowerCase().includes(String(sn.title_match).toLowerCase())));
          if (!target) continue;
          ensureCaseSecurityKeys(target);
          const mObj = { id: 'm_' + Date.now() + '_' + randomHex(4), from: 'advocate', sender: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan', text: sn.text, at: new Date().toISOString(), readBy: [] };
          target.officialMessages = target.officialMessages || [];
          target.officialMessages.push(mObj);
          autoSyncToCloud(target.id, null, { type: 'notice', caseTitle: target.title, msg: mObj });
          sentN.push(`• ${target.title}`);
        }
        if (sentN.length) { storeSet('sarthi_v3_tasks', tasks); html += `<br><br><b>गुप्त आधिकारिक सूचना भेजी गई:</b><br>` + escapeHtml(sentN.join('\n')).replace(/\n/g, '<br>'); }
      }

      const explicitFees = [
        ...(Array.isArray(actionObj.add_fees) ? actionObj.add_fees : []),
        ...(Array.isArray(actionObj.update_fees) ? actionObj.update_fees : [])
      ];
      const feesToRun = explicitFees.length ? explicitFees : embeddedFeeItems;
      if (feesToRun.length && hasPerm('act_add_fee')) {
        const feeResults = [];
        for (const nf of feesToRun) {
          const res = upsertFeeFromAI(nf, newlyCreatedCaseMap);
          if (res) feeResults.push(res);
        }
        if (feeResults.length) {
          storeSet('asr_v5_fees', feeLedger);
          renderAccountsAll(); renderDashboard(); renderDiary(); refreshClientDropdowns();
          for (const fr of feeResults) {
            await syncFeeUpdateToClients(fr.caseId, fr.client, fr.phone);
          }
          html += `<br><br><b>फीस अपडेट व क्लाइंट पोर्टल लाइव सिंक:</b><br>` +
            feeResults.map(fr => `• ${escapeHtml(fr.client)} — तय ₹${fr.totalFee.toLocaleString('en-IN')} | जमा ₹${fr.receivedFee.toLocaleString('en-IN')} | बकाया ₹${fr.due.toLocaleString('en-IN')}`).join('<br>');
        }
      }

      if (Array.isArray(actionObj.add_expenses) && actionObj.add_expenses.length && hasPerm('act_manage_expense')) {
        for (const ne of actionObj.add_expenses) { if (!ne || !ne.client || !ne.amount) continue; expenseLedger.unshift({ id: Date.now() + Math.floor(Math.random()*999), client: ne.client, miscDetail: '', phone: '', head: ne.head || 'Expense Received', amount: Number(ne.amount), date: ne.date || today, status: ne.status || 'paid' }); }
        storeSet('asr_v5_expenses', expenseLedger); renderAccountsAll(); renderDashboard(); refreshClientDropdowns(); autoSyncToCloud(); html += `<br><br><b>एक्सपेंस प्राप्त (Expense Received) दर्ज।</b>`;
      }
      if (actionObj.whatsapp_draft && actionObj.whatsapp_draft.message) { const ph = cleanPhone(actionObj.whatsapp_draft.phone); waHref = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(actionObj.whatsapp_draft.message)}` : `https://wa.me/?text=${encodeURIComponent(actionObj.whatsapp_draft.message)}`; }
    }
    chatHistory.push({ role: 'bot', html, plain: displayTxt || 'Done!', waHref, taskId: addedTaskId });
    storeSet('sarthi_v3_chat', chatHistory);
    renderChatHistory();
    if (st) st.textContent = 'तैयार है (Unlimited History Active)।';
  } catch (e) {
    liveDiv.remove();
    chatHistory.push({ role: 'bot', html: escapeHtml(e.message || String(e)), plain: e.message || String(e) });
    storeSet('sarthi_v3_chat', chatHistory);
    renderChatHistory();
    if (st) st.textContent = 'Settings में AI Key या इंटरनेट जाँचें।';
  }
}

// Voice Recorder + Doc Scan

async function toggleVoiceRecorder(origin) {
  if (!requirePerm('act_use_ai')) return;
  const btn = document.getElementById(origin === 'omni' ? 'omniMicBtn' : 'sheetMicBtn');
  if (mediaRecorder && mediaRecorder.state === 'recording') { mediaRecorder.stop(); document.querySelectorAll('.omni-mic').forEach(b => { b.classList.remove('recording'); b.innerHTML = SVG.mic; }); openChatSheet(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showToast('Use keyboard mic.'); return; }
  try {
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true }); audioChunks = [];
    const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
    mediaRecorder = new MediaRecorder(activeStream, { mimeType: mime });
    mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) audioChunks.push(e.data); };
    mediaRecorder.onstop = async () => { try { activeStream.getTracks().forEach(tr => tr.stop()); } catch (e) {} const b64 = await fileToBase64(new Blob(audioChunks, { type: mime })); openChatSheet(); sendChat({ inline_data: { mime_type: mime, data: b64 } }, 'Voice Command'); };
    mediaRecorder.start(); btn.classList.add('recording'); btn.innerHTML = SVG.stop; showToast('Recording... Tap again to send.');
  } catch (err) { showToast('Allow Mic in Chrome Site Settings or use keyboard mic.'); }
}
function updateFilesPreview() { const fileEl = document.getElementById('docFiles'), names = [...sharedFilesBuffer.map(f => f.name), ...Array.from(fileEl.files).map(f => f.name)]; document.getElementById('selectedFilesPreview').textContent = names.length ? `Selected (${names.length}): ` + names.join(', ') : ''; document.getElementById('clearFilesBtn').style.display = names.length ? 'inline-flex' : 'none'; }
document.getElementById('docFiles').addEventListener('change', updateFilesPreview);
function clearSelectedDocs() { document.getElementById('docFiles').value = ''; sharedFilesBuffer = []; updateFilesPreview(); }
function compressImageToBase64(file, maxDim = 1600, quality = 0.82) { return new Promise((resolve, reject) => { const img = new Image(), url = URL.createObjectURL(file); img.onload = () => { let w = img.width, h = img.height; if (w > maxDim || h > maxDim) { if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; } else { w = Math.round(w * maxDim / h); h = maxDim; } } const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url); resolve({ mime: 'image/jpeg', data: c.toDataURL('image/jpeg', quality).split(',')[1] }); }; img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); }; img.src = url; }); }
async function analyzeDocs(instruction) {
  const out = document.getElementById('analyzeOut'), fileEl = document.getElementById('docFiles'), pasted = document.getElementById('docText').value.trim(), allFiles = [...sharedFilesBuffer, ...Array.from(fileEl.files)];
  if (!allFiles.length && !pasted) { showToast('Select a photo/PDF or paste text first.'); return; }
  out.textContent = 'Reading document...';
  try {
    const extraParts = []; let fullPrompt = instruction;
    for (const file of allFiles) {
      if (file.type.startsWith('image/')) { const comp = await compressImageToBase64(file); extraParts.push({ inline_data: { mime_type: comp.mime, data: comp.data } }); }
      else if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.csv')) fullPrompt += `\n\n--- File: ${file.name} ---\n${(await file.text()).slice(0, 350000)}`;
      else extraParts.push({ inline_data: { mime_type: file.type || 'application/pdf', data: await fileToBase64(file) } });
    }
    if (pasted) fullPrompt += `\n\n--- Pasted Text ---\n${pasted}`;
    out.textContent = await callCloudFast('You are ASR Smart Junior, a concise bilingual document reader.', fullPrompt, extraParts, (p) => { out.textContent = p; });
  } catch (e) { out.textContent = e.message; }
}
async function checkIncomingShare() {
  if (!location.search.includes('fromShare=1') || !('caches' in window)) return;
  try {
    const cache = await caches.open('asr-share-temp');
    const tRes = await cache.match('/_shared_text'); if (tRes) { const txt = await tRes.text(); if (txt) document.getElementById('docText').value = txt; }
    const mRes = await cache.match('/_shared_meta');
    if (mRes) { const meta = await mRes.json(), files = []; for (const item of meta) { const fRes = await cache.match(item.key); if (fRes) files.push(new File([await fRes.blob()], item.name, { type: item.type })); } if (files.length) { sharedFilesBuffer = files; updateFilesPreview(); } }
    history.replaceState({}, '', './index.html'); openFileScanModal();
  } catch (e) {}
}

// ==================== 19. SETTINGS, LOCK & BACKUP ====================
function renderLockState() { const locked = Boolean(settings.isLocked && settings.adminPin); document.getElementById('lockedSettingsView').style.display = locked ? 'block' : 'none'; document.getElementById('unlockedSettingsView').style.display = locked ? 'none' : 'block'; document.getElementById('lockBadge').textContent = locked ? 'Locked' : 'Unlocked'; }
function lockAdminSettings() {
  if (!requirePrincipalOnly()) return; saveSettings(); const typed = document.getElementById('setPinInput').value.trim(); const pin = typed || settings.adminPin || ''; if (pin.length < 4) { showToast('Enter at least a 4-digit PIN.'); return; } settings.adminPin = pin; settings.isLocked = true; storeSet('sarthi_v3_settings', settings); document.getElementById('setPinInput').value = ''; renderLockState(); showToast('Cloud Sync & Admin Keys locked!'); }
function unlockAdminSettings() { if (document.getElementById('unlockPinInput').value.trim() === settings.adminPin) { settings.isLocked = false; storeSet('sarthi_v3_settings', settings); document.getElementById('unlockPinInput').value = ''; renderLockState(); showToast('Unlocked.'); } else { showToast('Incorrect PIN!'); } }
function toggleCustomModel() { document.getElementById('customModelBox').style.display = document.getElementById('modelSelect').value === 'custom' ? 'block' : 'none'; }
function updateHeader() { document.getElementById('brandTitle').textContent = settings.brandName || 'ASR Smart Junior'; }
function saveSettings() {
  if (!requirePrincipalOnly()) return;
  settings.brandName = document.getElementById('brandInput').value.trim() || 'ASR Smart Junior';
  settings.provider = document.getElementById('providerSelect').value;
  settings.apiKey = cleanKey(document.getElementById('apiKeyInput').value);
  settings.groqKey = cleanKey(document.getElementById('groqKeyInput').value);
  const orEl = document.getElementById('orKeyInput'); if (orEl) settings.orKey = cleanKey(orEl.value);
  const ghEl = document.getElementById('ghTokenInput'); if (ghEl) settings.ghToken = cleanKey(ghEl.value);
  const whEl = document.getElementById('waWebhookInput'); if (whEl) settings.waWebhookUrl = whEl.value.trim();
  settings.model = document.getElementById('modelSelect').value;
  settings.customModel = document.getElementById('customModelInput').value.trim();
  settings.groqModel = document.getElementById('groqModelSelect').value || 'auto';
  storeSet('sarthi_v3_settings', settings); updateHeader(); showToast('Settings saved!');
}

async function syncAllPortalsAfterProfileUpdate() {
  if (!isCloudConfigured()) return;
  try {
    for (const c of tasks.filter(x => x.type === 'court' && x.clientGistId)) {
      await publishCaseGistToGitHub(c, false);
    }
    for (const [pKey, pf] of Object.entries(clientPortfolios || {})) {
      if (pf && pf.gistId && Array.isArray(pf.caseIds) && pf.caseIds.length) {
        await publishPortfolioToGitHub(pKey, pf.caseIds, pf.pin || '', false);
      }
    }
    await saveChamberToGitHub();
  } catch (e) {}
}

function saveGeneralSettings() {
  if (!requirePrincipalOnly()) return;
  hapticTap(12);
  settings.vcAdvName = document.getElementById('vcAdvName').value.trim() || 'Adv. Ankur S. Rajvardhan';
  settings.vcRole = document.getElementById('vcRole').value.trim() || 'Advocate • Criminal, Civil & Revenue Law';
  settings.vcPhone = document.getElementById('vcPhone').value.trim();
  settings.vcUpi = document.getElementById('vcUpi').value.trim();
  settings.vcAddr = document.getElementById('vcAddr').value.trim();
  settings.courtBriefTime = document.getElementById('courtBriefTime').value || '17:00';
  settings.reminderSound = document.getElementById('reminderSoundSelect').value || 'bell';
  storeSet('sarthi_v3_settings', settings);
  render7DayCourtPreview(); syncRemindersToSW(); syncAllPortalsAfterProfileUpdate();
  showToast('Chamber Profile, UPI QR & Bell Sound saved!');
}

function cleanPhone(p) { const d = (p || '').replace(/\D/g, ''); return !d ? '' : (d.length === 10 ? '91' + d : d); }
function buildWaButton(t, label = 'WhatsApp', sentKey = '') {
  const ph = cleanPhone(t.phone);
  const msg = t.type === 'court' ? `*अधिकृत चैंबर सूचना — राजवर्धन एंड एसोसिएट्स*\nपक्षकार: ${t.person || 'संबंधित पक्षकार'}\n\nआपके मुकदमे (${t.title}${t.court ? ', न्यायालय: ' + t.court : ''}${t.section ? ', धारा: ' + t.section : ''}) में दिनांक *${niceDate(t.date)}* को पेशी नियत है। चैंबर पर पहुँचने का समय प्रातः 10:30 बजे है। अपना मूल आधार कार्ड व मुकदमे के आवश्यक कागजात साथ लाना न भूलें।` : `*अधिकृत सूचना — राजवर्धन एंड एसोसिएट्स*\n${t.title} (${niceDate(t.date)}) के संबंध में आवश्यक स्मरण।`;
  const href = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  return `<a class="btn btn-wa btn-sm" href="${href}" target="_blank" ${sentKey ? `onclick="markWaSent('${sentKey}')"` : ''}>${SVG.wa} ${label}</a>`;
}
function fileToBase64(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(file); }); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function copyText(id) { hapticTap(8); navigator.clipboard?.writeText(document.getElementById(id).textContent).then(() => showToast('Copied!')); }
function shareTextToWhatsApp(id) { window.open(`https://wa.me/?text=${encodeURIComponent(document.getElementById(id).textContent)}`, '_blank'); }

function renderBackupStatus() {
  const box = document.getElementById('backupStatusBox'); if (!box) return;
  const cloudOk = isCloudConfigured();
  const lastBk = settings.lastBackupAt ? fmtStatsDateTime(settings.lastBackupAt) : 'अभी तक JSON बैकअप नहीं लिया गया';
  const daysSinceBk = settings.lastBackupAt ? Math.floor((Date.now() - new Date(settings.lastBackupAt).getTime()) / 86400000) : 999;
  const persistTxt = _persistentStorageGranted === true ? '<b style="color:var(--ok);">✔ लॉक सक्रिय (Browser Auto-Delete बंद)</b>' : '<b style="color:var(--primary);">✔ IndexedDB Mirror सक्रिय</b>';
  const warnLine = (!cloudOk || daysSinceBk >= 7)
    ? `<div style="margin-top:6px; color:var(--danger); font-weight:800;">⚠ सुरक्षा सलाह: ${!cloudOk ? 'क्लाउड सिंक बंद है — ' : ''}हर रविवार 1 बार "JSON Backup डाउनलोड" दबाकर अपनी फाइल Google Drive या अपने खुद के WhatsApp पर सेव करें।</div>`
    : `<div style="margin-top:6px; color:var(--ok); font-weight:800;">🛡 आपका डेटा 3 स्तरों पर सुरक्षित है (Phone Vault + IndexedDB Mirror + Cloud/JSON)।</div>`;
  box.innerHTML = `<b>🛡 3-लेयर डेटा सुरक्षा स्थिति (${tasks.length} केस • ${feeLedger.length} फीस खाते):</b><br>• लेयर 1 (फोन + IndexedDB सेफ़्टी वॉल्ट): ${persistTxt}<br>• लेयर 2 (Private Cloud Sync): <b style="color:${cloudOk ? 'var(--ok)' : 'var(--danger)'};">${cloudOk ? '✔ सक्रिय (Auto-Sync + History)' : '✖ बंद (Admin Vault में चालू करें)'}</b><br>• लेयर 3 (अंतिम ऑफलाइन JSON बैकअप): <b>${escapeHtml(lastBk)}</b>${warnLine}`;
}

function shareQuickTextBackupWA() {
  if (!requirePrincipalOnly()) return;
  const activeCourt = tasks.filter(t => t.type === 'court' && t.status === 'pending').sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const lines = [
    `*🛡 चैंबर इमरजेंसी बैकअप समरी (${niceDate(todayStr(0))})*`,
    `_${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'} • कुल सक्रिय केस: ${activeCourt.length}_`,
    ''
  ];
  activeCourt.slice(0, 60).forEach((c, i) => {
    const f = getFeeSummaryForCase(c);
    lines.push(`${i + 1}. *${c.title}* | ${niceDate(c.date)} | ${c.court || '-'} | ${c.section || '-'}${f.feeDue > 0 ? ` | Due ₹${f.feeDue}` : ''}`);
  });
  if (activeCourt.length > 60) lines.push(`... +${activeCourt.length - 60} अन्य केस (पूरे बैकअप हेतु JSON Backup डाउनलोड करें)`);
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}
function exportBackup() {
  if (!requirePrincipalOnly()) return;
  const blob = new Blob([JSON.stringify({ tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays, chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ASR_Smart_Junior_Backup_${todayStr(0)}.json`; a.click();
  settings.lastBackupAt = new Date().toISOString();
  storeSet('sarthi_v3_settings', settings);
  renderBackupStatus();
  recordPrincipalAudit('admin', 'JSON बैकअप डाउनलोड किया', null, '');
  showToast('पूरा सुरक्षित JSON Backup डाउनलोड हो गया!');
}
function importBackup(ev) {
  if (!requirePrincipalOnly()) return;
  const f = ev.target.files[0]; if (!f) return;
  f.text().then(txt => {
    const obj = JSON.parse(txt);
    if (Array.isArray(obj.tasks)) { tasks = obj.tasks; storeSet('sarthi_v3_tasks', tasks); }
    if (Array.isArray(obj.feeLedger)) { feeLedger = obj.feeLedger; storeSet('asr_v5_fees', feeLedger); }
    if (Array.isArray(obj.expenseLedger)) { expenseLedger = obj.expenseLedger; storeSet('asr_v5_expenses', expenseLedger); }
    if (Array.isArray(obj.cashbook)) { cashbook = obj.cashbook; storeSet('asr_v8_cashbook', cashbook); }
    if (Array.isArray(obj.customActs)) { customActs = obj.customActs; storeSet('asr_v5_custom_acts', customActs); }
    if (Array.isArray(obj.chamberDirectory)) { chamberDirectory = obj.chamberDirectory; storeSet('asr_v7_directory', chamberDirectory); }
    if (obj.localHolidays) { localHolidays = obj.localHolidays; storeSet('asr_v5_local_holidays', localHolidays); }
    if (obj.clientPortfolios) { clientPortfolios = obj.clientPortfolios; storeSet('asr_v18_portfolios', clientPortfolios); }
    if (Array.isArray(obj.trashBin)) { trashBin = obj.trashBin; storeSet('asr_v25_trash', trashBin); }
    if (Array.isArray(obj.associates)) { associates = obj.associates; storeSet('asr_v27_associates', associates); }
    if (Array.isArray(obj.permanentAuditLog)) { mergePermanentAuditLogs(obj.permanentAuditLog); }
    purgeExpiredTrash(); connectAdvocateLiveInboxStream(); connectPrincipalAssociateStream(); updateAssocCountBadge();
    updateHeader(); refreshClientDropdowns(); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); renderAccountsAll(); renderBareActs(); render2027Calendar();
    syncRemindersToSW(); autoSyncToCloud(); showToast('Backup restored!');
  }).catch(() => showToast('Invalid backup file.'));
}

// ==================== 20. INITIALIZATION ====================
applyTheme();
applyAppFont();
applyFontSize();
initCalMonthSelect();
populateModelDropdown(settings.discoveredModels || []);
populateGroqDropdown(settings.groqDiscovered || []);
document.getElementById('feeDate').value = todayStr(0);
document.getElementById('expDate').value = todayStr(0);
document.getElementById('cbDate').value = todayStr(0);
document.getElementById('limDate').value = todayStr(0);
document.getElementById('ageTo').value = todayStr(0);
document.getElementById('brandInput').value = settings.brandName || 'ASR Smart Junior';
document.getElementById('providerSelect').value = settings.provider || 'auto';
document.getElementById('apiKeyInput').value = settings.apiKey || '';
document.getElementById('groqKeyInput').value = settings.groqKey || '';
if (document.getElementById('orKeyInput')) document.getElementById('orKeyInput').value = settings.orKey || '';
document.getElementById('customModelInput').value = settings.customModel || '';
document.getElementById('courtBriefTime').value = settings.courtBriefTime || '17:00';
document.getElementById('vcAdvName').value = settings.vcAdvName || 'Adv. Ankur S. Rajvardhan';
document.getElementById('vcRole').value = settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law';
document.getElementById('vcPhone').value = settings.vcPhone || '';
document.getElementById('vcUpi').value = settings.vcUpi || '';
document.getElementById('vcAddr').value = settings.vcAddr || '';
document.getElementById('reminderSoundSelect').value = settings.reminderSound || 'bell';
document.getElementById('ghTokenInput').value = settings.ghToken || '';
if (document.getElementById('waWebhookInput')) document.getElementById('waWebhookInput').value = settings.waWebhookUrl || '';
initSmartTypingEngine();
ensureV35ChatSheetDOM();
syncSmartTypingBadges();
refreshSmartDatalists();
toggleCustomModel();
renderLockState();
updateHeader();

function updateTelemetryStrip() {
  const clk = document.getElementById('liveChamberClock');
  if (clk) {
    const now = new Date();
    const hh = now.getHours(), mm = String(now.getMinutes()).padStart(2, '0'), ss = String(now.getSeconds()).padStart(2, '0');
    clk.textContent = `${EN_DAYS[now.getDay()]}, ${now.getDate()} ${EN_MONTHS[now.getMonth()]} • ${hh % 12 || 12}:${mm}:${ss} ${hh >= 12 ? 'PM' : 'AM'}`;
  }
  const pCnt = document.getElementById('telPortalsCount');
  if (pCnt) {
    const liveSingle = tasks.filter(t => t.type === 'court' && t.clientGistId).length;
    const livePf = Object.values(clientPortfolios || {}).filter(p => p && p.gistId).length;
    pCnt.textContent = `Live Portals: ${liveSingle + livePf}`;
  }
  const sEl = document.getElementById('telSyncState');
  if (sEl) {
    const live = isCloudConfigured();
    sEl.textContent = live ? 'Cloud Live' : 'Local Only';
    sEl.className = 'tel-chip' + (live ? ' live' : '');
  }
}
setInterval(updateTelemetryStrip, 1000);

updateCloudBadge();
updateTelemetryStrip();
renderBackupStatus();
refreshClientDropdowns();
purgeExpiredTrash();
renderDashboard();
renderClientActionBanner();
renderClientInboxBanner();
renderDemandAndQueues();
render7DayCourtPreview();
renderDiary();
renderAccountsAll();
renderBareActs();
renderSectionTable();
render2027Calendar();
runLimCalc();
checkIncomingShare();
syncRemindersToSW();
updateAdvNotifBar();
connectAdvocateLiveInboxStream();
hydratePermanentAuditFromIDB();
setTimeout(pollAllClientInboxes, 2000);

// ==================== 21. 60FPS 3D FLOATING PARTICLES CANVAS (ADAPTS TO ALL 5 THEMES) ====================
(function startAdvocate3DCanvas() {
  const canvas = document.getElementById('advBg3dCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const THEME_PARTICLES = {
    arctic:    { a: 'rgba(14, 165, 233, 0.32)', b: 'rgba(20, 184, 166, 0.28)', line: 'rgba(29, 78, 216, ' },
    champagne: { a: 'rgba(5, 150, 105, 0.30)',  b: 'rgba(217, 119, 6, 0.26)',  line: 'rgba(5, 150, 105, ' },
    quantum:   { a: 'rgba(99, 102, 241, 0.30)', b: 'rgba(249, 115, 22, 0.26)', line: 'rgba(99, 102, 241, ' },
    midnight:  { a: 'rgba(56, 189, 248, 0.48)', b: 'rgba(45, 212, 191, 0.42)', line: 'rgba(56, 189, 248, ' },
    nebula:    { a: 'rgba(247, 201, 92, 0.44)', b: 'rgba(52, 211, 153, 0.36)', line: 'rgba(247, 201, 92, ' }
  };

  const nodes = Array.from({ length: 30 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    z: 0.45 + Math.random() * 0.85,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: 2.2 + Math.random() * 3.6,
    alt: i % 2 === 0
  }));

  function frame() {
    if (document.hidden) { setTimeout(() => requestAnimationFrame(frame), 400); return; }
    ctx.clearRect(0, 0, W, H);
    const pal = THEME_PARTICLES[(settings && settings.theme) || 'arctic'] || THEME_PARTICLES.arctic;

    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      p.x += p.vx * p.z;
      p.y += p.vy * p.z;
      if (p.x < -25) p.x = W + 25;
      if (p.x > W + 25) p.x = -25;
      if (p.y < -25) p.y = H + 25;
      if (p.y > H + 25) p.y = -25;

      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.strokeStyle = `${pal.line}${((1 - dist / 130) * 0.22).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
      gr.addColorStop(0, p.alt ? pal.a : pal.b);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();


// ============================================================================
// 22. v40.0 ASSOCIATE ADVOCATE (सहयोगी अधिवक्ता) 100% GRANULAR RBAC & REAL-TIME ENGINE
// ============================================================================
function makeBlankPerms(val = false) {
  const out = {};
  ASSOC_PERMS_DEF.forEach(p => { out[p.key] = Boolean(val); });
  return out;
}

function isAssociateMode() {
  return Boolean(assocSession && assocSession.isAssociate);
}

function isIndependentChamber() {
  return Boolean(assocSession && assocSession.isAssociate && assocSession.mode === 'independent');
}

function isSharedAssociateMode() {
  return Boolean(assocSession && assocSession.isAssociate && assocSession.mode !== 'independent');
}

function hasPerm(key) {
  if (!isAssociateMode()) return true;
  if (assocSession.revoked) return false;
  if (isIndependentChamber()) return true;
  return Boolean(assocSession.perms && assocSession.perms[key] === true);
}

function requirePerm(key, silent = false) {
  if (hasPerm(key)) return true;
  if (!silent) showToast('अधिकार प्रतिबंधित: प्रमुख अधिवक्ता महोदय ने आपको इस कार्य की अनुमति नहीं दी है।');
  return false;
}

// Allowed for Principal Managing Partner AND Independent Chamber Owners (their own private chamber settings!)
function requirePrincipalOnly(silent = false) {
  if (!isAssociateMode()) return true;
  if (isIndependentChamber() && !assocSession.revoked) return true;
  if (!silent) showToast('यह सेटिंग केवल प्रमुख अधिवक्ता महोदय (Managing Partner) के लिए सुरक्षित है।');
  return false;
}

// STRICTLY Master Managing Partner ONLY (Controls 50+ Advocate Licenses & Remote Kill-Switch!)
function requireMasterOwnerOnly(silent = false) {
  if (!isAssociateMode()) return true;
  if (!silent) showToast('लाइसेंस व सहयोगी नियंत्रण केवल प्रमुख संस्थापक अधिवक्ता (Rajvardhan & Associates) के लिए सुरक्षित है।');
  return false;
}

function updateAssocCountBadge() {
  const activeCnt = (associates || []).filter(a => a && a.active !== false).length;
  const b1 = document.getElementById('assocCountBadge');
  if (b1) b1.textContent = associates.length ? `(${activeCnt}/${associates.length})` : '';
  const b2 = document.getElementById('settingsAssocCntPill');
  if (b2) b2.textContent = `${activeCnt} Active / ${associates.length} Total`;
}

// ==================== 22A. PRINCIPAL-SIDE 50+ ADVOCATE, 30-DAY TRIAL & INSTANT LINK MANAGER ====================
let editingAssocMode = 'independent';
let editingAssocLicenseType = 'trial30';

function getAssocTrialInfo(a) {
  if (!a) return { isUnlimited: false, isExpired: true, daysLeft: 0, expText: '-' };
  const licType = a.licenseType || (a.expiresAt ? 'trial30' : 'unlimited');
  if (licType === 'unlimited' || !a.expiresAt) {
    return { isUnlimited: true, isExpired: false, daysLeft: 9999, expText: '♾️ अनलिमिटेड (Unlimited)' };
  }
  const expMs = new Date(a.expiresAt).getTime();
  if (!Number.isFinite(expMs)) return { isUnlimited: true, isExpired: false, daysLeft: 9999, expText: '♾️ अनलिमिटेड' };
  const diffMs = expMs - Date.now();
  const daysLeft = Math.max(0, Math.ceil(diffMs / 86400000));
  const isExpired = diffMs <= 0;
  const expIso = formatDateObj(new Date(expMs));
  return {
    isUnlimited: false,
    isExpired,
    daysLeft,
    expIso,
    expText: isExpired ? `⛔ ट्रायल समाप्त (${niceDate(expIso)})` : `⏳ ट्रायल: ${daysLeft} दिन शेष (${niceDate(expIso)} तक)`
  };
}

function setAssocLicenseType(licType) {
  editingAssocLicenseType = (licType === 'unlimited') ? 'unlimited' : 'trial30';
  document.getElementById('aeLicTrial30Btn')?.classList.toggle('active', editingAssocLicenseType === 'trial30');
  document.getElementById('aeLicUnlimitedBtn')?.classList.toggle('active', editingAssocLicenseType === 'unlimited');
  const noteEl = document.getElementById('aeTrialExpiryNote');
  if (noteEl) {
    if (editingAssocLicenseType === 'unlimited') {
      noteEl.innerHTML = `<b style="color:var(--ok);">♾️ अनलिमिटेड लाइसेंस:</b> कोई ऑटो-एक्सपायरी नहीं — जब आप चाहें 1 क्लिक में <b>⛔ बंद (Kill)</b> कर सकते हैं।`;
    } else {
      const endIso = formatDateObj(new Date(Date.now() + 30 * 86400000));
      noteEl.innerHTML = `<b style="color:var(--primary);">⏳ 30-दिन ट्रायल:</b> आज से ठीक 30 दिन बाद (<b>${niceDate(endIso)}</b> को) ऐप अपने आप लॉक हो जाएगा (बिना इंटरनेट के भी)। आप कभी भी +30 दिन बढ़ा या अनलिमिटेड कर सकते हैं।`;
    }
  }
}

function setAeSaveStatus(msg, isError = false) {
  const el = document.getElementById('aeSaveStatus');
  if (!el) return;
  if (!msg) { el.classList.remove('show'); el.textContent = ''; return; }
  el.style.color = isError ? 'var(--danger)' : 'var(--text-strong)';
  el.innerHTML = msg;
  el.classList.add('show');
}

function openAssociateManagerModal() {
  if (!requireMasterOwnerOnly()) return;
  hapticTap(10);
  const sInp = document.getElementById('assocMgrSearchInput');
  if (sInp) sInp.value = '';
  renderAssociateManagerList();
  openModal('associateManagerModal');
  pollAllAssociateActions();
}

function renderAssociateManagerList() {
  const warnBox = document.getElementById('assocMgrCloudWarn');
  if (warnBox) {
    warnBox.innerHTML = isCloudConfigured()
      ? `<div class="alert-box alert-green" style="padding:8px 11px; font-size:0.80rem; margin-bottom:10px;"><b>✔ Cloud Sync सक्रिय है:</b> सभी 60 अधिवक्ताओं के लिंक, 30-दिन ट्रायल और 1-सेकंड Kill-Switch क्लाउड पर स्थायी रूप से सिंक हैं।</div>`
      : `<div class="alert-box alert-blue" style="padding:9px 12px; font-size:0.81rem; margin-bottom:10px;"><b>⚡ Instant License Mode चालू है:</b> बिना Cloud Sync के भी स्वतंत्र चैंबर का <b>तुरंत इंस्टॉल लिंक + 30-दिन ट्रायल + लाइव Kill-Switch</b> तुरंत बनेगा! <small>(स्थायी क्लाउड बैकअप हेतु Settings → Admin Cloud Vault में टोकन बाद में भी जोड़ सकते हैं)</small></div>`;
  }
  const activeCnt = associates.filter(a => a && a.active !== false).length;
  const indepCnt = associates.filter(a => a && a.mode === 'independent').length;
  const slotPill = document.getElementById('assocMgrSlotPill');
  if (slotPill) slotPill.textContent = `${associates.length} / ${MAX_ASSOCIATES} अधिवक्ता (${activeCnt} Active • ${indepCnt} स्वतंत्र चैंबर)`;

  const box = document.getElementById('associateListBox');
  if (!box) return;
  const q = (document.getElementById('assocMgrSearchInput')?.value || '').trim().toLowerCase();
  const filtered = associates.filter(a => !q || `${a.name || ''} ${a.designation || ''} ${a.phone || ''}`.toLowerCase().includes(q));

  if (!associates.length) {
    box.innerHTML = `<div class="assoc-restricted-box">अभी कोई अधिवक्ता नहीं जोड़ा गया है।<br><small>ऊपर <b>+ नया सहयोगी</b> दबाकर 50+ स्वतंत्र चैंबर अधिवक्ता (30 दिन ट्रायल या अनलिमिटेड) बनाएँ।</small></div>`;
    return;
  }
  if (!filtered.length) {
    box.innerHTML = `<div class="assoc-restricted-box">"${escapeHtml(q)}" से कोई अधिवक्ता नहीं मिला।</div>`;
    return;
  }

  box.innerHTML = filtered.map((a, idx) => {
    const isAct = a.active !== false;
    const isIndep = (a.mode === 'independent');
    const ti = getAssocTrialInfo(a);
    const viewOn = ASSOC_PERMS_DEF.filter(p => p.group === 'view' && a.perms && a.perms[p.key]).length;
    const actOn = ASSOC_PERMS_DEF.filter(p => p.group === 'action' && a.perms && a.perms[p.key]).length;
    const logCnt = Array.isArray(a.activityLog) ? a.activityLog.length : 0;

    const trialBadge = ti.isUnlimited
      ? `<span class="trial-pill-unlim">♾️ Unlimited</span>`
      : (ti.isExpired ? `<span class="trial-pill-exp">${escapeHtml(ti.expText)}</span>` : `<span class="trial-pill-ok">${escapeHtml(ti.expText)}</span>`);

    let detailLine = '', badgesHtml = '';
    if (isIndep) {
      detailLine = `🏛️ <b>स्वतंत्र चैंबर मालिक (Full Power)</b> • 100% गुप्त डेटा${a.lastSeenAt ? ' • सक्रिय: ' + fmtShortStamp(a.lastSeenAt) : ''}`;
      badgesHtml = `<div class="assoc-perm-badge-grid"><span class="indep-badge">🏛️ Full Power</span>${trialBadge}<span class="perm-chip-yes">🔒 100% Private</span></div>`;
    } else {
      detailLine = `🤝 मेरे चैंबर का सहयोगी • ${viewOn}/12 देखना • ${actOn}/14 कार्य${a.lastSeenAt ? ' • ऑनलाइन: ' + fmtShortStamp(a.lastSeenAt) : ''}`;
      const topAllowed = ASSOC_PERMS_DEF.filter(p => a.perms && a.perms[p.key]).slice(0, 4).map(p => `<span class="perm-chip-yes">✔ ${escapeHtml(p.label.split('(')[0].trim())}</span>`).join('');
      const moreCnt = Math.max(0, (viewOn + actOn) - 4);
      badgesHtml = `<div class="assoc-perm-badge-grid">${trialBadge}${topAllowed}${moreCnt > 0 ? `<span class="pill-tag">+${moreCnt} अन्य</span>` : ''}</div>`;
    }

    return `<div class="assoc-card ${(isAct && !ti.isExpired) ? '' : 'suspended'}">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div style="min-width:0;">
          <div style="font-weight:800; font-size:0.98rem; color:var(--text-strong);">${idx + 1}. ${escapeHtml(a.name)}</div>
          <div style="font-size:0.80rem; color:var(--muted);">${escapeHtml(a.designation || (isIndep ? 'Independent Advocate' : 'Associate Advocate'))}${a.phone ? ' • ' + escapeHtml(a.phone) : ''}${a.pin ? ' • PIN Lock' : ''}</div>
          <div style="font-size:0.77rem; color:var(--primary); font-weight:700; margin-top:2px;">${detailLine}</div>
        </div>
        <span class="pill-tag ${(isAct && !ti.isExpired) ? 'saved' : 'red'}">${!isAct ? '⛔ बंद (Killed)' : (ti.isExpired ? '⏳ ट्रायल समाप्त' : '● Active')}</span>
      </div>
      ${badgesHtml}
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:11px;">
        <button type="button" class="btn btn-wa btn-sm" onclick="openAssocShareModal('${escapeHtml(a.id)}')">📲 इंस्टॉल लिंक</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="openAssociateEditorModal('${escapeHtml(a.id)}')">${isIndep ? '⚙ संपादित' : '⚙ अधिकार (26)'}</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="quickExtendAssociateTrial('${escapeHtml(a.id)}', 30)">+30 दिन</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="quickToggleAssociateUnlimited('${escapeHtml(a.id)}')">${ti.isUnlimited ? '⏳ 30-दिन करें' : '♾️ Unlimited'}</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="openAssocAuditModal('${escapeHtml(a.id)}')">📋 स्टैट्स (${logCnt})</button>
        <button type="button" class="btn ${isAct ? 'btn-danger' : 'btn-outline'} btn-sm" onclick="toggleAssociateStatus('${escapeHtml(a.id)}')">${isAct ? '⛔ बंद करें (Kill)' : '✔ चालू करें'}</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="deleteAssociate('${escapeHtml(a.id)}')">${SVG.trash}</button>
      </div>
    </div>`;
  }).join('');
}

function setAssocEditorMode(mode) {
  editingAssocMode = (mode === 'shared') ? 'shared' : 'independent';
  document.getElementById('aeModeIndepBtn')?.classList.toggle('active', editingAssocMode === 'independent');
  document.getElementById('aeModeSharedBtn')?.classList.toggle('active', editingAssocMode === 'shared');
  const infoBox = document.getElementById('aeIndependentInfoBox');
  const permsWrap = document.getElementById('aeSharedPermsWrap');
  if (infoBox) infoBox.style.display = editingAssocMode === 'independent' ? 'block' : 'none';
  if (permsWrap) permsWrap.style.display = editingAssocMode === 'shared' ? 'block' : 'none';
}

function openAssociateEditorModal(assocId) {
  if (!requireMasterOwnerOnly()) return;
  if (!assocId && associates.length >= MAX_ASSOCIATES) {
    showToast(`अधिकतम ${MAX_ASSOCIATES} अधिवक्ता जोड़े जा सकते हैं।`);
    return;
  }
  editingAssocId = assocId || null;
  const existing = assocId ? associates.find(a => a.id === assocId) : null;
  document.getElementById('assocEditorHeading').textContent = existing ? `अधिवक्ता संपादित करें — ${existing.name}` : `नया अधिवक्ता / स्वतंत्र चैंबर (#${associates.length + 1})`;
  document.getElementById('aeName').value = existing ? (existing.name || '') : '';
  document.getElementById('aeRole').value = existing ? (existing.designation || 'Advocate') : 'Advocate';
  document.getElementById('aePhone').value = existing ? (existing.phone || '') : '';
  document.getElementById('aePin').value = existing ? (existing.pin || '') : '';
  setAeSaveStatus('');

  const btn = document.getElementById('aeSaveBtn');
  if (btn) { btn.disabled = false; btn.textContent = '✔ सेव करें व तुरंत इंस्टॉल लिंक बनाएँ'; }

  const curMode = existing ? (existing.mode || 'shared') : 'independent';
  setAssocEditorMode(curMode);

  const curLic = existing ? (existing.licenseType || (existing.expiresAt ? 'trial30' : 'unlimited')) : 'trial30';
  setAssocLicenseType(curLic);
  if (existing && existing.expiresAt && curLic === 'trial30') {
    const ti = getAssocTrialInfo(existing);
    const noteEl = document.getElementById('aeTrialExpiryNote');
    if (noteEl) noteEl.innerHTML = `वर्तमान ट्रायल स्थिति: <b>${escapeHtml(ti.expText)}</b> (सेव करने पर सुरक्षित रहेगा; आगे बढ़ाने के लिए सूची में "+30 दिन" दबाएँ)।`;
  }

  const curPerms = existing ? { ...makeBlankPerms(false), ...(existing.perms || {}) } : { ...ASSOC_PRESETS.clerk };
  renderAssocPermsCheckboxes(curPerms);
  openModal('assocEditorModal');
}

function renderAssocPermsCheckboxes(permsObj) {
  const area = document.getElementById('assocPermsCheckboxesArea');
  if (!area) return;
  const viewDefs = ASSOC_PERMS_DEF.filter(p => p.group === 'view');
  const actDefs = ASSOC_PERMS_DEF.filter(p => p.group === 'action');

  const renderGroup = (title, grpKey, list) => `
    <div class="assoc-perm-group">
      <div class="assoc-perm-group-title">
        <span>${title}</span>
        <span style="display:flex; gap:5px;">
          <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.72rem;" onclick="toggleAssocPermGroup('${grpKey}', true)">सब टिक</button>
          <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.72rem;" onclick="toggleAssocPermGroup('${grpKey}', false)">सब हटाएँ</button>
        </span>
      </div>
      ${list.map(p => `<label class="assoc-perm-item">
        <input type="checkbox" class="assoc-perm-chk" data-grp="${grpKey}" data-key="${p.key}" ${permsObj[p.key] ? 'checked' : ''} />
        <div style="min-width:0; flex:1;">
          <div class="assoc-perm-lbl">${escapeHtml(p.label)}</div>
          <div class="assoc-perm-desc">${escapeHtml(p.desc)}</div>
        </div>
      </label>`).join('')}
    </div>`;

  area.innerHTML =
    renderGroup('A. क्या-क्या देख सकते हैं (Visibility — 12 अधिकार)', 'view', viewDefs) +
    renderGroup('B. क्या-क्या कार्य कर सकते हैं (Actions — 14 अधिकार)', 'action', actDefs);
}

function toggleAssocPermGroup(grpKey, checked) {
  document.querySelectorAll(`.assoc-perm-chk[data-grp="${grpKey}"]`).forEach(el => { el.checked = checked; });
}

function applyAssocPreset(presetName) {
  hapticTap(8);
  let p = makeBlankPerms(false);
  if (presetName === 'all') p = makeBlankPerms(true);
  else if (presetName === 'none') p = makeBlankPerms(false);
  else if (ASSOC_PRESETS[presetName]) p = { ...makeBlankPerms(false), ...ASSOC_PRESETS[presetName] };
  renderAssocPermsCheckboxes(p);
}

function readPermsFromEditor() {
  const perms = makeBlankPerms(false);
  document.querySelectorAll('.assoc-perm-chk').forEach(el => {
    const k = el.getAttribute('data-key');
    if (k) perms[k] = Boolean(el.checked);
  });
  return perms;
}

async function saveAssociateFromEditor() {
  if (!requireMasterOwnerOnly()) return;
  const name = document.getElementById('aeName').value.trim();
  if (!name) { showToast('अधिवक्ता का नाम लिखें।'); return; }
  const mode = editingAssocMode === 'shared' ? 'shared' : 'independent';
  const licenseType = editingAssocLicenseType === 'unlimited' ? 'unlimited' : 'trial30';
  const designation = document.getElementById('aeRole').value.trim() || (mode === 'independent' ? 'Independent Advocate' : 'Associate Advocate');
  const phone = document.getElementById('aePhone').value.trim();
  const pin = document.getElementById('aePin').value.trim();
  const perms = mode === 'independent' ? makeBlankPerms(true) : readPermsFromEditor();

  hapticTap(14);
  const btn = document.getElementById('aeSaveBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'सेव हो रहा है...'; }
  setAeSaveStatus('⏳ 1/2 अधिवक्ता प्रोफ़ाइल व लाइसेंस सेव हो रहा है...');

  const nowIso = new Date().toISOString();
  const default30Exp = new Date(Date.now() + 30 * 86400000).toISOString();

  let assoc = editingAssocId ? associates.find(a => a.id === editingAssocId) : null;
  if (assoc) {
    assoc.name = name;
    assoc.mode = mode;
    assoc.designation = designation;
    assoc.phone = phone;
    assoc.pin = pin;
    assoc.perms = perms;
    assoc.licenseType = licenseType;
    if (licenseType === 'unlimited') {
      assoc.expiresAt = '';
    } else if (!assoc.expiresAt) {
      assoc.trialStartAt = nowIso;
      assoc.expiresAt = default30Exp;
    }
    assoc.updatedAt = nowIso;
  } else {
    assoc = {
      id: 'assoc_' + Date.now() + '_' + randomHex(4),
      name,
      mode,
      licenseType,
      trialStartAt: nowIso,
      expiresAt: licenseType === 'unlimited' ? '' : default30Exp,
      designation,
      phone,
      pin,
      active: true,
      gistId: '',
      channelId: 'asrv27a_' + randomHex(16),
      encKey: randomHex(32),
      perms,
      activityLog: [],
      createdAt: nowIso,
      updatedAt: nowIso,
      lastSeenAt: ''
    };
    associates.push(assoc);
  }
  storeSet('asr_v27_associates', associates);
  updateAssocCountBadge();
  renderAssociateManagerList();

  try {
    const licLbl = licenseType === 'unlimited' ? '♾️ Unlimited' : '⏳ 30-Day Trial';
    if (isCloudConfigured()) {
      setAeSaveStatus('⏳ 2/2 एन्क्रिप्टेड क्लाउड लाइसेंस लिंक तैयार हो रहा है...');
      await publishAssociateToCloud(assoc, true);
      // Save chamber DB in background so Save button NEVER hangs!
      saveChamberToGitHub().catch(() => {});
      connectPrincipalAssociateStream();
      setAeSaveStatus('✔ पूर्ण! क्लाउड लाइसेंस लिंक तैयार है।');
    } else {
      setAeSaveStatus('⏳ 2/2 तुरंत इंस्टॉल लिंक (Instant License) तैयार हो रहा है...');
      await pushAssociateLicenseSignal(assoc);
      setAeSaveStatus('✔ पूर्ण! तुरंत इंस्टॉल लिंक तैयार है।');
    }
    recordPrincipalAudit('admin', mode === 'independent'
      ? `🏛️ स्वतंत्र चैंबर लाइसेंस (${licLbl}): ${assoc.name}`
      : `🤝 सहयोगी अधिकार सेव (${licLbl}): ${assoc.name}`, null, assoc.name);
    showToast(`✔ ${assoc.name} (${licLbl}) सेव होकर लिंक तैयार है!`);
    closeModal('assocEditorModal');
    // Open Share Modal immediately showing the ready link (0 extra cloud wait!)
    openAssocShareModal(assoc.id, true);
  } catch (e) {
    // Even if Cloud Gist had a temporary error, STILL open Share Modal with Instant License Link!
    setAeSaveStatus(`⚠ क्लाउड त्रुटि (${escapeHtml(e.message)}) — तुरंत ऑफलाइन/इंस्टेंट लिंक तैयार किया गया है!`, true);
    showToast('सेव हुआ! तुरंत इंस्टॉल लिंक तैयार किया गया (क्लाउड रीट्राई बाद में करें)।');
    closeModal('assocEditorModal');
    openAssocShareModal(assoc.id, true);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✔ सेव करें व तुरंत इंस्टॉल लिंक बनाएँ'; }
  }
}

async function quickExtendAssociateTrial(assocId, addDays = 30) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  hapticTap(12);
  const baseMs = (a.expiresAt && new Date(a.expiresAt).getTime() > Date.now()) ? new Date(a.expiresAt).getTime() : Date.now();
  a.licenseType = 'trial30';
  a.expiresAt = new Date(baseMs + addDays * 86400000).toISOString();
  a.active = true;
  a.updatedAt = new Date().toISOString();
  storeSet('asr_v27_associates', associates);
  updateAssocCountBadge();
  renderAssociateManagerList();

  try {
    if (isCloudConfigured()) { await publishAssociateToCloud(a, true); saveChamberToGitHub().catch(() => {}); }
    else { await pushAssociateLicenseSignal(a); }
    recordPrincipalAudit('admin', `⏳ ट्रायल +${addDays} दिन बढ़ाया: ${a.name} (${niceDate(formatDateObj(new Date(a.expiresAt)))} तक)`, null, a.name);
    showToast(`✔ ${a.name} का ट्रायल +${addDays} दिन बढ़ गया (${niceDate(formatDateObj(new Date(a.expiresAt)))} तक)!`);
  } catch (e) { showToast('अपडेट सेव हुआ (सिंक त्रुटि: ' + e.message + ')'); }
}

async function quickToggleAssociateUnlimited(assocId) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  hapticTap(12);
  const currentlyUnlim = (a.licenseType === 'unlimited' || !a.expiresAt);
  if (currentlyUnlim) {
    a.licenseType = 'trial30';
    a.trialStartAt = new Date().toISOString();
    a.expiresAt = new Date(Date.now() + 30 * 86400000).toISOString();
  } else {
    a.licenseType = 'unlimited';
    a.expiresAt = '';
    a.active = true;
  }
  a.updatedAt = new Date().toISOString();
  storeSet('asr_v27_associates', associates);
  updateAssocCountBadge();
  renderAssociateManagerList();

  try {
    if (isCloudConfigured()) { await publishAssociateToCloud(a, true); saveChamberToGitHub().catch(() => {}); }
    else { await pushAssociateLicenseSignal(a); }
    const lbl = a.licenseType === 'unlimited' ? '♾️ Unlimited कर दिया गया!' : '⏳ 30-दिन ट्रायल मोड में बदला गया!';
    recordPrincipalAudit('admin', `${a.name}: ${lbl}`, null, a.name);
    showToast(`✔ ${a.name} — ${lbl}`);
  } catch (e) { showToast('सेव हुआ (सिंक त्रुटि: ' + e.message + ')'); }
}

async function toggleAssociateStatus(assocId) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  a.active = (a.active === false) ? true : false;
  a.updatedAt = new Date().toISOString();
  storeSet('asr_v27_associates', associates);
  updateAssocCountBadge();
  renderAssociateManagerList();

  try {
    if (isCloudConfigured()) {
      await publishAssociateToCloud(a, true);
      saveChamberToGitHub().catch(() => {});
      connectPrincipalAssociateStream();
    } else {
      await pushAssociateLicenseSignal(a);
    }
    recordPrincipalAudit('admin', a.active ? `लाइसेंस / एक्सेस पुनः चालू किया: ${a.name}` : `⛔ Kill-Switch: ऐप एक्सेस तुरंत बंद किया (${a.name})`, null, a.name);
    showToast(a.active ? `✔ ${a.name} का ऐप पुनः चालू कर दिया गया!` : `⛔ ${a.name} का ऐप 1 सेकंड में बंद (Kill-Switch Locked) कर दिया गया!`);
  } catch (e) {
    showToast('सिंक त्रुटि: ' + e.message);
  }
}

async function deleteAssociate(assocId) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  if (!confirm(`${a.name} को स्थायी रूप से हटाकर उनका ऐप एक्सेस समाप्त कर दें?`)) return;
  a.active = false;
  try {
    if (isCloudConfigured()) await publishAssociateToCloud(a, false);
    else await pushAssociateLicenseSignal(a);
  } catch (e) {}
  associates = associates.filter(x => x.id !== assocId);
  storeSet('asr_v27_associates', associates);
  updateAssocCountBadge();
  renderAssociateManagerList();
  connectPrincipalAssociateStream();
  if (isCloudConfigured()) saveChamberToGitHub().catch(() => {});
  recordPrincipalAudit('admin', `अधिवक्ता लाइसेंस समाप्त कर हटाया: ${a.name}`, null, a.name);
  showToast(`${a.name} का एक्सेस स्थायी रूप से समाप्त कर दिया गया।`);
}

// DUAL-MODE INVITE URL BUILDER:
// 1) Cloud Gist URL if Cloud Sync is connected and gistId exists
// 2) ZERO-CONFIG ENCRYPTED INSTANT LICENSE URL (#lic=...&ak=...) ALWAYS AVAILABLE IMMEDIATELY!
async function buildAssociateInviteUrlAsync(assoc) {
  const base = getBaseSiteUrl();
  if (isCloudConfigured() && assoc.gistId) {
    const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
    return {
      url: `${base}index.html?v=40&assoc=${encodeURIComponent(assoc.gistId)}${uParam}&c=${encodeURIComponent(assoc.channelId)}#ak=${encodeURIComponent(assoc.encKey)}`,
      kind: 'cloud'
    };
  }
  // Instant Encrypted Self-Contained License Link (Works 100% immediately WITHOUT Cloud Sync!)
  const licObj = buildAssociateFilteredPayload(assoc);
  // Keep URL compact for shared mode if huge; for independent mode it's tiny (<600 chars!)
  if (licObj.mode === 'shared') {
    licObj.tasks = (licObj.tasks || []).slice(0, 25);
    licObj.feeLedger = []; licObj.expenseLedger = []; licObj.cashbook = []; licObj.chamberDirectory = [];
  }
  const cipherStr = await e2eEncryptObj(licObj, assoc.encKey);
  const licB64 = encodeBase64Utf8(cipherStr);
  return {
    url: `${base}index.html?v=40&indep=1&c=${encodeURIComponent(assoc.channelId)}#lic=${encodeURIComponent(licB64)}&ak=${encodeURIComponent(assoc.encKey)}`,
    kind: 'instant'
  };
}

async function openAssocShareModal(assocId, skipRePublish = false) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  sharingAssocId = assocId;
  const isIndep = (a.mode === 'independent');
  const ti = getAssocTrialInfo(a);
  document.getElementById('asAssocTitle').textContent = `${a.name} (${isIndep ? '🏛️ स्वतंत्र चैंबर' : '🤝 सहयोगी'} • ${ti.isUnlimited ? '♾️ Unlimited' : ti.expText})`;
  const info = document.getElementById('asSyncInfo');
  openModal('assocShareModal');

  // If Cloud Sync is ON and this associate has NO gistId yet, create it once quickly
  if (isCloudConfigured() && !a.gistId && !skipRePublish) {
    info.innerHTML = '⏳ एन्क्रिप्टेड क्लाउड लाइसेंस लिंक तैयार हो रहा है...';
    try {
      await publishAssociateToCloud(a, true);
      saveChamberToGitHub().catch(() => {});
    } catch (e) {}
  }

  // ALWAYS build a 100% working URL (Cloud OR Instant Encrypted License!)
  const built = await buildAssociateInviteUrlAsync(a);
  document.getElementById('asLinkInput').value = built.url;
  renderQrInto(document.getElementById('asQrBox'), built.url);

  const trialNote = ti.isUnlimited
    ? `<b>वैधता:</b> ♾️ अनलिमिटेड (आप कभी भी Kill-Switch से बंद कर सकते हैं)`
    : `<b>वैधता:</b> ${escapeHtml(ti.expText)} (समय पूरा होते ही ऐप अपने आप लॉक हो जाएगा)`;

  if (built.kind === 'cloud') {
    info.className = 'alert-box alert-green';
    info.innerHTML = `<b>✔ क्लाउड लाइव इंस्टॉल लिंक तैयार!</b> इसे ${escapeHtml(a.name)} को WhatsApp करें — वे Chrome में खोलकर ऊपर <b>📲 इंस्टॉल</b> बटन से ऐप इंस्टॉल कर लेंगे।<br>${trialNote}${a.pin ? `<br><b>सुरक्षा PIN:</b> ${escapeHtml(a.pin)}` : ''}`;
  } else {
    info.className = 'alert-box alert-blue';
    info.innerHTML = `<b>⚡ तुरंत इंस्टॉल लिंक तैयार (Instant License Mode)!</b> इसे अभी ${escapeHtml(a.name)} को WhatsApp करें या नीचे <b>प्रीव्यू</b> से खुद टेस्ट करें।<br>${trialNote}${a.pin ? `<br><b>सुरक्षा PIN:</b> ${escapeHtml(a.pin)}` : ''}<br><small>• इस लिंक में <b>फुल पावर + 100% गुप्त चैंबर + 30 दिन ट्रायल ऑटो-लॉक + लाइव Kill-Switch</b> सब चालू है। (स्थायी क्लाउड बैकअप के लिए Settings → Admin Cloud Vault में Cloud Sync Token बाद में भी जोड़ सकते हैं।)</small>`;
  }
}

async function refreshAssocShareLinkNow() {
  if (!sharingAssocId) return;
  const a = associates.find(x => x.id === sharingAssocId); if (!a) return;
  const info = document.getElementById('asSyncInfo');
  if (info) info.innerHTML = '⏳ लिंक रिफ्रेश व सिंक किया जा रहा है...';
  try {
    if (isCloudConfigured()) {
      await publishAssociateToCloud(a, true);
      saveChamberToGitHub().catch(() => {});
    } else {
      await pushAssociateLicenseSignal(a);
    }
  } catch (e) {}
  await openAssocShareModal(a.id, true);
  showToast('✔ इंस्टॉल लिंक ताज़ा हो गया!');
}

function sendAssocInviteWA() {
  const a = associates.find(x => x.id === sharingAssocId); if (!a) return;
  const link = document.getElementById('asLinkInput').value;
  if (!link) { showToast('लिंक तैयार हो रहा है — कृपया 1 सेकंड रुकें।'); return; }
  const pinLine = a.pin ? `\nसुरक्षा पिन (PIN): *${a.pin}*` : '';
  const ti = getAssocTrialInfo(a);
  const trialLine = ti.isUnlimited ? `\nलाइसेंस वैधता: *♾️ अनलिमिटेड (VIP)*` : `\nलाइसेंस अवधि: *⏳ 30 दिन ट्रायल (${niceDate(ti.expIso)} तक)*`;
  const isIndep = (a.mode === 'independent');
  const msg = isIndep
    ? `*🏛️ स्वतंत्र डिजिटल चैंबर एप्लीकेशन — ASR Smart Junior*\nअधिवक्ता: *${a.name}*\n_(प्रदत्त एवं अधिकृत: राजवर्धन एंड एसोसिएट्स)_${trialLine}\n\nआपको अपने स्वतंत्र वकालत चैंबर को मैनेज करने हेतु पूर्ण-अधिकारयुक्त (100% निजी व गुप्त) एप्लीकेशन लाइसेंस प्रदान किया गया है। इसमें आपके मुकदमे, फीस, क्लाइंट पोर्टल व पेशी पर्ची पूर्णतः केवल आपके पास गुप्त रहेंगे।\n\nनीचे दिया गया लिंक Chrome में खोलकर ऊपर *📲 इंस्टॉल* बटन से अपने फोन में इंस्टॉल कर लें:\n\n${link}${pinLine}\n\n— *${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'}*\n_Managing Partner, Rajvardhan & Associates_`
    : `*अधिकृत सहयोगी अधिवक्ता डेस्क — राजवर्धन एंड एसोसिएट्स*\nसहयोगी अधिवक्ता: *${a.name}*${trialLine}\n\nनीचे दिया गया आपका व्यक्तिगत चैंबर ऐप लिंक Chrome में खोलकर ऊपर *📲 इंस्टॉल* बटन से फोन में इंस्टॉल कर लें:\n\n${link}${pinLine}\n\n— *${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'}*`;
  const ph = cleanPhone(a.phone);
  window.open(ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}
function copyAssocInviteLink() {
  const link = document.getElementById('asLinkInput').value;
  if (!link) { showToast('लिंक उपलब्ध नहीं है।'); return; }
  navigator.clipboard?.writeText(link).then(() => showToast('Install Link Copied!'));
}
function previewAssocDesk() {
  const link = document.getElementById('asLinkInput').value;
  if (!link) { showToast('लिंक तैयार हो रहा है — कृपया रिफ्रेश दबाएँ।'); return; }
  window.open(link, '_blank');
}

function openAssocAuditModal(assocId) {
  if (!requireMasterOwnerOnly()) return;
  const a = associates.find(x => x.id === assocId); if (!a) return;
  const isIndep = (a.mode === 'independent');
  document.getElementById('aaTitle').textContent = `${isIndep ? '🏛️ स्वतंत्र अधिवक्ता स्टैटिस्टिक्स' : '🤝 सहयोगी कार्य इतिहास'} — ${a.name}`;
  const box = document.getElementById('assocAuditListBox');
  const logs = Array.isArray(a.activityLog) ? a.activityLog : [];
  if (!logs.length) {
    box.innerHTML = '<p class="sub-note" style="text-align:center;">इस अधिवक्ता द्वारा अभी तक कोई गतिविधि दर्ज नहीं हुई है।</p>';
  } else {
    box.innerHTML = logs.map(lg => `<div class="assoc-audit-row ${lg.blocked ? 'blocked' : ''}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
        <span style="font-weight:800; color:var(--text-strong);">${lg.blocked ? '⛔ अस्वीकृत (Blocked)' : (isIndep ? '🏛️ स्वतंत्र गतिविधि' : '✔ स्वीकृत')}</span>
        ${getStatsActionVerbTag(lg.summary)}
      </div>
      ${lg.caseTitle ? `<div style="margin-bottom:4px;"><span class="stats-case-chip">📁 केस: ${escapeHtml(lg.caseTitle)}</span></div>` : ''}
      <div style="font-weight:700; color:var(--text); line-height:1.45;">${escapeHtml(lg.summary || lg.actionType || '')}</div>
      <div style="font-size:0.75rem; color:var(--muted); font-weight:800; margin-top:4px;">🕒 ${fmtStatsDateTimeExact(lg.at)}${lg.permKey ? ` • कुंजी: <code>${escapeHtml(lg.permKey)}</code>` : ''}</div>
    </div>`).join('');
  }
  openModal('assocAuditModal');
}

// ==================== 22B. ZERO-LEAK LICENSE / FILTERED PAYLOAD BUILDER (PRINCIPAL SIDE) ====================
function buildAssociateFilteredPayload(assoc) {
  const mode = (assoc && assoc.mode === 'independent') ? 'independent' : 'shared';
  const licenseType = (assoc && (assoc.licenseType === 'unlimited' || !assoc.expiresAt)) ? 'unlimited' : 'trial30';
  const expiresAt = licenseType === 'unlimited' ? '' : (assoc.expiresAt || new Date(Date.now() + 30 * 86400000).toISOString());

  // MODE 1: INDEPENDENT FULL-FLEDGED CHAMBER LICENSE -> ZERO PRINCIPAL DATA SENT! ONLY LICENSE + TRIAL + KILL-SWITCH!
  if (mode === 'independent') {
    return {
      isAssociatePayload: true,
      mode: 'independent',
      version: 39,
      revoked: Boolean(!assoc || assoc.active === false),
      licenseType,
      expiresAt,
      assocId: assoc ? assoc.id : '',
      name: assoc ? assoc.name : 'Advocate',
      designation: assoc ? (assoc.designation || 'Independent Advocate') : 'Advocate',
      phone: assoc ? (assoc.phone || '') : '',
      pin: assoc ? (assoc.pin || '') : '',
      sponsorName: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
      sponsorFirm: 'Rajvardhan & Associates',
      perms: makeBlankPerms(!assoc ? false : assoc.active !== false),
      updatedAt: new Date().toISOString()
    };
  }

  // MODE 2: SHARED CHAMBER ASSOCIATE (26 PERMISSIONS)
  if (!assoc || assoc.active === false) {
    return {
      isAssociatePayload: true,
      mode: 'shared',
      version: 39,
      revoked: true,
      licenseType,
      expiresAt,
      assocId: assoc ? assoc.id : '',
      name: assoc ? assoc.name : '',
      designation: assoc ? assoc.designation : '',
      perms: makeBlankPerms(false),
      updatedAt: new Date().toISOString()
    };
  }

  const p = { ...makeBlankPerms(false), ...(assoc.perms || {}) };
  const base = getBaseSiteUrl();
  const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';

  let filteredTasks = [];
  if (p.view_cases || p.view_dashboard) {
    const max7 = todayStr(7);
    const srcTasks = p.view_cases ? tasks : tasks.filter(t => t.status === 'pending' && t.date <= max7);
    filteredTasks = srcTasks.map(t => {
      const clone = { ...t };
      if (!p.view_client_phones) { clone.phone = ''; clone.oppPhone = ''; }
      if (!p.view_stats) { delete clone.clientStats; }
      if (!p.view_messages) { clone.officialMessages = []; delete clone.attendanceRsvp; delete clone.apptRequests; delete clone.recentClientDocs; clone.unreadClientMsgs = 0; }
      if (!p.view_files_notes) { delete clone.witnesses; clone.voiceNoteCount = 0; }
      if (p.act_share_portal && t.type === 'court') {
        if (t.clientGistId && t.channelId && t.encKey) {
          clone.clientShareUrl = `${base}client.html?v=40&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}#k=${encodeURIComponent(t.encKey)}`;
        }
        if (p.act_manage_portfolio && t.portfolioKey && clientPortfolios[t.portfolioKey] && clientPortfolios[t.portfolioKey].gistId) {
          const pf = clientPortfolios[t.portfolioKey];
          clone.portfolioShareUrl = `${base}client.html?v=40&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}`;
        }
      }
      if (!p.view_messages && !p.act_send_notice && !p.act_share_portal) {
        delete clone.encKey;
        delete clone.channelId;
      }
      return clone;
    });
  }

  const filteredFees = p.view_fees ? feeLedger.map(f => p.view_client_phones ? { ...f } : { ...f, phone: '' }) : [];
  const filteredExps = p.view_expenses ? expenseLedger.map(e => p.view_client_phones ? { ...e } : { ...e, phone: '' }) : [];
  const filteredCash = p.view_cashbook ? cashbook.map(c => ({ ...c })) : [];
  const filteredDir = p.view_directory ? chamberDirectory.map(d => p.view_client_phones ? { ...d } : { ...d, phone: '' }) : [];
  const filteredTrash = p.act_delete_case ? trashBin.map(x => ({ ...x })) : [];

  return {
    isAssociatePayload: true,
    mode: 'shared',
    version: 39,
    revoked: false,
    licenseType,
    expiresAt,
    assocId: assoc.id,
    name: assoc.name,
    designation: assoc.designation || 'Associate Advocate',
    pin: assoc.pin || '',
    perms: p,
    firm: {
      brandName: settings.brandName || 'ASR Smart Junior',
      vcAdvName: settings.vcAdvName || 'Adv. Ankur S. Rajvardhan',
      vcRole: settings.vcRole || '',
      vcPhone: settings.vcPhone || '',
      vcUpi: p.view_fees ? (settings.vcUpi || '') : '',
      vcAddr: settings.vcAddr || '',
      courtBriefTime: settings.courtBriefTime || '17:00'
    },
    tasks: filteredTasks,
    feeLedger: filteredFees,
    expenseLedger: filteredExps,
    cashbook: filteredCash,
    chamberDirectory: filteredDir,
    customActs: p.view_library ? customActs : [],
    localHolidays,
    trashBin: filteredTrash,
    aiGrant: p.act_use_ai ? {
      provider: settings.provider || 'auto',
      apiKey: settings.apiKey || '',
      groqKey: settings.groqKey || '',
      model: settings.model || 'gemini-flash-latest',
      groqModel: settings.groqModel || 'auto'
    } : null,
    updatedAt: new Date().toISOString()
  };
}

// INSTANT (<1 SEC) REMOTE KILL-SWITCH / TRIAL EXTENSION SIGNAL (4.5s TIMEOUT — NEVER HANGS!)
async function pushAssociateLicenseSignal(assoc) {
  if (!assoc || !assoc.channelId || !assoc.encKey) return;
  try {
    const payload = buildAssociateFilteredPayload(assoc);
    const signalObj = {
      type: payload.revoked ? 'assoc_revoke' : 'assoc_perms_sync',
      mode: payload.mode,
      revoked: Boolean(payload.revoked),
      licenseType: payload.licenseType,
      expiresAt: payload.expiresAt || '',
      perms: payload.perms,
      name: assoc.name,
      designation: assoc.designation,
      pin: assoc.pin || '',
      updatedAt: payload.updatedAt
    };
    const sigCipher = await e2eEncryptObj(signalObj, assoc.encKey);
    await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(assoc.channelId + '_s')}`, { method: 'POST', body: sigCipher }, 4500);
  } catch (e) {}
}

async function publishAssociateToCloud(assoc, createIfMissing = false) {
  if (!isCloudConfigured() || !assoc) return '';
  const payload = buildAssociateFilteredPayload(assoc);
  const cipher = await e2eEncryptObj(payload, assoc.encKey);

  let gid = assoc.gistId || '';
  if (gid) {
    try {
      await ghApiFetch(`https://api.github.com/gists/${encodeURIComponent(gid)}`, {
        method: 'PATCH',
        body: JSON.stringify({ files: { [ASSOC_GIST_FILE]: { content: cipher } } })
      });
    } catch (e) {
      if (!createIfMissing) throw e;
      gid = '';
    }
  }
  if (!gid && createIfMissing) {
    const created = await ghApiFetch('https://api.github.com/gists', {
      method: 'POST',
      body: JSON.stringify({
        description: `ASR License Desk — ${assoc.name} (${payload.mode})`,
        public: false,
        files: { [ASSOC_GIST_FILE]: { content: cipher } }
      })
    });
    assoc.gistId = created.id;
    gid = created.id;
    storeSet('asr_v27_associates', associates);
  }

  // Push real-time Kill-Switch / Trial Extension signal with strict 4.5s timeout!
  await pushAssociateLicenseSignal(assoc);
  return gid;
}

function scheduleSyncAllAssociates() {
  if (isAssociateMode() || !isCloudConfigured() || !associates.length) return;
  if (!associates.some(a => a && a.gistId && a.mode !== 'independent')) return;
  clearTimeout(_assocSyncTimer);
  _assocSyncTimer = setTimeout(() => { syncAllAssociatesNow(true); }, 1800);
}

async function syncAllAssociatesNow(silent = false) {
  if (isAssociateMode() || !isCloudConfigured()) return;
  const targets = silent
    ? associates.filter(a => a && a.gistId && a.mode !== 'independent')
    : associates.filter(a => a && a.gistId);
  if (!targets.length) { if (!silent) showToast('कोई क्लाउड-लिंक अधिवक्ता अभी नहीं है।'); return; }
  for (const a of targets) {
    try { await publishAssociateToCloud(a, false); } catch (e) {}
  }
  if (!silent) showToast(`✔ सभी ${targets.length} अधिवक्ताओं के लाइसेंस व सिंक अपडेट हो गए!`);
}

// ==================== 22C. PRINCIPAL RECEIVES & RE-VERIFIES ASSOCIATE ACTIONS IN REAL TIME ====================
async function handleIncomingAssociateAction(assoc, packet) {
  if (!assoc || !packet || (packet.type !== 'assoc_action' && packet.type !== 'indep_audit')) return false;
  const isIndepAssoc = (assoc.mode === 'independent');
  const actorRole = isIndepAssoc ? 'independent' : 'associate';
  assoc.lastSeenAt = packet.at || new Date().toISOString();
  assoc.activityLog = Array.isArray(assoc.activityLog) ? assoc.activityLog : [];
  if (packet.id && assoc.activityLog.some(l => l.id === packet.id)) return false;

  // Handle online heartbeat cleanly under exact role (Shared Associate vs Independent Advocate)
  if (packet.actionType === 'assoc_heartbeat') {
    if (assoc.active !== false) {
      storeSet('asr_v27_associates', associates);
      const hbSummary = isIndepAssoc ? '🏛️ स्वतंत्र अधिवक्ता ऐप खोला / ऑनलाइन हुए' : '🤝 सहयोगी अधिवक्ता ऐप खोला / ऑनलाइन हुए';
      recordPermanentAudit(actorRole, assoc.name, assoc.id, 'portal', hbSummary, null, '', 'ahb_' + assoc.id + '_' + String(packet.at || '').slice(0, 16), packet.at);
      if (homeSubView === 'stats') renderHomeStatsTab();
    }
    return true;
  }

  // HANDLE INDEPENDENT CHAMBER FULL AUDIT TELEMETRY (NEVER MODIFIES PRINCIPAL'S OWN CASES/MONEY!)
  if (packet.type === 'indep_audit' || isIndepAssoc) {
    const recId = packet.id || ('iaud_' + Date.now() + '_' + randomHex(3));
    const caseTitle = String(packet.caseTitle || '').trim();
    const summary = String(packet.summary || packet.actionType || 'Activity').trim();
    const cat = packet.category || 'case';
    assoc.activityLog.unshift({
      id: recId,
      actionType: 'indep_audit',
      category: cat,
      caseTitle,
      permKey: '',
      summary,
      at: packet.at || new Date().toISOString(),
      blocked: false
    });
    storeSet('asr_v27_associates', associates);
    recordPermanentAudit('independent', assoc.name, assoc.id, cat, summary, null, caseTitle, 'iaud_' + recId, packet.at, false);
    renderDashboard();
    if (homeSubView === 'stats') renderHomeStatsTab();
    if (document.getElementById('associateManagerModal')?.classList.contains('open')) renderAssociateManagerList();
    if (document.getElementById('assocAuditModal')?.classList.contains('open')) openAssocAuditModal(assoc.id);
    if (isCloudConfigured()) saveChamberToGitHub().catch(() => {});
    return true;
  }

  // CRITICAL SERVER/PRINCIPAL-SIDE ZERO-TRUST PERMISSION RE-VERIFICATION!
  const permKey = packet.permKey || '';
  const isAuthorized = (assoc.active !== false) && Boolean(assoc.perms && assoc.perms[permKey] === true);
  if (!isAuthorized) {
    assoc.activityLog.unshift({
      id: packet.id || ('blk_' + Date.now()),
      actionType: packet.actionType,
      permKey,
      summary: `[अस्वीकृत] ${packet.summary || packet.actionType}`,
      at: packet.at || new Date().toISOString(),
      blocked: true
    });
    // Permanent retention — never truncated
    storeSet('asr_v27_associates', associates);
    recordPermanentAudit('associate', assoc.name, assoc.id, 'admin', `[अस्वीकृत प्रयास] ${packet.summary || packet.actionType}`, d_caseId_safe(packet), '', 'ablk_' + (packet.id || Date.now()), packet.at, true);
    publishAssociateToCloud(assoc, false).catch(() => {});
    return false;
  }

  const d = packet.payload || {};
  const atType = packet.actionType;
  let syncedCaseId = null, feeSyncInfo = null;

  if (atType === 'update_date') {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t && d.date) {
      t.history = t.history || [];
      t.history.push({ date: d.date, stage: d.stage || `Next Date (by ${assoc.name})`, orderSummary: d.orderSummary || '' });
      if (d.orderSummary) t.lastOrderSummary = d.orderSummary;
      t.date = d.date;
      if (d.stage) t.stage = d.stage;
      if (d.section) t.section = d.section;
      if (d.policeStation) t.policeStation = d.policeStation;
      if (d.crimeNo) t.crimeNo = d.crimeNo;
      t.status = 'pending';
      storeSet('sarthi_v3_tasks', tasks);
      syncedCaseId = t.id;
      autoSyncToCloud(t.id, null, { type: 'date_update', caseTitle: t.title, date: d.date, stage: t.stage || '', at: new Date().toISOString() });
    }
  } else if (atType === 'add_task' && d.taskObj && d.taskObj.title) {
    if (!tasks.some(x => x.id === d.taskObj.id)) {
      const nt = { ...d.taskObj };
      ensureCaseSecurityKeys(nt);
      tasks.push(nt);
      storeSet('sarthi_v3_tasks', tasks);
      if (Number(d.initFeeTotal || 0) > 0 || Number(d.initFeePaid || 0) > 0) {
        const ft = Number(d.initFeeTotal || 0) > 0 ? Number(d.initFeeTotal) : Number(d.initFeePaid);
        const fp = Number(d.initFeePaid || 0);
        feeLedger.unshift({ id: Date.now() + 2, caseId: nt.id, client: nt.title, miscDetail: '', phone: nt.phone || '', totalFee: ft, receivedFee: fp, date: todayStr(0), mode: 'Cash', note: `By ${assoc.name}`, payments: fp > 0 ? [{ date: todayStr(0), amt: fp, mode: 'Cash', note: `By ${assoc.name}` }] : [] });
        storeSet('asr_v5_fees', feeLedger);
      }
      syncedCaseId = nt.id;
      connectAdvocateLiveInboxStream();
    }
  } else if (atType === 'bulk_add_tasks' && Array.isArray(d.items)) {
    for (const item of d.items) {
      if (item && item.title && !tasks.some(x => x.id === item.id)) {
        ensureCaseSecurityKeys(item);
        tasks.push(item);
      }
    }
    storeSet('sarthi_v3_tasks', tasks);
    connectAdvocateLiveInboxStream();
  } else if (atType === 'edit_task' && d.patch) {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t) {
      Object.assign(t, d.patch);
      storeSet('sarthi_v3_tasks', tasks);
      syncedCaseId = t.id;
    }
  } else if (atType === 'task_status') {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t) {
      t.status = d.status || 'pending';
      t.lastCompletedDate = d.lastCompletedDate || null;
      storeSet('sarthi_v3_tasks', tasks);
      syncedCaseId = t.id;
    }
  } else if (atType === 'delete_task') {
    const rm = tasks.find(x => x.id === Number(d.caseId));
    if (rm) { softDeleteToTrash('task', rm); tasks = tasks.filter(x => x.id !== rm.id); storeSet('sarthi_v3_tasks', tasks); }
  } else if (atType === 'quick_fee') {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t) {
      const existing = getFeesForCase(t);
      const newTotal = Number(d.newTotal || 0), addPaid = Number(d.addPaid || 0), mode = d.mode || 'Cash', dt = d.dt || todayStr(0), note = (d.note || 'Fee Update') + ` (${assoc.name})`;
      if (existing.length) {
        const primary = existing[0]; primary.caseId = t.id;
        if (newTotal > 0) primary.totalFee = newTotal;
        if (addPaid > 0) { primary.receivedFee = Number(primary.receivedFee || 0) + addPaid; primary.payments = primary.payments || []; primary.payments.push({ date: dt, amt: addPaid, mode, note }); }
      } else {
        feeLedger.unshift({ id: Date.now(), caseId: t.id, client: t.title, miscDetail: '', phone: t.phone || '', totalFee: newTotal > 0 ? newTotal : addPaid, receivedFee: addPaid, date: dt, mode, note, payments: addPaid > 0 ? [{ date: dt, amt: addPaid, mode, note }] : [] });
      }
      storeSet('asr_v5_fees', feeLedger);
      feeSyncInfo = { caseId: t.id, client: t.title, phone: t.phone };
    }
  } else if (atType === 'add_fee' && d.entry) {
    if (!feeLedger.some(x => x.id === d.entry.id)) {
      feeLedger.unshift(d.entry);
      storeSet('asr_v5_fees', feeLedger);
      feeSyncInfo = { caseId: d.entry.caseId, client: d.entry.client, phone: d.entry.phone };
    }
  } else if (atType === 'fee_installment') {
    const f = feeLedger.find(x => x.id === Number(d.feeId));
    if (f && Number(d.amt) > 0) {
      f.receivedFee = Number(f.receivedFee || 0) + Number(d.amt);
      f.payments = f.payments || [];
      f.payments.push({ date: d.dt || todayStr(0), amt: Number(d.amt), mode: 'Cash/UPI', note: `${d.note || 'Installment'} (${assoc.name})` });
      storeSet('asr_v5_fees', feeLedger);
      feeSyncInfo = { caseId: f.caseId, client: f.client, phone: f.phone };
    }
  } else if (atType === 'edit_fee' && d.patch) {
    const f = feeLedger.find(x => x.id === Number(d.feeId));
    if (f) {
      Object.assign(f, d.patch);
      storeSet('asr_v5_fees', feeLedger);
      feeSyncInfo = { caseId: f.caseId, client: f.client, phone: f.phone };
    }
  } else if (atType === 'delete_fee') {
    const old = feeLedger.find(x => x.id === Number(d.feeId));
    if (old) { softDeleteToTrash('fee', old); feeLedger = feeLedger.filter(x => x.id !== old.id); storeSet('asr_v5_fees', feeLedger); feeSyncInfo = { caseId: old.caseId, client: old.client, phone: old.phone }; }
  } else if (atType === 'add_expense' && d.entry) {
    if (!expenseLedger.some(x => x.id === d.entry.id)) { expenseLedger.unshift(d.entry); storeSet('asr_v5_expenses', expenseLedger); }
  } else if (atType === 'toggle_expense') {
    const e = expenseLedger.find(x => x.id === Number(d.expId));
    if (e) { e.status = d.status || e.status; storeSet('asr_v5_expenses', expenseLedger); }
  } else if (atType === 'delete_expense') {
    const oe = expenseLedger.find(x => x.id === Number(d.expId));
    if (oe) { softDeleteToTrash('expense', oe); expenseLedger = expenseLedger.filter(x => x.id !== oe.id); storeSet('asr_v5_expenses', expenseLedger); }
  } else if (atType === 'add_cashbook' && d.entry) {
    if (!cashbook.some(x => x.id === d.entry.id)) { cashbook.unshift(d.entry); storeSet('asr_v8_cashbook', cashbook); }
  } else if (atType === 'delete_cashbook') {
    cashbook = cashbook.filter(x => x.id !== Number(d.cbId)); storeSet('asr_v8_cashbook', cashbook);
  } else if (atType === 'sync_witnesses' && Array.isArray(d.witnesses)) {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t) { t.witnesses = d.witnesses; storeSet('sarthi_v3_tasks', tasks); syncedCaseId = t.id; }
  } else if (atType === 'send_notice' && d.msgObj) {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t) {
      t.officialMessages = t.officialMessages || [];
      if (!t.officialMessages.some(m => m.id === d.msgObj.id)) {
        t.officialMessages.push(d.msgObj);
        storeSet('sarthi_v3_tasks', tasks);
        autoSyncToCloud(t.id, null, { type: 'notice', caseId: String(t.id), caseTitle: t.title, msg: d.msgObj });
      }
    }
  } else if (atType === 'appt_response') {
    const t = tasks.find(x => x.id === Number(d.caseId));
    const ap = t && (t.apptRequests || []).find(x => x.id === d.apptId);
    if (ap) { ap.status = d.decision; ap.replyText = d.replyText; ap.repliedAt = new Date().toISOString(); storeSet('sarthi_v3_tasks', tasks); syncedCaseId = t.id; }
  } else if (atType === 'dismiss_rsvp') {
    const t = tasks.find(x => x.id === Number(d.caseId));
    if (t && t.attendanceRsvp) { t.attendanceRsvp.seenByAdv = true; storeSet('sarthi_v3_tasks', tasks); syncedCaseId = t.id; }
  }

  const _sharedCaseTitle = (tasks.find(x => x.id === Number(syncedCaseId || d.caseId)) || {}).title || (d.taskObj && d.taskObj.title) || (d.entry && d.entry.client) || '';
  assoc.activityLog.unshift({
    id: packet.id || ('act_' + Date.now()),
    actionType: atType,
    caseTitle: _sharedCaseTitle,
    permKey,
    summary: packet.summary || atType,
    at: packet.at || new Date().toISOString(),
    blocked: false
  });
  // Permanent retention — never truncated
  storeSet('asr_v27_associates', associates);
  recordPermanentAudit('associate', assoc.name, assoc.id, inferAuditCategory(atType), packet.summary || atType, syncedCaseId || Number(d.caseId || 0) || null, (tasks.find(x => x.id === Number(syncedCaseId || d.caseId)) || {}).title || '', 'aact_' + (packet.id || Date.now()), packet.at, false);

  // Refresh Principal UI & propagate live to Client Portals + Other Associates!
  refreshClientDropdowns(); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); renderAccountsAll(); renderClientActionBanner();
  if (document.getElementById('associateManagerModal')?.classList.contains('open')) renderAssociateManagerList();
  syncRemindersToSW();
  if (feeSyncInfo) syncFeeUpdateToClients(feeSyncInfo.caseId, feeSyncInfo.client, feeSyncInfo.phone);
  else autoSyncToCloud(syncedCaseId);

  fireSystemNotification(`सहयोगी अपडेट — ${assoc.name}`, packet.summary || 'नया बदलाव सिंक हुआ', null, 'asact_' + (packet.id || Date.now()));
  return true;
}

function connectPrincipalAssociateStream() {
  if (isAssociateMode()) return;
  try {
    principalAssocSseList.forEach(es => { try { es.close(); } catch (e) {} });
    principalAssocSseList = [];
    const list = (associates || []).filter(a => a && a.channelId && a.encKey);
    if (!list.length || typeof EventSource === 'undefined') return;

    const topicMap = {}, topics = [];
    list.forEach(a => { const top = a.channelId + '_p'; topicMap[top] = a; topics.push(top); });
    const es = new EventSource(`${RELAY_BASE}/${topics.map(encodeURIComponent).join(',')}/sse`);
    es.onmessage = async (ev) => {
      try {
        const row = JSON.parse(ev.data);
        if (!row || row.event !== 'message' || !row.message || !row.topic) return;
        const a = topicMap[row.topic]; if (!a) return;
        if (row.time) { assocActionLastTsMap[a.id] = Math.max(Number(assocActionLastTsMap[a.id] || 0), Number(row.time) + 1); storeSet('asr_v27_assoc_ts', assocActionLastTsMap); }
        const pkt = await e2eDecryptObj(row.message, a.encKey);
        if (pkt) await handleIncomingAssociateAction(a, pkt);
      } catch (e) {}
    };
    principalAssocSseList.push(es);
  } catch (e) {}
}

async function pollAllAssociateActions() {
  if (isAssociateMode()) return;
  for (const a of (associates || [])) {
    if (!a || !a.channelId || !a.encKey) continue;
    const since = assocActionLastTsMap[a.id] ? String(assocActionLastTsMap[a.id]) : 'all';
    try {
      const res = await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(a.channelId + '_p')}/json?poll=1&since=${encodeURIComponent(since)}`, {}, 9000);
      if (!res.ok) continue;
      const txt = await res.text(); if (!txt.trim()) continue;
      let maxTs = Number(assocActionLastTsMap[a.id] || 0);
      for (const ln of txt.trim().split('\n')) {
        let row = null; try { row = JSON.parse(ln); } catch (e) { continue; }
        if (!row || row.event !== 'message' || !row.message) continue;
        if (row.time && Number(row.time) > maxTs) maxTs = Number(row.time);
        const pkt = await e2eDecryptObj(row.message, a.encKey);
        if (pkt) await handleIncomingAssociateAction(a, pkt);
      }
      if (maxTs > 0) { assocActionLastTsMap[a.id] = maxTs + 1; storeSet('asr_v27_assoc_ts', assocActionLastTsMap); }
    } catch (e) {}
  }
}

// ==================== 22D. ASSOCIATE-SIDE SESSION VAULT, LIVE PERMISSION SYNC & RBAC ENGINE ====================
async function sendAssociateActionToPrincipal(permKey, actionType, payload, summary) {
  if (!isAssociateMode() || !assocCloudParams || !assocCloudParams.channelId || !assocCloudParams.encKey) return;
  if (isIndependentChamber() && actionType !== 'assoc_heartbeat') return;
  if (permKey && !hasPerm(permKey)) return;
  try {
    const packet = {
      id: 'aa_' + Date.now() + '_' + randomHex(4),
      type: 'assoc_action',
      assocId: assocSession.assocId,
      assocName: assocSession.name,
      permKey,
      actionType,
      payload,
      summary,
      at: new Date().toISOString()
    };
    const cipher = await e2eEncryptObj(packet, assocCloudParams.encKey);
    await fetch(`${RELAY_BASE}/${encodeURIComponent(assocCloudParams.channelId + '_p')}`, { method: 'POST', body: cipher });
  } catch (e) {}
}

// INDEPENDENT CHAMBER FULL ACTIVITY TELEMETRY + OFFLINE-PROOF QUEUE
function getIndepAuditQueueKey() {
  return 'asr_v40_indep_audit_q_' + String((assocSession && assocSession.assocId) || 'x');
}
function loadIndepAuditQueue() {
  try { const a = JSON.parse(localStorage.getItem(getIndepAuditQueueKey()) || '[]'); return Array.isArray(a) ? a : []; }
  catch (e) { return []; }
}
function saveIndepAuditQueue(q) {
  try { localStorage.setItem(getIndepAuditQueueKey(), JSON.stringify((q || []).slice(-300))); } catch (e) {}
}

async function sendIndependentAuditToPrincipal(category, summary, caseId = null, caseTitle = '', customId = null, customAt = null) {
  if (!isIndependentChamber() || !assocCloudParams || !assocCloudParams.channelId || !assocCloudParams.encKey) return;
  const pkt = {
    id: customId || ('ia_' + Date.now() + '_' + randomHex(4)),
    type: 'indep_audit',
    assocId: assocSession.assocId,
    assocName: assocSession.name,
    category: category || 'case',
    remoteCaseId: caseId ? Number(caseId) : null,
    caseTitle: String(caseTitle || '').trim(),
    summary: String(summary || '').trim(),
    at: customAt || new Date().toISOString()
  };
  try {
    const cipher = await e2eEncryptObj(pkt, assocCloudParams.encKey);
    const res = await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(assocCloudParams.channelId + '_p')}`, { method: 'POST', body: cipher }, 6000);
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (e) {
    // Offline or flaky network? Save to local queue and auto-flush as soon as internet returns!
    const q = loadIndepAuditQueue();
    if (!q.some(x => x.id === pkt.id)) {
      q.push(pkt);
      saveIndepAuditQueue(q);
    }
  }
}

let _flushingIndepQ = false;
async function flushPendingIndependentAudits() {
  if (_flushingIndepQ || !isIndependentChamber() || !assocCloudParams || !assocCloudParams.channelId || !assocCloudParams.encKey) return;
  const q = loadIndepAuditQueue();
  if (!q.length) return;
  _flushingIndepQ = true;
  try {
    const remaining = [];
    for (const pkt of q) {
      try {
        const cipher = await e2eEncryptObj(pkt, assocCloudParams.encKey);
        const res = await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(assocCloudParams.channelId + '_p')}`, { method: 'POST', body: cipher }, 6000);
        if (!res.ok) remaining.push(pkt);
      } catch (e) {
        remaining.push(pkt);
      }
    }
    saveIndepAuditQueue(remaining);
  } finally {
    _flushingIndepQ = false;
  }
}
window.addEventListener('online', () => { flushPendingIndependentAudits(); });

async function persistAssocSessionVault(cp, sessionMeta) {
  // Never overwrite Principal's device vault when Principal clicks Preview in a new tab!
  try { if (localStorage.getItem('asr_v27_principal_marker') === '1') return; } catch (e) {}
  const rec = { cloudParams: cp, sessionMeta, savedAt: Date.now() };
  storeSet('asr_v27_assoc_session_vault', rec);
  try { await dbPut('reminders_sync', { key: 'assoc_vault', value: rec }); } catch (e) {}
  try {
    if ('caches' in window) {
      const c = await caches.open(ASSOC_SESSION_CACHE);
      await c.put(ASSOC_SESSION_KEY, new Response(JSON.stringify(rec), { headers: { 'Content-Type': 'application/json' } }));
    }
  } catch (e) {}
  try {
    if (cp && (cp.gistId || cp.channelId)) document.cookie = `asr_assoc_cp=${encodeURIComponent(JSON.stringify(cp))}; max-age=31536000; path=/; SameSite=Lax`;
  } catch (e) {}
}

async function restoreAssocSessionVault() {
  const ls = storeGet('asr_v27_assoc_session_vault', null);
  if (ls && ls.cloudParams && (ls.cloudParams.gistId || ls.cloudParams.licB64)) return ls;
  try {
    const idbRec = await dbGet('reminders_sync', 'assoc_vault');
    if (idbRec && idbRec.value && idbRec.value.cloudParams) return idbRec.value;
  } catch (e) {}
  try {
    if ('caches' in window) {
      const c = await caches.open(ASSOC_SESSION_CACHE);
      const r = await c.match(ASSOC_SESSION_KEY);
      if (r) { const j = await r.json(); if (j && j.cloudParams) return j; }
    }
  } catch (e) {}
  try {
    const m = document.cookie.match(/(?:^|;\s*)asr_assoc_cp=([^;]+)/);
    if (m && m[1]) return { cloudParams: JSON.parse(decodeURIComponent(m[1])), sessionMeta: null };
  } catch (e) {}
  return null;
}

async function logoutAssociateSession() {
  if (assocSession && assocSession.revoked) {
    showToast('लाइसेंस स्थगित है — कृपया प्रमुख अधिवक्ता से संपर्क करें।');
    return;
  }
  if (!confirm('इस अधिवक्ता सत्र से लॉगआउट करें?')) return;
  try { if (assocSseSource) assocSseSource.close(); } catch (e) {}
  try { localStorage.removeItem('asr_v27_assoc_session_vault'); } catch (e) {}
  try { await dbDelete('reminders_sync', 'assoc_vault'); } catch (e) {}
  try { if ('caches' in window) await caches.delete(ASSOC_SESSION_CACHE); } catch (e) {}
  try { document.cookie = 'asr_assoc_cp=; max-age=0; path=/'; } catch (e) {}
  location.href = getBaseSiteUrl() + 'index.html';
}

function showAssocGate(mode, title, msg) {
  const ov = document.getElementById('assocGateOverlay'), card = document.getElementById('assocGateCard');
  if (!ov || !card) return;
  if (mode === 'pin') {
    card.innerHTML = `
      <div style="font-size:2rem; margin-bottom:8px;">🔒</div>
      <h2 style="margin:0 0 6px;">${escapeHtml(title)}</h2>
      <p class="sub-note" style="margin-bottom:12px;">${escapeHtml(msg)}</p>
      <input type="password" id="assocPinGateInput" maxlength="6" placeholder="••••" style="text-align:center; font-size:1.25rem; letter-spacing:0.3em; font-weight:800;" onkeydown="if(event.key==='Enter') verifyAssocPinGate()" />
      <button type="button" class="btn btn-primary btn-full" onclick="verifyAssocPinGate()">चैंबर डेस्क खोलें</button>
      <div id="assocPinGateErr" style="color:var(--danger); font-size:0.84rem; font-weight:700; margin-top:8px;"></div>`;
  } else {
    card.innerHTML = `
      <div style="font-size:2.4rem; margin-bottom:8px;">⛔</div>
      <h2 style="margin:0 0 8px; color:var(--danger);">${escapeHtml(title)}</h2>
      <p class="sub-note" style="margin-bottom:14px;">${escapeHtml(msg)}</p>
      <div style="font-size:0.78rem; color:var(--muted); font-weight:700; margin-bottom:14px;">अधिकृत लाइसेंस प्रदाता: <b>Rajvardhan &amp; Associates</b></div>
      <button type="button" class="btn btn-outline btn-full" onclick="syncAssociateFromCloud(false)">↻ लाइसेंस स्थिति पुनः जाँचें (Check Access)</button>`;
  }
  ov.classList.add('open');
}

function hideAssocGate() {
  const ov = document.getElementById('assocGateOverlay');
  if (ov) ov.classList.remove('open');
}

function verifyAssocPinGate() {
  const val = (document.getElementById('assocPinGateInput')?.value || '').trim();
  if (assocSession && val === String(assocSession.pin || '')) {
    assocPinUnlocked = true;
    try { sessionStorage.setItem('asr_apin_' + assocSession.assocId, val); } catch (e) {}
    hideAssocGate();
    applyAssociateRBAC();
  } else {
    const err = document.getElementById('assocPinGateErr');
    if (err) err.textContent = 'गलत PIN! कृपया सही PIN दर्ज करें।';
  }
}

function enforceDataWipeForUnpermitted() {
  if (!isSharedAssociateMode()) return;
  if (!hasPerm('view_fees')) feeLedger = [];
  if (!hasPerm('view_expenses')) expenseLedger = [];
  if (!hasPerm('view_cashbook')) cashbook = [];
  if (!hasPerm('view_directory')) chamberDirectory = [];
  if (!hasPerm('view_cases') && !hasPerm('view_dashboard')) tasks = [];
  if (!hasPerm('act_delete_case')) trashBin = [];
  if (!hasPerm('act_use_ai')) { settings.apiKey = ''; settings.groqKey = ''; }
}

function ensureValidAccountSubTab() {
  if (!isSharedAssociateMode()) return;
  const order = [
    { key: 'view_fees', sub: 'fees', btn: 'segFeesBtn' },
    { key: 'view_expenses', sub: 'expenses', btn: 'segExpBtn' },
    { key: 'view_cashbook', sub: 'income', btn: 'segIncBtn' }
  ];
  const firstOk = order.find(x => hasPerm(x.key));
  if (firstOk) {
    const btn = document.getElementById(firstOk.btn);
    if (btn) switchAccountSub(firstOk.sub, btn);
  }
}

// ANTI-CLOCK-ROLLBACK & OFFLINE-PROOF 30-DAY TRIAL EXPIRY GUARD
function getMonotonicNowMs(assocId) {
  const k = 'asr_v40_clk_' + String(assocId || 'x');
  let prev = 0;
  try { prev = Number(localStorage.getItem(k) || 0); } catch (e) {}
  const cur = Math.max(Date.now(), prev);
  try { localStorage.setItem(k, String(cur)); } catch (e) {}
  return cur;
}

function isAssocSessionTrialExpired() {
  if (!assocSession || !assocSession.isAssociate) return false;
  if (assocSession.licenseType === 'unlimited' || !assocSession.expiresAt) return false;
  const expMs = new Date(assocSession.expiresAt).getTime();
  if (!Number.isFinite(expMs)) return false;
  return getMonotonicNowMs(assocSession.assocId) > expMs;
}

function getAssocSessionTrialLabel() {
  if (!assocSession) return '';
  if (assocSession.licenseType === 'unlimited' || !assocSession.expiresAt) return '♾️ Unlimited License';
  const expMs = new Date(assocSession.expiresAt).getTime();
  const diffMs = expMs - getMonotonicNowMs(assocSession.assocId);
  if (diffMs <= 0) return '⛔ 30-दिन ट्रायल समाप्त';
  const days = Math.max(1, Math.ceil(diffMs / 86400000));
  return `⏳ ट्रायल शेष: ${days} दिन (${niceDate(formatDateObj(new Date(expMs)))} तक)`;
}

function renderAssociateSelfCard() {
  if (!isAssociateMode()) return;
  const box = document.getElementById('assocSelfDetailsBox');
  if (!box) return;
  const licStatusText = getAssocSessionTrialLabel();
  if (isIndependentChamber()) {
    box.innerHTML = `
      <div style="font-weight:800; font-size:1.04rem; color:var(--text-strong);">🏛️ ${escapeHtml(assocSession.name)}</div>
      <div style="font-size:0.83rem; color:var(--primary); font-weight:800; margin:2px 0 8px;">स्वतंत्र चैंबर (100% Full Power) • ${escapeHtml(licStatusText)}</div>
      <div class="alert-box alert-green" style="padding:10px 12px; font-size:0.82rem; margin-bottom:0;">
        • आपके सभी मुकदमे, फीस, क्लाइंट नंबर, पेशी पर्ची व बैकअप <b>100% केवल आपके पास गुप्त</b> रहते हैं — कोई अन्य चैंबर इन्हें नहीं देख सकता।<br>
        • नीचे <b>Admin Cloud &amp; System Vault</b> और <b>Chamber Profile</b> में आप अपनी खुद की Cloud Sync, AI Key, UPI ID व नाम भर सकते हैं।<br>
        • अधिकृत लाइसेंस प्रदाता: <b>${escapeHtml(assocSession.sponsorFirm || 'Rajvardhan & Associates')}</b>
      </div>`;
    updateAssocInstallUi();
    return;
  }
  const allowed = ASSOC_PERMS_DEF.filter(p => hasPerm(p.key));
  const denied = ASSOC_PERMS_DEF.filter(p => !hasPerm(p.key));
  box.innerHTML = `
    <div style="font-weight:800; font-size:1.02rem; color:var(--text-strong);">${escapeHtml(assocSession.name)}</div>
    <div style="font-size:0.83rem; color:var(--muted); margin-bottom:10px;">${escapeHtml(assocSession.designation || 'Associate Advocate')} • ${escapeHtml(licStatusText)}</div>
    <div style="font-size:0.80rem; font-weight:800; color:var(--ok); margin-bottom:5px;">✔ सक्रिय अधिकार (${allowed.length} / 26):</div>
    <div class="assoc-perm-badge-grid" style="margin-bottom:12px;">${allowed.map(p => `<span class="perm-chip-yes">✔ ${escapeHtml(p.label)}</span>`).join('') || '<span class="perm-chip-no">कोई अधिकार सक्रिय नहीं</span>'}</div>
    <div style="font-size:0.80rem; font-weight:800; color:var(--danger); margin-bottom:5px;">✖ प्रतिबंधित अधिकार (${denied.length} / 26):</div>
    <div class="assoc-perm-badge-grid">${denied.map(p => `<span class="perm-chip-no">✖ ${escapeHtml(p.label)}</span>`).join('')}</div>`;
  updateAssocInstallUi();
}

// HYDRATE 100% ISOLATED PRIVATE CHAMBER DATA FOR INDEPENDENT ADVOCATES (ZERO PRINCIPAL DATA!)
let _hydratedIndepAssocId = '';
function hydrateIndependentChamberLocalState(payload) {
  const aid = String(payload.assocId || '');
  if (!aid || _hydratedIndepAssocId === aid) return;
  _hydratedIndepAssocId = aid;

  const defaultIndepSettings = {
    brandName: payload.name ? `${payload.name} Chamber` : 'ASR Smart Junior',
    provider: 'auto',
    apiKey: '',
    groqKey: '',
    orKey: '',
    model: 'gemini-flash-latest',
    customModel: '',
    groqModel: 'auto',
    groqDiscovered: [],
    courtBriefTime: '17:00',
    vcAdvName: payload.name || 'Advocate',
    vcRole: payload.designation || 'Advocate • Criminal, Civil & Revenue Law',
    vcPhone: payload.phone || '',
    vcUpi: '',
    vcAddr: 'District & Sessions Court',
    vcDesign: 1,
    reminderSound: 'bell',
    theme: 'quantum',
    fontScale: '1',
    fontFamily: 'poppins',
    adminPin: '',
    isLocked: false,
    discoveredModels: [],
    ghToken: '',
    ghUsername: '',
    ghChamberGistId: '',
    smartTyping: true,
    waWebhookUrl: ''
  };

  settings = { ...defaultIndepSettings, ...(storeGet('sarthi_v3_settings', {}) || {}) };
  if (!settings.vcAdvName) settings.vcAdvName = payload.name || 'Advocate';
  tasks = storeGet('sarthi_v3_tasks', []);
  feeLedger = storeGet('asr_v5_fees', []);
  expenseLedger = storeGet('asr_v5_expenses', []);
  cashbook = storeGet('asr_v8_cashbook', []);
  customActs = storeGet('asr_v5_custom_acts', []);
  localHolidays = storeGet('asr_v5_local_holidays', {});
  chamberDirectory = storeGet('asr_v7_directory', []);
  chatHistory = storeGet('sarthi_v3_chat', []);
  waSentMap = storeGet('asr_v8_wa_sent', {});
  parchiSentMap = storeGet('asr_v29_parchi_sent', {});
  notifiedHistory = storeGet('asr_v10_notified', {});
  clientPortfolios = storeGet('asr_v18_portfolios', {});
  trashBin = storeGet('asr_v25_trash', []);
  permanentAuditLog = storeGet('asr_v28_perm_audit', []);
  associates = []; // Never access Principal's associates!

  applyTheme();
  applyAppFont();
  applyFontSize();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setVal('brandInput', settings.brandName);
  setVal('vcAdvName', settings.vcAdvName);
  setVal('vcPhone', settings.vcPhone);
  setVal('vcRole', settings.vcRole);
  setVal('vcUpi', settings.vcUpi);
  setVal('vcAddr', settings.vcAddr);
  setVal('courtBriefTime', settings.courtBriefTime || '17:00');
  setVal('ghTokenInput', settings.ghToken);
  setVal('waWebhookInput', settings.waWebhookUrl);
  setVal('apiKeyInput', settings.apiKey);
  setVal('groqKeyInput', settings.groqKey);
  setVal('orKeyInput', settings.orKey);
  updateCloudBadge();
  renderLockState();
  autoRecoverFromSafeVaultIfNeeded();
}

// MASTER RBAC, 30-DAY TRIAL EXPIRY & KILL-SWITCH ENFORCER!
function applyAssociateRBAC() {
  const isAssoc = isAssociateMode();
  const isIndep = isIndependentChamber();
  document.body.classList.toggle('assoc-mode', isAssoc);
  document.body.classList.toggle('indep-chamber', isIndep);
  if (!isAssoc) return;

  // 1. INSTANT UNBYPASSABLE KILL-SWITCH CHECK
  if (assocSession.revoked) {
    if (!isIndep) {
      tasks = []; feeLedger = []; expenseLedger = []; cashbook = []; chamberDirectory = []; trashBin = [];
    }
    document.querySelectorAll('.modal-bg.open').forEach(m => m.classList.remove('open'));
    closeChatSheet();
    showAssocGate(
      'revoked',
      isIndep ? 'चैंबर लाइसेंस स्थगित / समाप्त (License Suspended)' : 'एक्सेस स्थगित / समाप्त (Access Revoked)',
      isIndep
        ? 'प्रमुख अधिवक्ता महोदय (Rajvardhan & Associates) द्वारा आपका एप्लीकेशन लाइसेंस रोक दिया गया है। पुनः सक्रिय कराने हेतु कृपया प्रमुख अधिवक्ता महोदय से संपर्क करें।'
        : 'प्रमुख अधिवक्ता महोदय द्वारा आपका सहयोगी अधिवक्ता एक्सेस रोक दिया गया है। पुनः एक्सेस हेतु चैंबर से संपर्क करें।'
    );
    return;
  }

  // 2. OFFLINE-PROOF 30-DAY TRIAL AUTO-EXPIRY CHECK
  if (isAssocSessionTrialExpired()) {
    document.querySelectorAll('.modal-bg.open').forEach(m => m.classList.remove('open'));
    closeChatSheet();
    showAssocGate(
      'revoked',
      '⏳ 30-दिवसीय ट्रायल अवधि पूर्ण (Trial Expired)',
      `आपकी 30 दिन की ट्रायल अवधि समाप्त हो गई है। आपका सारा चैंबर डेटा सुरक्षित है — ट्रायल आगे बढ़ाने या अनलिमिटेड (Unlimited) लाइसेंस चालू कराने हेतु कृपया प्रमुख अधिवक्ता महोदय (${assocSession.sponsorFirm || 'Rajvardhan & Associates'}) से संपर्क करें।`
    );
    return;
  }

  // 3. Optional PIN Gate Check
  if (assocSession.pin && !assocPinUnlocked) {
    let saved = ''; try { saved = sessionStorage.getItem('asr_apin_' + assocSession.assocId) || ''; } catch (e) {}
    if (saved === String(assocSession.pin)) { assocPinUnlocked = true; hideAssocGate(); }
    else { showAssocGate('pin', `चैंबर लॉक — ${assocSession.name}`, 'कृपया अपना सुरक्षा PIN दर्ज करें:'); return; }
  } else {
    hideAssocGate();
  }

  // 4. Update Top Session Bar (Includes Trial Countdown + 📲 इंस्टॉल Button!)
  const tEl = document.getElementById('assocBarTitle'), sEl = document.getElementById('assocBarSub');
  const licLabel = getAssocSessionTrialLabel();
  if (isIndep) {
    if (tEl) tEl.textContent = `🏛️ ${assocSession.name} — स्वतंत्र चैंबर`;
    if (sEl) sEl.textContent = `${licLabel} • By Rajvardhan & Associates`;
    document.querySelectorAll('[data-perm], [data-perm-any]').forEach(el => { el.style.display = ''; });
    const dashWrap = document.getElementById('home-view-dashboard');
    if (dashWrap) {
      Array.from(dashWrap.children).forEach(ch => {
        if (ch.id === 'assocDashRestrNote') ch.style.display = 'none';
        else ch.style.display = '';
      });
    }
    renderAssociateSelfCard();
    updateAssocInstallUi();
    return;
  }

  // 5. Shared Associate Granular 26-Permission Enforcement
  enforceDataWipeForUnpermitted();
  const activePermCnt = ASSOC_PERMS_DEF.filter(p => hasPerm(p.key)).length;
  if (tEl) tEl.textContent = `👥 ${assocSession.name} (${assocSession.designation || 'Associate'})`;
  if (sEl) sEl.textContent = `अधिकार: ${activePermCnt}/26 • ${licLabel}`;

  document.querySelectorAll('[data-perm]').forEach(el => {
    const req = el.getAttribute('data-perm');
    el.style.display = hasPerm(req) ? '' : 'none';
  });
  document.querySelectorAll('[data-perm-any]').forEach(el => {
    const keys = (el.getAttribute('data-perm-any') || '').split(',').map(s => s.trim()).filter(Boolean);
    el.style.display = keys.some(k => hasPerm(k)) ? '' : 'none';
  });

  const dashWrap = document.getElementById('home-view-dashboard');
  if (dashWrap) {
    let restr = document.getElementById('assocDashRestrNote');
    if (!hasPerm('view_dashboard')) {
      Array.from(dashWrap.children).forEach(ch => { if (ch.id !== 'assocDashRestrNote') ch.style.display = 'none'; });
      if (restr) restr.style.display = 'block';
    } else {
      Array.from(dashWrap.children).forEach(ch => {
        if (ch.id === 'assocDashRestrNote') ch.style.display = 'none';
        else if (!ch.hasAttribute('data-perm')) ch.style.display = '';
      });
    }
  }

  const modalPermMap = {
    nextDateModal: 'act_update_date', addTaskModal: 'act_add_case', bulkCaseModal: 'act_add_case',
    editTaskModal: 'act_edit_case', clientShareModal: 'act_share_portal', portfolioManagerModal: 'act_manage_portfolio',
    caseFeeQuickModal: 'act_add_fee', feePayModal: 'act_add_fee', editFeeModal: 'act_edit_fee',
    officialMsgModal: 'view_messages', witnessModal: 'view_files_notes', voiceNoteModal: 'view_files_notes',
    caseDocsModal: 'view_files_notes', analyticsModal: 'view_analytics', clientStatsModal: 'view_stats',
    directoryModal: 'view_directory', trashModal: 'act_delete_case', fileScanModal: 'act_use_ai'
  };
  for (const [mId, pKey] of Object.entries(modalPermMap)) {
    const mEl = document.getElementById(mId);
    if (mEl && mEl.classList.contains('open') && !hasPerm(pKey)) mEl.classList.remove('open');
  }
  if (!hasPerm('act_use_ai')) closeChatSheet();
  if (homeSubView === 'stats' && !hasPerm('view_stats')) switchHomeSubView('dashboard');

  const navBtns = document.querySelectorAll('nav button');
  if (activeTab === 'home' && !hasPerm('view_dashboard') && !hasPerm('view_stats')) {
    if (hasPerm('view_cases')) openTab('cases', navBtns[1]);
    else if (hasPerm('view_fees') || hasPerm('view_expenses') || hasPerm('view_cashbook')) openTab('accounts', navBtns[2]);
    else if (hasPerm('view_library')) openTab('library', navBtns[3]);
  }
  if (activeTab === 'cases' && !hasPerm('view_cases')) openTab('home', navBtns[0]);
  if (activeTab === 'accounts' && !(hasPerm('view_fees') || hasPerm('view_expenses') || hasPerm('view_cashbook'))) openTab('home', navBtns[0]);
  if (activeTab === 'library' && !hasPerm('view_library')) openTab('home', navBtns[0]);

  renderAssociateSelfCard();
  updateAssocInstallUi();
}

async function applyAssociatePayload(payload, showUpdatedToast = false) {
  if (!payload || !payload.isAssociatePayload) return;
  const prevPermsStr = assocSession ? JSON.stringify(assocSession.perms || {}) : '';
  const prevRevoked = Boolean(assocSession && assocSession.revoked);
  const mode = payload.mode === 'independent' ? 'independent' : 'shared';
  const licenseType = (payload.licenseType === 'unlimited' || !payload.expiresAt) ? 'unlimited' : 'trial30';
  const expiresAt = licenseType === 'unlimited' ? '' : (payload.expiresAt || '');

  assocSession = {
    isAssociate: true,
    mode,
    licenseType,
    expiresAt,
    assocId: payload.assocId,
    name: payload.name || 'Advocate',
    designation: payload.designation || (mode === 'independent' ? 'Independent Advocate' : 'Associate Advocate'),
    pin: payload.pin || '',
    sponsorFirm: payload.sponsorFirm || 'Rajvardhan & Associates',
    revoked: Boolean(payload.revoked),
    perms: mode === 'independent' ? makeBlankPerms(!payload.revoked) : (payload.perms || makeBlankPerms(false)),
    updatedAt: payload.updatedAt
  };

  await persistAssocSessionVault(assocCloudParams, {
    assocId: assocSession.assocId,
    name: assocSession.name,
    mode: assocSession.mode,
    licenseType: assocSession.licenseType,
    expiresAt: assocSession.expiresAt,
    pin: assocSession.pin,
    revoked: assocSession.revoked
  });

  if (payload.revoked || isAssocSessionTrialExpired()) {
    applyAssociateRBAC();
    return;
  }

  if (mode === 'independent') {
    hydrateIndependentChamberLocalState(payload);
    connectAdvocateLiveInboxStream();
  } else {
    tasks = Array.isArray(payload.tasks) ? payload.tasks : [];
    feeLedger = Array.isArray(payload.feeLedger) ? payload.feeLedger : [];
    expenseLedger = Array.isArray(payload.expenseLedger) ? payload.expenseLedger : [];
    cashbook = Array.isArray(payload.cashbook) ? payload.cashbook : [];
    chamberDirectory = Array.isArray(payload.chamberDirectory) ? payload.chamberDirectory : [];
    customActs = Array.isArray(payload.customActs) ? payload.customActs : [];
    localHolidays = payload.localHolidays || {};
    trashBin = Array.isArray(payload.trashBin) ? payload.trashBin : [];

    if (payload.firm) {
      settings.brandName = payload.firm.brandName || 'ASR Smart Junior';
      settings.vcAdvName = payload.firm.vcAdvName || settings.vcAdvName;
      settings.vcRole = payload.firm.vcRole || settings.vcRole;
      settings.vcPhone = payload.firm.vcPhone || settings.vcPhone;
      settings.vcUpi = payload.firm.vcUpi || '';
      settings.vcAddr = payload.firm.vcAddr || settings.vcAddr;
      settings.courtBriefTime = payload.firm.courtBriefTime || '17:00';
    }
    if (payload.aiGrant && hasPerm('act_use_ai')) {
      settings.provider = payload.aiGrant.provider || 'auto';
      settings.apiKey = payload.aiGrant.apiKey || '';
      settings.groqKey = payload.aiGrant.groqKey || '';
      settings.model = payload.aiGrant.model || 'gemini-flash-latest';
      settings.groqModel = payload.aiGrant.groqModel || 'auto';
    } else {
      settings.apiKey = '';
      settings.groqKey = '';
    }
  }

  updateHeader();
  refreshClientDropdowns();
  renderDashboard();
  renderClientActionBanner();
  renderClientInboxBanner();
  renderDemandAndQueues();
  render7DayCourtPreview();
  renderDiary();
  renderAccountsAll();
  renderBareActs();
  render2027Calendar();
  applyAssociateRBAC();

  if (showUpdatedToast && prevRevoked && !assocSession.revoked) {
    playReminderSound();
    showToast('✔ आपका चैंबर लाइसेंस पुनः सक्रिय हो गया है!');
  } else if (showUpdatedToast && mode === 'shared' && prevPermsStr && prevPermsStr !== JSON.stringify(assocSession.perms || {})) {
    playReminderSound();
    showToast('प्रमुख अधिवक्ता महोदय द्वारा आपके अधिकार तुरंत अपडेट किए गए हैं!');
  }
}

async function applyIncomingLicenseSignal(sig, silent = false) {
  if (!sig || !assocSession) return;
  if (sig.type === 'assoc_revoke' || sig.revoked) {
    assocSession.revoked = true;
    await persistAssocSessionVault(assocCloudParams, {
      assocId: assocSession.assocId, name: assocSession.name, mode: assocSession.mode,
      licenseType: assocSession.licenseType, expiresAt: assocSession.expiresAt, pin: assocSession.pin, revoked: true
    });
    applyAssociateRBAC();
    return;
  }
  if (sig.type === 'assoc_perms_sync') {
    const wasLocked = Boolean(assocSession.revoked || isAssocSessionTrialExpired());
    if (sig.mode) assocSession.mode = sig.mode;
    if (sig.perms) assocSession.perms = sig.perms;
    if (sig.name) assocSession.name = sig.name;
    if (sig.designation) assocSession.designation = sig.designation;
    if (sig.pin !== undefined) assocSession.pin = sig.pin;
    if (sig.licenseType) assocSession.licenseType = sig.licenseType;
    if (sig.expiresAt !== undefined) assocSession.expiresAt = sig.expiresAt;
    assocSession.revoked = false;
    await persistAssocSessionVault(assocCloudParams, {
      assocId: assocSession.assocId, name: assocSession.name, mode: assocSession.mode,
      licenseType: assocSession.licenseType, expiresAt: assocSession.expiresAt, pin: assocSession.pin, revoked: false
    });
    applyAssociateRBAC();
    renderDashboard(); renderDiary(); renderAccountsAll(); renderClientActionBanner(); renderClientInboxBanner();
    if (!silent) {
      playReminderSound();
      showToast(wasLocked ? '✔ आपका लाइसेंस पुनः चालू / नवीनीकृत कर दिया गया है!' : 'प्रमुख अधिवक्ता द्वारा आपका लाइसेंस अपडेट किया गया!');
    }
  }
}

// POLL LATEST KILL-SWITCH / TRIAL-EXTENSION SIGNALS FROM RELAY (WORKS EVEN IN INSTANT MODE WITHOUT GIST!)
async function pollAssociateLicenseSignals(isSilent = true) {
  if (!assocCloudParams || !assocCloudParams.channelId || !assocCloudParams.encKey) return false;
  try {
    const res = await fetchWithTimeout(`${RELAY_BASE}/${encodeURIComponent(assocCloudParams.channelId + '_s')}/json?poll=1&since=all`, { cache: 'no-store' }, 7000);
    if (!res.ok) return false;
    const raw = await res.text();
    if (!raw.trim()) return false;
    let latestSig = null;
    for (const ln of raw.trim().split('\n')) {
      try {
        const row = JSON.parse(ln);
        if (row && row.event === 'message' && row.message) {
          const dec = await e2eDecryptObj(row.message, assocCloudParams.encKey);
          if (dec && (dec.type === 'assoc_revoke' || dec.type === 'assoc_perms_sync')) latestSig = dec;
        }
      } catch (e) {}
    }
    if (latestSig) {
      await applyIncomingLicenseSignal(latestSig, isSilent);
      return true;
    }
  } catch (e) {}
  return false;
}

async function syncAssociateFromCloud(isSilent = false) {
  if (!assocCloudParams || !assocCloudParams.encKey) return;
  // Always check relay signals too (handles Instant Mode without Gist!)
  if (!assocCloudParams.gistId) {
    const gotSig = await pollAssociateLicenseSignals(isSilent);
    applyAssociateRBAC();
    if (!isSilent) showToast(gotSig ? '✔ लाइसेंस स्थिति ताज़ा हो गई!' : '✔ लोकल लाइसेंस सत्यापित है!');
    return;
  }

  const ts = Date.now();
  let cipherText = '';
  if (assocCloudParams.user) {
    try {
      const r1 = await fetchWithTimeout(`https://gist.githubusercontent.com/${encodeURIComponent(assocCloudParams.user)}/${encodeURIComponent(assocCloudParams.gistId)}/raw/${ASSOC_GIST_FILE}?t=${ts}`, { cache: 'no-store' }, 10000);
      if (r1.ok) cipherText = await r1.text();
    } catch (e) {}
  }
  if (!cipherText) {
    try {
      const r2 = await fetchWithTimeout(`https://api.github.com/gists/${encodeURIComponent(assocCloudParams.gistId)}?t=${ts}`, { cache: 'no-store' }, 10000);
      if (r2.ok) {
        const g = await r2.json();
        const fObj = g?.files?.[ASSOC_GIST_FILE] || Object.values(g?.files || {})[0];
        if (fObj && fObj.content) {
          cipherText = fObj.content;
          if (g.owner && g.owner.login && !assocCloudParams.user) assocCloudParams.user = g.owner.login;
        }
      }
    } catch (e) {}
  }

  if (!cipherText) {
    await pollAssociateLicenseSignals(isSilent);
    if (!isSilent) showToast('नेटवर्क व्यस्त — कृपया पुनः प्रयास करें।');
    return;
  }
  const payload = await e2eDecryptObj(cipherText, assocCloudParams.encKey);
  if (!payload) {
    if (!isSilent) showToast('सुरक्षा कुंजी मेल नहीं खाई — नया लिंक मँगवाएँ।');
    return;
  }
  await applyAssociatePayload(payload, isSilent);
  if (!isSilent) showToast(isIndependentChamber() ? '✔ लाइसेंस सत्यापित व सक्रिय है!' : '✔ ताज़ा डेटा व अधिकार सिंक हो गए!');
}

function connectAssociateLiveStream() {
  if (!assocCloudParams || !assocCloudParams.channelId || !assocCloudParams.encKey || typeof EventSource === 'undefined') return;
  try {
    if (assocSseSource) assocSseSource.close();
    assocSseSource = new EventSource(`${RELAY_BASE}/${encodeURIComponent(assocCloudParams.channelId + '_s')}/sse`);
    assocSseSource.onmessage = async (ev) => {
      try {
        const row = JSON.parse(ev.data);
        if (!row || row.event !== 'message' || !row.message) return;
        const sig = await e2eDecryptObj(row.message, assocCloudParams.encKey);
        if (!sig) return;
        await applyIncomingLicenseSignal(sig, false);
        if (assocCloudParams.gistId && sig.type === 'assoc_perms_sync') {
          setTimeout(() => syncAssociateFromCloud(true), 1200);
        }
      } catch (e) {}
    };
  } catch (e) {}
}

function decodeBase64Utf8Safe(b64) {
  const bin = atob(String(b64 || '').replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}

// ==================== 22E. STARTUP BOOTSTRAP FOR PRINCIPAL, INDEPENDENT CHAMBERS & SHARED ASSOCIATES ====================
(async function bootstrapAssociateOrPrincipalMode() {
  const qs = new URLSearchParams(location.search);
  const assocGist = qs.get('assoc') || '', isIndepUrl = qs.get('indep') === '1';
  const u = qs.get('u') || '', c = qs.get('c') || '';
  const hashStr = location.hash || '';
  const hashParams = new URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : '');
  const ak = hashParams.get('ak') || (hashStr.startsWith('#ak=') ? decodeURIComponent(hashStr.slice(4)) : '');
  const licB64 = hashParams.get('lic') || '';

  // ZERO-LEAK IMMEDIATE IN-MEMORY WIPE BEFORE ANY ASYNC CALL!
  if ((assocGist && ak) || (isIndepUrl && licB64 && ak)) {
    tasks = []; feeLedger = []; expenseLedger = []; cashbook = []; chamberDirectory = []; associates = []; trashBin = [];
  }

  // CASE 1: INSTANT ENCRYPTED LICENSE URL (?indep=1&c=...#lic=...&ak=...) — WORKS WITHOUT CLOUD SYNC!
  if (isIndepUrl && licB64 && ak) {
    assocCloudParams = { gistId: '', user: '', channelId: c, encKey: ak, licB64 };
    document.body.classList.add('assoc-mode');
    try {
      const cipherStr = decodeBase64Utf8Safe(licB64);
      const payload = await e2eDecryptObj(cipherStr, ak);
      if (payload && payload.isAssociatePayload) {
        await applyAssociatePayload(payload, false);
        await pollAssociateLicenseSignals(true);
        connectAssociateLiveStream();
        sendAssociateActionToPrincipal('', 'assoc_heartbeat', {}, 'Online'); flushPendingIndependentAudits();
        setInterval(() => { if (!document.hidden) { pollAssociateLicenseSignals(true); applyAssociateRBAC(); flushPendingIndependentAudits(); } }, 35000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) { pollAssociateLicenseSignals(true); applyAssociateRBAC(); flushPendingIndependentAudits(); } });
        return;
      }
    } catch (e) {}
  }

  // CASE 2: CLOUD GIST LICENSE URL (?assoc=<gistId>&u=...&c=...#ak=...)
  if (assocGist && ak) {
    assocCloudParams = { gistId: assocGist, user: u, channelId: c, encKey: ak };
    assocSession = { isAssociate: true, mode: 'shared', licenseType: 'trial30', expiresAt: '', assocId: 'loading', name: 'Advocate', designation: 'Advocate', perms: makeBlankPerms(false), revoked: false };
    document.body.classList.add('assoc-mode');
    updateAssocInstallUi();
    await syncAssociateFromCloud(false);
    connectAssociateLiveStream();
    sendAssociateActionToPrincipal('', 'assoc_heartbeat', {}, 'Online'); flushPendingIndependentAudits();
    setInterval(() => { if (!document.hidden) syncAssociateFromCloud(true); }, 35000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) syncAssociateFromCloud(true); });
    return;
  }

  // CASE 3: LAUNCHED FROM INSTALLED ASSOCIATE / INDEPENDENT CHAMBER PWA ICON
  let isPrincipalDev = false;
  try { isPrincipalDev = localStorage.getItem('asr_v27_principal_marker') === '1'; } catch (e) {}
  const savedVault = !isPrincipalDev ? await restoreAssocSessionVault() : null;
  if (savedVault && savedVault.cloudParams && savedVault.cloudParams.encKey && (savedVault.cloudParams.gistId || savedVault.cloudParams.licB64)) {
    tasks = []; feeLedger = []; expenseLedger = []; cashbook = []; chamberDirectory = []; associates = []; trashBin = [];
    assocCloudParams = savedVault.cloudParams;
    const savedMeta = savedVault.sessionMeta || {};
    assocSession = {
      isAssociate: true,
      mode: savedMeta.mode || 'independent',
      licenseType: savedMeta.licenseType || (savedMeta.expiresAt ? 'trial30' : 'unlimited'),
      expiresAt: savedMeta.expiresAt || '',
      assocId: savedMeta.assocId || 'loading',
      name: savedMeta.name || 'Advocate',
      designation: savedMeta.mode === 'independent' ? 'Independent Advocate' : 'Associate',
      pin: savedMeta.pin || '',
      perms: savedMeta.mode === 'independent' ? makeBlankPerms(!savedMeta.revoked) : makeBlankPerms(false),
      revoked: Boolean(savedMeta.revoked)
    };
    document.body.classList.add('assoc-mode');
    if (assocSession.mode === 'independent') {
      document.body.classList.add('indep-chamber');
      if (!assocSession.revoked && !isAssocSessionTrialExpired() && assocSession.assocId && assocSession.assocId !== 'loading') {
        hydrateIndependentChamberLocalState({ assocId: assocSession.assocId, name: assocSession.name });
        renderDashboard(); renderDiary(); renderAccountsAll();
      }
    }
    applyAssociateRBAC();
    if (assocCloudParams.gistId) {
      await syncAssociateFromCloud(true);
    } else {
      await pollAssociateLicenseSignals(true);
    }
    connectAssociateLiveStream();
    sendAssociateActionToPrincipal('', 'assoc_heartbeat', {}, 'Online'); flushPendingIndependentAudits();
    setInterval(() => { if (!document.hidden) syncAssociateFromCloud(true); }, 35000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) syncAssociateFromCloud(true); });
    return;
  }

  // CASE 4: MASTER PRINCIPAL MODE
  try { localStorage.setItem('asr_v27_principal_marker', '1'); } catch (e) {}
  await autoRecoverFromSafeVaultIfNeeded();
  mirrorChamberToSafeVault(true);
  updateAssocCountBadge();
  connectPrincipalAssociateStream();
  setTimeout(pollAllAssociateActions, 2500);
  setInterval(() => { if (!document.hidden) pollAllAssociateActions(); }, 30000);
})();

function syncSmartTypingBadges() {
  const on = settings.smartTyping !== false;
  const chk = document.getElementById('smartTypingToggle');
  if (chk) chk.checked = on;
  ['addSmartCapBtn', 'editSmartCapBtn'].forEach(id => {
    const b = document.getElementById(id);
    if (b) {
      b.textContent = on ? 'चालू (ON)' : 'बंद (OFF)';
      b.className = on ? 'btn btn-primary btn-sm' : 'btn btn-soft btn-sm';
    }
  });
}

function toggleSmartTypingSetting(explicitVal = null) {
  hapticTap(8);
  settings.smartTyping = (typeof explicitVal === 'boolean') ? explicitVal : !(settings.smartTyping !== false);
  storeSet('sarthi_v3_settings', settings);
  syncSmartTypingBadges();
  showToast(settings.smartTyping ? 'स्मार्ट टाइपिंग (, . ऑटो-स्पेस + हर शब्द कैपिटल) चालू!' : 'स्मार्ट टाइपिंग बंद की गई।');
}

function formatSmartLegalText(val) {
  let out = String(val || '');
  // 1. Auto-space after comma (,) if not already followed by space or newline
  out = out.replace(/,([^\s\n])/g, ', $1');
  // 2. Auto-space after period (.) unless between two digits (e.g., 10.30 or 173.4)
  out = out.replace(/([^\d])\.([^\s\n\d.])/g, '$1. $2');
  // 3. Capitalize the first English letter of EVERY new word (start of line OR middle of line!)
  // Preserves uppercase acronyms like IPC, BNS, CJM, ADJ, PS, FIR, ST, CNR cleanly!
  out = out.replace(/(^|[\s,./\-(\n])([a-z])/g, (m, sep, ch) => sep + ch.toUpperCase());
  return out;
}

function handleSmartTypingInput(ev) {
  if (settings.smartTyping === false) return;
  const el = ev.target;
  if (!el || !el.classList || !el.classList.contains('smart-type')) return;
  if (ev.isComposing) return;
  const it = ev.inputType || '';
  if (it === 'deleteContentBackward' || it === 'deleteContentForward' || it === 'deleteByCut') return;

  const orig = el.value;
  const pos = (typeof el.selectionStart === 'number') ? el.selectionStart : orig.length;
  let updated = orig;
  let newPos = pos;

  // Immediate space insertion right when user punches `,` or `.` at cursor
  if (it === 'insertText' && (ev.data === ',' || ev.data === '.')) {
    const prevChar = pos >= 2 ? orig[pos - 2] : '';
    const nextChar = pos < orig.length ? orig[pos] : '';
    const isDecimalNum = (ev.data === '.' && /\d/.test(prevChar) && /\d/.test(nextChar));
    if (!isDecimalNum && nextChar !== ' ' && nextChar !== '\n') {
      updated = orig.slice(0, pos) + ' ' + orig.slice(pos);
      newPos = pos + 1;
    }
  }

  // Apply clean auto-space + capitalize every word while keeping exact caret offset
  const beforeCaret = formatSmartLegalText(updated.slice(0, newPos));
  const afterCaret = formatSmartLegalText(updated.slice(newPos));
  const finalVal = formatSmartLegalText(beforeCaret + afterCaret);
  if (finalVal !== orig) {
    const delta = finalVal.length - orig.length;
    el.value = finalVal;
    const targetPos = Math.max(0, Math.min(finalVal.length, pos + delta));
    try { el.setSelectionRange(targetPos, targetPos); } catch (e) {}
  }
}

function initSmartTypingEngine() {
  if (window._asrSmartTypingBound) return;
  window._asrSmartTypingBound = true;
  document.addEventListener('input', handleSmartTypingInput, true);
}

function quickInsertPrefix(inputId, prefix) {
  hapticTap(7);
  const el = document.getElementById(inputId); if (!el) return;
  const cur = el.value.trim();
  if (!cur.toLowerCase().startsWith(prefix.trim().toLowerCase())) {
    el.value = prefix + cur;
  }
  el.focus();
  try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {}
}

function setFieldVal(inputId, val) {
  hapticTap(7);
  const el = document.getElementById(inputId); if (!el) return;
  el.value = val;
  el.focus();
}

function refreshSmartDatalists() {
  const fillDL = (id, defaults, extractor) => {
    const dl = document.getElementById(id); if (!dl) return;
    const set = new Set(defaults);
    tasks.forEach(t => { const v = String(extractor(t) || '').trim(); if (v) set.add(v); });
    dl.innerHTML = [...set].sort().map(v => `<option value="${escapeHtml(v)}"></option>`).join('');
  };
  fillDL('dlCourts', ['CJM Muzaffarnagar', 'Sessions Judge', 'ADJ-1', 'ADJ-4', 'ACJM-1', 'Civil Judge (JD)', 'Civil Judge (SD)', 'SDM Jansath', 'Tehsildar Jansath'], t => t.court);
  fillDL('dlSections', ['302 IPC / 103 BNS', '307 IPC / 109 BNS', '420 IPC / 318(4) BNS', '498A IPC / 85 BNS', '138 NI Act', '125 CrPC / 144 BNSS', '156(3) CrPC / 175(3) BNSS'], t => t.section);
  fillDL('dlStages', ['Evidence', 'Cross Examination', 'Arguments', 'Bail Hearing', 'Summons / Appearance', 'Charge / Framing', 'Order / Judgment', 'WS / Reply'], t => t.stage);
  fillDL('dlPoliceStations', ['PS Jansath', 'PS Civil Lines', 'PS Kotwali Nagar', 'PS Khatauli', 'PS Mirapur', 'PS Bhopa', 'PS Nai Mandi'], t => t.policeStation);
}

// ==================== 23B. MULTI-CLIENT / MULTI-ACCUSED WHATSAPP CONTACTS (1 TO 25+ CLIENTS) ====================
function addPartyContactRow(containerId, nameVal = '', phoneVal = '') {
  const box = document.getElementById(containerId); if (!box) return;
  const row = document.createElement('div');
  row.className = 'party-contact-row';
  row.innerHTML = `<input type="text" class="smart-type pc-name" value="${escapeHtml(nameVal)}" placeholder="क्लाइंट / मुलजिम का नाम" style="flex:1.2;" />
    <input type="tel" class="pc-phone" value="${escapeHtml(phoneVal)}" placeholder="WhatsApp 98XXXXXXXX" style="flex:1;" />
    <button type="button" class="btn btn-soft btn-sm" style="min-height:36px; padding:0 9px; flex-shrink:0;" onclick="this.parentElement.remove()">×</button>`;
  box.appendChild(row);
}

function populatePartyContactsContainer(containerId, contactsList) {
  const box = document.getElementById(containerId); if (!box) return;
  box.innerHTML = '';
  const list = Array.isArray(contactsList) ? contactsList : [];
  list.forEach(c => addPartyContactRow(containerId, c.name || '', c.phone || ''));
}

function readPartyContactsFromContainer(containerId) {
  const box = document.getElementById(containerId); if (!box) return [];
  const rows = [];
  box.querySelectorAll('.party-contact-row').forEach(r => {
    const nm = (r.querySelector('.pc-name')?.value || '').trim();
    const ph = (r.querySelector('.pc-phone')?.value || '').trim();
    if (nm || ph) rows.push({ name: nm || 'Client', phone: ph });
  });
  return rows;
}

function mergeCoPartiesWithContacts(rawCoPartiesText, contactsList) {
  const existing = String(rawCoPartiesText || '').split(/[,;\n|]+/).map(s => s.trim()).filter(Boolean);
  const seen = new Set(existing.map(s => s.toLowerCase()));
  (contactsList || []).forEach(c => {
    const nm = String(c.name || '').trim();
    if (nm && !seen.has(nm.toLowerCase())) { seen.add(nm.toLowerCase()); existing.push(nm); }
  });
  return existing.join(', ');
}

function bulkPastePartyContacts(containerId, coPartiesTextId) {
  const sample = prompt('सभी क्लाइंट / मुलजिम के नाम व WhatsApp नंबर पेस्ट करें (एक लाइन में एक, जैसे:\nRamesh 9812345678\nSuresh 9898765432):');
  if (!sample) return;
  const lines = sample.split(/[\n;]+/).map(s => s.trim()).filter(Boolean);
  let added = 0;
  for (const ln of lines) {
    const phM = ln.match(/(\+?\d[\d\s\-]{8,14}\d)/);
    const phone = phM ? phM[1].replace(/\D/g, '').slice(-10) : '';
    const name = formatSmartLegalText(ln.replace(/(\+?\d[\d\s\-]{8,14}\d)/, '').replace(/[-:,]+$/, '').trim()) || (phone ? 'Client' : '');
    if (name || phone) {
      addPartyContactRow(containerId, name, phone);
      added++;
    }
  }
  if (added) {
    const ta = document.getElementById(coPartiesTextId);
    if (ta) ta.value = mergeCoPartiesWithContacts(ta.value, readPartyContactsFromContainer(containerId));
    showToast(`✔ ${added} क्लाइंट व WhatsApp नंबर जुड़ गए!`);
  }
}

function getAllCaseClientContacts(t) {
  if (!t) return [];
  const list = [], seenKey = new Set();
  const pushOne = (name, phone) => {
    const nm = String(name || '').trim();
    const ph = String(phone || '').trim();
    const key = (cleanPhone(ph) || nm.toLowerCase());
    if (!nm && !ph) return;
    if (seenKey.has(key)) return;
    seenKey.add(key);
    list.push({ name: nm || 'पक्षकार', phone: ph });
  };
  if (t.person || t.phone) pushOne(t.person || 'मुख्य पक्षकार', t.phone || '');
  if (Array.isArray(t.coPartyContacts)) {
    t.coPartyContacts.forEach(c => pushOne(c.name, c.phone));
  }
  // Include any remaining coParties names without numbers so Advocate sees who is missing a WhatsApp number
  getCasePartiesList(t).forEach(nm => {
    const low = nm.toLowerCase();
    if (!list.some(x => x.name.toLowerCase() === low)) list.push({ name: nm, phone: '' });
  });
  return list;
}

// ==================== 23C. 4K 3D FROSTED CRYSTAL-GLASS LIGHT PESHI PARCHI + PER-CLIENT TABS (ZERO TEXT MESSAGE!) ====================
function canvasRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawGlassPanel3D(ctx, x, y, w, h, r, fillStyle, strokeStyle, lineWidth = 2.2) {
  ctx.save();
  ctx.shadowColor = 'rgba(15, 35, 75, 0.09)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 14;
  canvasRoundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.restore();

  // Outer crisp crystal glass rim
  canvasRoundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  // Top internal glass specular light reflection bar
  ctx.save();
  canvasRoundRect(ctx, x + 2, y + 2, w - 4, Math.min(h * 0.42, 48), Math.max(4, r - 2));
  const gloss = ctx.createLinearGradient(x, y, x, y + Math.min(h * 0.42, 48));
  gloss.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  gloss.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = gloss;
  ctx.fill();
  ctx.restore();
}

function canvasFitFillText(ctx, text, x, y, maxW, startPx, minPx, weight, family) {
  let str = String(text || '-');
  let sz = startPx;
  while (sz > minPx) {
    ctx.font = `${weight} ${sz}px ${family}`;
    if (ctx.measureText(str).width <= maxW) break;
    sz -= 2;
  }
  ctx.font = `${weight} ${sz}px ${family}`;
  while (str.length > 4 && ctx.measureText(str).width > maxW) {
    str = str.slice(0, -2) + '…';
  }
  ctx.fillText(str, x, y);
}

function drawOfflineQrOnCanvas(ctx, qrText, x, y, boxSize) {
  // Generously Rounded Translucent Light Crystal Glass QR Frame (ALL 4 CORNERS ROUNDED — ZERO SQUARE BOX!)
  ctx.save();
  ctx.shadowColor = 'rgba(59, 130, 246, 0.14)';
  ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  canvasRoundRect(ctx, x, y, boxSize, boxSize, 42);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.fill();
  ctx.restore();

  canvasRoundRect(ctx, x, y, boxSize, boxSize, 42);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.98)';
  ctx.lineWidth = 4;
  ctx.stroke();

  canvasRoundRect(ctx, x + 5, y + 5, boxSize - 10, boxSize - 10, 38);
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  try {
    if (typeof window.qrcode === 'function' && qrText) {
      const qr = window.qrcode(0, 'M');
      qr.addData(qrText);
      qr.make();
      const cnt = qr.getModuleCount();
      const pad = 26;
      const cell = (boxSize - pad * 2) / cnt;
      // Soft Sapphire-Blue QR dots (100% scannable, light aesthetic, gently rounded!)
      ctx.fillStyle = '#1E40AF';
      for (let r = 0; r < cnt; r++) {
        for (let c = 0; c < cnt; c++) {
          if (qr.isDark(r, c)) {
            const mx = x + pad + c * cell;
            const my = y + pad + r * cell;
            const ms = Math.ceil(cell);
            canvasRoundRect(ctx, mx, my, ms, ms, Math.max(1.2, cell * 0.28));
            ctx.fill();
          }
        }
      }
      return;
    }
  } catch (e) {}
  ctx.fillStyle = '#2563EB';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFIED', x + boxSize / 2, y + boxSize / 2 - 4);
  ctx.fillText('PORTAL', x + boxSize / 2, y + boxSize / 2 + 28);
  ctx.textAlign = 'left';
}

// v40 TRUE CRYSTAL-CLEAR KAANCH (ULTRA-TRANSPARENT LIGHT GLASS) 4K PESHI PARCHI (2160 x 2840)
// ZERO dark colors • EXTRA-TRANSPARENT real glass sheen & refraction • EVERY SINGLE BOX 100% ROUNDED ON ALL 4 CORNERS!
function buildPeshiParchiCanvasDataUrl(t, focusClientName = '') {
  const W = 2160, H = 2840;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const F = getActiveCanvasFont();
  const dObj = parseLocalDate(t.date || todayStr(0));
  const serialId = 'ASR-' + String(t.id || '2026').slice(-5);
  const authHash = 'DSIG-' + String(t.id || '2026').slice(-4) + '-' + String(t.date || '2026').replace(/-/g, '').slice(-4);
  const nowObj = new Date();
  const stampIst = `${nowObj.getDate()} ${EN_MONTHS[nowObj.getMonth()]} ${nowObj.getFullYear()}, ${formatTime12(`${String(nowObj.getHours()).padStart(2, '0')}:${String(nowObj.getMinutes()).padStart(2, '0')}`)} IST`;

  // STEP 1: PURE AIRY SUNLIT PASTEL CRYSTAL BACKDROP (100% LIGHT THEME — ZERO DARK ANYWHERE!)
  const bgCv = document.createElement('canvas'); bgCv.width = W; bgCv.height = H;
  const bctx = bgCv.getContext('2d');

  const bgGrad = bctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0.00, '#F0F9FF');  // Pure Ice Sky
  bgGrad.addColorStop(0.24, '#F5F3FF');  // Crystal Lavender Mist
  bgGrad.addColorStop(0.50, '#ECFDF5');  // Fresh Mint Glass
  bgGrad.addColorStop(0.76, '#FDF2F8');  // Soft Sakura Blush
  bgGrad.addColorStop(1.00, '#FFFBEB');  // Warm Sunlit Pearl
  bctx.fillStyle = bgGrad;
  bctx.fillRect(0, 0, W, H);

  // Soft Luminous Pastel Light Orbs behind the glass (so you literally SEE through the glass!)
  const addLightPool = (ox, oy, r, col) => {
    const g = bctx.createRadialGradient(ox, oy, r * 0.05, ox, oy, r);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
    bctx.fillStyle = g; bctx.beginPath(); bctx.arc(ox, oy, r, 0, Math.PI * 2); bctx.fill();
  };
  addLightPool(300, 300, 740, 'rgba(125, 211, 252, 0.56)');   // Luminous Crystal Sky
  addLightPool(1860, 340, 760, 'rgba(196, 181, 253, 0.52)');  // Soft Lilac Prism
  addLightPool(1840, 1460, 780, 'rgba(110, 231, 183, 0.48)'); // Airy Aqua Mint
  addLightPool(300, 1620, 740, 'rgba(253, 186, 116, 0.46)');  // Soft Apricot Dawn
  addLightPool(1680, 2480, 760, 'rgba(249, 168, 212, 0.48)'); // Pastel Rose Quartz
  addLightPool(420, 2500, 700, 'rgba(165, 243, 252, 0.54)');  // Ice Cyan Shimmer

  // Soft Rounded Translucent Glass Orbs & Ribbons Behind Sheet (ALL ROUNDED — NO SHARP POLYGONS!)
  const drawSoftBgPill = (px, py, pw, ph, pr, fillCol, strokeCol) => {
    bctx.save();
    canvasRoundRect(bctx, px, py, pw, ph, pr);
    bctx.fillStyle = fillCol; bctx.fill();
    bctx.strokeStyle = strokeCol; bctx.lineWidth = 3; bctx.stroke();
    bctx.restore();
  };
  drawSoftBgPill(-120, 120, 980, 520, 260, 'rgba(255, 255, 255, 0.34)', 'rgba(255, 255, 255, 0.85)');
  drawSoftBgPill(1260, 620, 1020, 560, 280, 'rgba(224, 242, 254, 0.36)', 'rgba(255, 255, 255, 0.85)');
  drawSoftBgPill(-140, 1480, 1080, 520, 260, 'rgba(243, 232, 255, 0.34)', 'rgba(255, 255, 255, 0.82)');
  drawSoftBgPill(1140, 2060, 1120, 540, 270, 'rgba(209, 250, 229, 0.34)', 'rgba(255, 255, 255, 0.85)');

  // Soft outer backdrop with rounded crystal sheet clipping so even the outer frame has soft rounded corners!
  ctx.fillStyle = '#F8FBFF';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  canvasRoundRect(ctx, 20, 20, W - 40, H - 40, 92);
  ctx.clip();
  ctx.drawImage(bgCv, 0, 0);
  ctx.restore();

  // STEP 2: LIGHT OPTICAL REFRACTION BUFFER (7px GENTLE GLASS BLUR -> MAXIMUM SEE-THROUGH CLARITY!)
  const frostCv = document.createElement('canvas'); frostCv.width = W; frostCv.height = H;
  const fctx = frostCv.getContext('2d');
  fctx.save();
  try { fctx.filter = 'blur(7px) saturate(145%) brightness(1.03)'; } catch (e) {}
  fctx.drawImage(bgCv, -14, -12, W + 28, H + 24);
  fctx.restore();

  // Helper: ULTRA-TRANSPARENT REAL KAANCH (ONLY 8%-14% CLEAR GLASS GLAZE + CRISP SPECULAR REFLECTION!)
  const drawUltraClearGlass = (x, y, w, h, r, alpha = 0.10, tintRgba = 'rgba(255,255,255,0)', isMainSlab = false) => {
    if (isMainSlab) {
      ctx.save();
      ctx.shadowColor = 'rgba(59, 130, 246, 0.14)';
      ctx.shadowBlur = 72; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 26;
      canvasRoundRect(ctx, x, y, w, h, r);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    canvasRoundRect(ctx, x, y, w, h, r);
    ctx.clip();
    // 1. Live refracted pastel backdrop seen right through the glass!
    ctx.drawImage(frostCv, x, y, w, h, x, y, w, h);
    // 2. Ultra-transparent clear glass glaze (8%-14% ONLY -> genuine transparent kaanch!)
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(x, y, w, h);
    if (tintRgba && tintRgba !== 'rgba(255,255,255,0)') {
      ctx.fillStyle = tintRgba;
      ctx.fillRect(x, y, w, h);
    }

    // 3. Crisp Real-Glass Diagonal Specular Light Reflections
    const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
    sheen.addColorStop(0.00, 'rgba(255, 255, 255, 0.52)');
    sheen.addColorStop(0.16, 'rgba(255, 255, 255, 0.04)');
    sheen.addColorStop(0.36, 'rgba(255, 255, 255, 0.30)');
    sheen.addColorStop(0.41, 'rgba(255, 255, 255, 0.00)');
    sheen.addColorStop(0.74, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(0.84, 'rgba(255, 255, 255, 0.24)');
    sheen.addColorStop(0.90, 'rgba(255, 255, 255, 0.00)');
    sheen.addColorStop(1.00, 'rgba(255, 255, 255, 0.26)');
    ctx.fillStyle = sheen;
    ctx.fillRect(x, y, w, h);

    // 4. Top Glossy Curved Rim Light (Physical Cut-Glass Bevel)
    const topLip = ctx.createLinearGradient(x, y, x, y + 36);
    topLip.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    topLip.addColorStop(1, 'rgba(255, 255, 255, 0.00)');
    ctx.fillStyle = topLip;
    ctx.fillRect(x, y, w, 36);
    ctx.restore();

    // 5. Crisp Luminous White Outer Rim + Delicate Pastel Inner Bevel
    canvasRoundRect(ctx, x, y, w, h, r);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.97)';
    ctx.lineWidth = isMainSlab ? 5.5 : 3.2;
    ctx.stroke();

    canvasRoundRect(ctx, x + 4, y + 4, w - 8, h - 8, Math.max(12, r - 4));
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  };

  // Soft white crystal halo behind text so writing on transparent glass stays effortlessly crisp!
  const setGlassInkGlow = (on) => {
    ctx.shadowColor = on ? 'rgba(255, 255, 255, 0.94)' : 'transparent';
    ctx.shadowBlur = on ? 14 : 0;
    ctx.shadowOffsetY = 0;
  };

  // STEP 3: FLOATING ULTRA-TRANSPARENT OUTER CRYSTAL GLASS SHEET (r = 84 • ONLY 8% GLAZE!)
  const gx = 62, gy = 62, gw = W - 124, gh = H - 124, gr = 84;
  drawUltraClearGlass(gx, gy, gw, gh, gr, 0.08, 'rgba(255,255,255,0)', true);

  // Delicate Pastel Prismatic Inner Rim (All 4 Corners Rounded r = 70)
  canvasRoundRect(ctx, gx + 16, gy + 16, gw - 32, gh - 32, gr - 14);
  const irid = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh);
  irid.addColorStop(0.0, 'rgba(255, 255, 255, 0.96)');
  irid.addColorStop(0.32, 'rgba(125, 211, 252, 0.62)');
  irid.addColorStop(0.66, 'rgba(244, 114, 182, 0.44)');
  irid.addColorStop(1.0, 'rgba(110, 231, 183, 0.56)');
  ctx.strokeStyle = irid; ctx.lineWidth = 2.6; ctx.stroke();

  // STEP 4: LIGHT CRYSTAL GLASS HEADER PANE (r = 46 • ZERO DARK!)
  drawUltraClearGlass(116, 118, W - 232, 306, 46, 0.12, 'rgba(240, 249, 255, 0.18)');

  // Translucent Frosted Crystal Rounded Emblem Badge (r = 48 • LIGHT ICE GLASS!)
  drawUltraClearGlass(156, 162, 194, 216, 48, 0.24, 'rgba(224, 242, 254, 0.30)');
  ctx.save();
  ctx.translate(160, 168);
  ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(93, 44); ctx.lineTo(93, 158); ctx.moveTo(50, 72); ctx.lineTo(136, 72); ctx.moveTo(64, 158); ctx.lineTo(122, 158); ctx.stroke();
  ctx.fillStyle = '#0EA5E9'; ctx.beginPath(); ctx.arc(93, 38, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(50, 72); ctx.lineTo(34, 116); ctx.lineTo(66, 116); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(136, 72); ctx.lineTo(120, 116); ctx.lineTo(152, 116); ctx.closePath(); ctx.stroke();
  ctx.restore();

  setGlassInkGlow(true);
  ctx.fillStyle = '#1E3A8A';
  ctx.font = `800 72px ${F}`;
  canvasFitFillText(ctx, isIndependentChamber() ? (settings.brandName && settings.brandName !== 'ASR Smart Junior' ? settings.brandName : (settings.vcAdvName || 'ADVOCATE CHAMBER')).toUpperCase() : 'RAJVARDHAN & ASSOCIATES', 382, 232, 1620, 72, 42, '800', F);

  ctx.fillStyle = '#475569';
  ctx.font = `700 30px ${F}`;
  ctx.fillText('ADVOCATES & LEGAL CONSULTANTS   •   MUZAFFARNAGAR & JANSATH', 382, 288);
  setGlassInkGlow(false);

  // Light Frosted Capsule Pill (NO DARK FILL — PURE LIGHT CRYSTAL GLASS!)
  drawUltraClearGlass(382, 324, 880, 68, 34, 0.28, 'rgba(224, 242, 254, 0.34)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#1D4ED8'; ctx.font = `800 30px ${F}`;
  ctx.fillText('✦ अधिकृत पेशी पर्ची  •  CRYSTAL GLASS PASS', 424, 368);
  setGlassInkGlow(false);

  // Fully Rounded Serial Capsule (r = 34)
  drawUltraClearGlass(W - 470, 324, 314, 68, 34, 0.26, 'rgba(243, 232, 255, 0.30)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#334155'; ctx.font = 'bold 31px monospace'; ctx.textAlign = 'center';
  ctx.fillText(serialId, W - 313, 368);
  ctx.textAlign = 'left';
  setGlassInkGlow(false);

  // STEP 5: ULTRA-TRANSPARENT HERO DATE GLASS DECK + ROUNDED QR (r = 48 • ZERO DARK!)
  drawUltraClearGlass(116, 456, W - 232, 428, 48, 0.11, 'rgba(255, 255, 255, 0.08)');

  // Luminous Light Ice-Crystal Date Card (r = 46 • LIGHT PASTEL GLASS — ZERO DARK BLUE!)
  drawUltraClearGlass(156, 496, 392, 348, 46, 0.28, 'rgba(224, 242, 254, 0.34)');
  ctx.textAlign = 'center';
  setGlassInkGlow(true);
  ctx.fillStyle = '#2563EB'; ctx.font = `800 38px ${F}`;
  ctx.fillText(`${HI_MONTHS_APP[dObj.getMonth()]} ${dObj.getFullYear()}`, 352, 562);
  ctx.fillStyle = '#1E3A8A'; ctx.font = `800 162px ${F}`;
  ctx.fillText(String(dObj.getDate()), 352, 720);
  setGlassInkGlow(false);

  // Fully Rounded Day Capsule inside Date Card (r = 30)
  drawUltraClearGlass(198, 750, 308, 62, 31, 0.34, 'rgba(236, 253, 245, 0.42)');
  ctx.fillStyle = '#0F766E'; ctx.font = `800 35px ${F}`;
  ctx.fillText(HI_DAYS_APP[dObj.getDay()], 352, 793);
  ctx.textAlign = 'left';

  setGlassInkGlow(true);
  ctx.fillStyle = '#2563EB'; ctx.font = `800 30px ${F}`;
  ctx.fillText('आगामी नियत तिथि  •  NEXT HEARING DATE', 590, 558);

  ctx.fillStyle = '#0F172A';
  canvasFitFillText(ctx, t.title || 'Court Case', 590, 648, 990, 66, 38, '800', F);
  setGlassInkGlow(false);

  // Fully Rounded Mint-Glass Time Capsule (r = 36)
  drawUltraClearGlass(590, 686, 796, 74, 37, 0.24, 'rgba(209, 250, 229, 0.36)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#065F46'; ctx.font = `800 34px ${F}`;
  ctx.fillText(`⏰ चैंबर उपस्थिति समय: प्रातः ${formatTime12(t.time || '10:30')}`, 626, 735);

  ctx.fillStyle = '#1E3A8A'; ctx.font = `800 36px ${F}`;
  ctx.fillText(`📅 ${niceHindiFullDate(t.date)}`, 590, 822);
  setGlassInkGlow(false);

  // Rounded Crystal QR Frame (r = 42)
  const qrLink = getLivePortalLinkForCase(t, true) || `BEGIN:VCARD\nVERSION:3.0\nFN:${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'}\nORG:Rajvardhan & Associates\n${settings.vcPhone ? 'TEL:' + settings.vcPhone + '\n' : ''}END:VCARD`;
  drawOfflineQrOnCanvas(ctx, qrLink, W - 462, 502, 304);
  setGlassInkGlow(true);
  ctx.fillStyle = '#2563EB'; ctx.font = `800 24px ${F}`; ctx.textAlign = 'center';
  ctx.fillText('SCAN LIVE PORTAL', W - 310, 844);
  ctx.textAlign = 'left';
  setGlassInkGlow(false);

  // STEP 6: 6 ULTRA-TRANSPARENT LIGHT GLASS TILES (r = 42 ON ALL 4 CORNERS • ONLY 10% GLAZE!)
  const allContacts = getAllCaseClientContacts(t);
  const clientDisp = focusClientName
    ? focusClientName
    : (allContacts.length > 1
        ? `${allContacts[0].name} + ${allContacts.length - 1} अन्य`
        : (t.person || (allContacts[0] ? allContacts[0].name : '-')));

  const secConv = t.section ? convertLegalSectionsSerial(t.section, false) : null;
  const secValText = t.section ? (secConv ? `${t.section}  [⇄ ${secConv.compactBadge}]` : t.section) : 'पत्रावली अनुसार';

  const specs = [
    ['माननीय न्यायालय  (HON\'BLE COURT)', t.court || '-', '#2563EB', 'rgba(224, 242, 254, 0.16)'],
    ['मुकदमा सं. / CNR  (CASE NUMBER)', t.caseNo || '-', '#7C3AED', 'rgba(243, 232, 255, 0.16)'],
    ['संबंधित धारा  (UNDER SECTION)', secValText, '#C2410C', 'rgba(255, 237, 213, 0.18)'],
    ['थाना व अपराध सं.  (PS / CRIME NO.)', [t.policeStation, t.crimeNo ? 'Cr. ' + t.crimeNo : ''].filter(Boolean).join(' • ') || '-', '#047857', 'rgba(209, 250, 229, 0.16)'],
    ['वर्तमान स्तर  (HEARING STAGE)', t.stage || 'पेशी / सुनवाई', '#0284C7', 'rgba(224, 242, 254, 0.16)'],
    ['पक्षकार / मुवक्किल  (CLIENT)', clientDisp, '#BE185D', 'rgba(252, 231, 243, 0.18)']
  ];

  let sy = 918;
  for (let i = 0; i < specs.length; i += 2) {
    for (let col = 0; col < 2; col++) {
      const [lbl, val, accent, tint] = specs[i + col];
      const bx = col === 0 ? 116 : 1098;
      const bw = 946, bh = 206;
      drawUltraClearGlass(bx, sy, bw, bh, 42, 0.10, tint);

      // Soft Rounded Vertical Accent Capsule
      canvasRoundRect(ctx, bx + 28, sy + 38, 12, bh - 76, 6);
      ctx.fillStyle = accent; ctx.globalAlpha = 0.72; ctx.fill(); ctx.globalAlpha = 1;

      setGlassInkGlow(true);
      ctx.fillStyle = accent; ctx.font = `800 29px ${F}`;
      ctx.fillText(lbl, bx + 60, sy + 78);

      ctx.fillStyle = '#0F172A';
      canvasFitFillText(ctx, val, bx + 60, sy + 156, bw - 92, 46, 29, '800', F);
      setGlassInkGlow(false);
    }
    sy += 232;
  }

  // STEP 7: LAST ORDER SUMMARY ROUNDED CLEAR GLASS STRIP (r = 38)
  if (t.lastOrderSummary) {
    drawUltraClearGlass(116, sy, W - 232, 146, 38, 0.12, 'rgba(209, 250, 229, 0.18)');
    setGlassInkGlow(true);
    ctx.fillStyle = '#047857'; ctx.font = `800 29px ${F}`;
    ctx.fillText('📋 अंतिम कार्यवाही / आदेश सारांश (LAST ORDER SUMMARY):', 164, sy + 58);
    ctx.fillStyle = '#0F172A';
    canvasFitFillText(ctx, t.lastOrderSummary, 164, sy + 114, W - 328, 36, 25, '700', F);
    setGlassInkGlow(false);
    sy += 172;
  }

  // STEP 8: MANDATORY INSTRUCTIONS ROUNDED CLEAR GLASS PANE (r = 44)
  const instH = 346;
  drawUltraClearGlass(116, sy, W - 232, instH, 44, 0.11, 'rgba(240, 249, 255, 0.16)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#1E40AF'; ctx.font = `800 34px ${F}`;
  ctx.fillText('न्यायालय आने हेतु अनिवार्य निर्देश  (MANDATORY COURT INSTRUCTIONS):', 166, sy + 68);
  setGlassInkGlow(false);

  const instRows = [
    ['1', '#3B82F6', 'rgba(219, 234, 254, 0.72)', 'चैंबर पर पहुँचने का समय प्रातः 10:30 बजे है — समय से पूर्व उपस्थित हों।'],
    ['2', '#059669', 'rgba(209, 250, 229, 0.72)', 'अपना मूल आधार कार्ड व मुकदमे से संबंधित समस्त आवश्यक कागजात साथ लाएँ।'],
    ['3', '#DB2777', 'rgba(252, 231, 243, 0.72)', 'तारीख से 1 दिन पूर्व अधिवक्ता महोदय से समय व उपस्थिति की पुष्टि कर लें।']
  ];
  instRows.forEach(([num, col, bgC, txt], rIdx) => {
    const ry = sy + 144 + rIdx * 76;
    ctx.fillStyle = bgC;
    ctx.beginPath(); ctx.arc(190, ry - 12, 27, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = col; ctx.font = `800 30px ${F}`; ctx.textAlign = 'center';
    ctx.fillText(num, 190, ry - 2);
    ctx.textAlign = 'left';
    setGlassInkGlow(true);
    ctx.fillStyle = '#1E293B';
    canvasFitFillText(ctx, txt, 238, ry, W - 364, 36, 26, '700', F);
    setGlassInkGlow(false);
  });

  // STEP 9: VERIFIED DIGITAL SIGNATURE ROUNDED CRYSTAL PANE (r = 44 • LIGHT MINT-SKY GLASS!)
  const sigY = Math.max(sy + instH + 28, H - 636);
  const sigH = 334;
  drawUltraClearGlass(116, sigY, W - 232, sigH, 44, 0.13, 'rgba(236, 253, 245, 0.22)');

  ctx.save();
  ctx.translate(256, sigY + 124);
  ctx.fillStyle = 'rgba(209, 250, 229, 0.62)';
  ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = '#059669'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-32, 4); ctx.lineTo(-10, 26); ctx.lineTo(36, -24); ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.56)';
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1532, sigY + 156);
  ctx.bezierCurveTo(1592, sigY + 54, 1660, sigY + 186, 1730, sigY + 100);
  ctx.bezierCurveTo(1788, sigY + 38, 1838, sigY + 156, 1934, sigY + 92);
  ctx.moveTo(1524, sigY + 182); ctx.lineTo(1948, sigY + 174);
  ctx.stroke();
  ctx.restore();

  const rawAdv = (settings.vcAdvName || (isIndependentChamber() && assocSession ? assocSession.name : 'Ankur S. Rajvardhan')).replace(/^Adv\.?\s*/i, '').trim();
  const signedByLine = /advocate/i.test(rawAdv) ? `Digitally Signed by ${rawAdv}` : `Digitally Signed by ${rawAdv}, Advocate`;

  setGlassInkGlow(true);
  ctx.fillStyle = '#047857'; ctx.font = `800 30px ${F}`;
  ctx.fillText(`✔ DIGITALLY VERIFIED & AUTHENTICATED   |   ${authHash}`, 376, sigY + 72);

  ctx.fillStyle = '#0F172A';
  canvasFitFillText(ctx, signedByLine, 376, sigY + 144, 1130, 50, 34, '800', F);

  ctx.fillStyle = '#334155'; ctx.font = `700 28px ${F}`;
  ctx.fillText(`${isIndependentChamber() ? (settings.vcRole || 'Advocate Chamber') : 'Managing Partner • Rajvardhan & Associates'}   |   ${stampIst}`, 376, sigY + 200);
  setGlassInkGlow(false);

  // Fully Rounded Disclaimer Capsule (r = 36)
  drawUltraClearGlass(156, sigY + 234, W - 312, 72, 36, 0.22, 'rgba(255, 255, 255, 0.16)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#1E293B'; ctx.font = `700 29px ${F}`; ctx.textAlign = 'center';
  ctx.fillText('This is a system-generated Official Hearing Slip (Peshi Parchi). No physical signature is required.', W / 2, sigY + 280);
  ctx.textAlign = 'left';
  setGlassInkGlow(false);

  // STEP 10: ULTRA-TRANSPARENT ROUNDED CRYSTAL FOOTER PLATE (r = 44)
  drawUltraClearGlass(116, H - 270, W - 232, 150, 44, 0.14, 'rgba(243, 232, 255, 0.16)');
  setGlassInkGlow(true);
  ctx.fillStyle = '#1E3A8A'; ctx.font = `800 38px ${F}`;
  ctx.fillText(`${settings.vcAdvName || 'Adv. Ankur S. Rajvardhan'}${settings.vcPhone ? '   •   📞 ' + settings.vcPhone : ''}`, 168, H - 196);
  ctx.fillStyle = '#334155'; ctx.font = `700 31px ${F}`;
  ctx.fillText(settings.vcAddr && !/District & Sessions Court, Muzaffarnagar & Jansath/i.test(settings.vcAddr) ? `कार्यालय: ${settings.vcAddr}` : 'कार्यालय: 28, गुरु नानक मार्केट, मेन बाज़ार, जानसठ, जिला मुज़फ्फरनगर (उत्तर प्रदेश)', 168, H - 144);
  setGlassInkGlow(false);

  return cv.toDataURL('image/png');
}

function getLivePortalLinkForCase(t, autoOpenParchi = false) {
  const base = getBaseSiteUrl();
  const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
  const pFlag = autoOpenParchi ? '&parchi=1' : '';
  if (t.portfolioKey && clientPortfolios[t.portfolioKey] && clientPortfolios[t.portfolioKey].gistId) {
    const pf = clientPortfolios[t.portfolioKey];
    return `${base}client.html?v=40&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}${pFlag}#k=${encodeURIComponent(pf.encKey)}`;
  }
  if (t.clientGistId && t.channelId && t.encKey) {
    return `${base}client.html?v=40&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}${pFlag}#k=${encodeURIComponent(t.encKey)}`;
  }
  if (t.clientShareUrl) return t.clientShareUrl;
  return '';
}

function getParchiSentKey(caseId, dateIso, clientKey) {
  return `${caseId}_${dateIso}_${clientKey}`;
}

function openPeshiParchiModal(caseId) {
  if (!requirePerm('act_share_portal')) return;
  const t = tasks.find(x => x.id === Number(caseId)); if (!t) return;
  hapticTap(12);
  activePeshiParchiCaseId = t.id;

  const contacts = getAllCaseClientContacts(t);
  // Automatically select first unsent client tab (or 0)
  const firstUnsent = contacts.findIndex(c => cleanPhone(c.phone) && !parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))]);
  activePeshiClientIdx = firstUnsent >= 0 ? firstUnsent : 0;

  document.getElementById('ppCaseTitle').textContent = `${t.title} — ${niceHindiFullDate(t.date)}`;
  const qn = document.getElementById('ppQuickName'), qp = document.getElementById('ppQuickPhone');
  if (qn) qn.value = '';
  if (qp) qp.value = '';

  const whBtn = document.getElementById('ppWebhookApiBtn');
  if (whBtn) whBtn.style.display = (settings.waWebhookUrl && settings.waWebhookUrl.trim()) ? 'inline-flex' : 'none';

  renderPeshiParchiTabsAndPreview();
  openModal('peshiParchiModal');
}

function selectPeshiClientTab(idx) {
  hapticTap(7);
  activePeshiClientIdx = Number(idx);
  renderPeshiParchiTabsAndPreview();
}

function renderPeshiParchiTabsAndPreview() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  if (activePeshiClientIdx >= contacts.length) activePeshiClientIdx = 0;

  const withPhone = contacts.filter(c => cleanPhone(c.phone));
  const sentCnt = withPhone.filter(c => Boolean(parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))])).length;

  const progEl = document.getElementById('ppProgressBadge');
  if (progEl) progEl.textContent = `${sentCnt}/${withPhone.length} भेजा गया`;

  const activeClient = contacts[activePeshiClientIdx] || null;

  // Render crisp 4K Light Crystal-Glass Peshi Parchi personalized with activeClient's name!
  activePeshiParchiDataUrl = buildPeshiParchiCanvasDataUrl(t, activeClient ? activeClient.name : '');
  const imgEl = document.getElementById('ppPreviewImg');
  if (imgEl) imgEl.src = activePeshiParchiDataUrl;

  // 1. Render Individual Client Tabs Rail (Client 1: Nakul | Client 2: Suresh | Client 3: ...)
  const rail = document.getElementById('ppClientTabsRail');
  if (rail) {
    if (!contacts.length) {
      rail.innerHTML = `<span style="font-size:0.82rem; color:var(--muted); padding:4px 2px;">नीचे क्लाइंट का नाम और WhatsApp नंबर जोड़ें — हर क्लाइंट का अपना अलग टैब बन जाएगा।</span>`;
    } else {
      rail.innerHTML = contacts.map((c, idx) => {
        const ph = cleanPhone(c.phone);
        const isSent = ph ? Boolean(parchiSentMap[getParchiSentKey(t.id, t.date, ph)]) : false;
        const isAct = idx === activePeshiClientIdx;
        return `<button type="button" class="pp-client-tab ${isAct ? 'active' : ''} ${isSent ? 'sent' : ''}" onclick="selectPeshiClientTab(${idx})">${isSent ? '✔' : (idx + 1) + '.'} ${escapeHtml(c.name)}</button>`;
      }).join('');
    }
  }

  // 2. Render Active Client Dedicated 1-Click Send Panel (ONLY PESHI PARCHI — ZERO TEXT MESSAGE!)
  const panel = document.getElementById('ppActiveClientPanel');
  if (!panel) return;
  if (!activeClient) {
    panel.innerHTML = `
      <div style="font-weight:800; font-size:0.90rem; margin-bottom:8px;">🎫 4K क्रिस्टल-ग्लास पेशी पर्ची तैयार</div>
      <button type="button" class="btn btn-wa btn-full" onclick="sendOnlyParchiPhotoForClient(-1)">🎫 1-क्लिक में सिर्फ़ पेशी पर्ची (WhatsApp) भेजें</button>`;
    return;
  }

  const ph = cleanPhone(activeClient.phone);
  const isSent = ph ? Boolean(parchiSentMap[getParchiSentKey(t.id, t.date, ph)]) : false;
  const nextUnsentIdx = contacts.findIndex((c, i) => i !== activePeshiClientIdx && cleanPhone(c.phone) && !parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))]);

  panel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:9px; flex-wrap:wrap;">
      <div>
        <div style="font-weight:800; font-size:0.98rem; color:var(--text-strong);">👤 ${escapeHtml(activeClient.name)} ${isSent ? '<span class="pill-tag saved" style="margin-left:4px;">✔ भेजा गया</span>' : ''}</div>
        <div style="font-size:0.80rem; color:var(--muted); font-weight:700;">${ph ? 'WhatsApp: ' + escapeHtml(activeClient.phone) : 'WhatsApp नंबर दर्ज नहीं — नीचे जोड़ें'}</div>
      </div>
      ${nextUnsentIdx >= 0 ? `<button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:4px 10px; font-size:0.75rem;" onclick="selectPeshiClientTab(${nextUnsentIdx})">अगला: ${escapeHtml(contacts[nextUnsentIdx].name)} ➔</button>` : ''}
    </div>
    <div style="display:flex; flex-direction:column; gap:7px;">
      <button type="button" class="btn btn-wa btn-full" onclick="sendOnlyParchiPhotoForClient(${activePeshiClientIdx})">🎫 ${escapeHtml(activeClient.name)} को सिर्फ़ पेशी पर्ची भेजें (बिना मैसेज)</button>
      ${ph ? `<button type="button" class="btn btn-primary btn-full btn-sm" onclick="openDirectClientWhatsAppForParchi(${activePeshiClientIdx})">💬 सीधे ${escapeHtml(activeClient.name)} की WhatsApp चैट खोलें (फोटो कॉपी)</button>` : ''}
    </div>`;
}

// PURE IMAGE-ONLY PESHI PARCHI SHARE (ZERO TEXT MESSAGE!)
async function sendOnlyParchiPhotoForClient(idx) {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const c = (idx >= 0 && contacts[idx]) ? contacts[idx] : null;
  const ph = c ? cleanPhone(c.phone) : '';
  const cname = c ? c.name : (t.person || 'Client');
  hapticTap(14);

  if (c && ph) {
    parchiSentMap[getParchiSentKey(t.id, t.date, ph)] = Date.now();
    storeSet('asr_v29_parchi_sent', parchiSentMap);
    window._awaitingParchiReturn = true;
    renderDemandAndQueues();
    render7DayCourtPreview();
  }

  try {
    const res = await fetch(activePeshiParchiDataUrl);
    const blob = await res.blob();
    const safeClient = cname.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 18) || 'Client';
    const file = new File([blob], `Peshi_Parchi_${safeClient}_${t.date}.png`, { type: 'image/png' });

    // Mobile Android/iOS Native Share -> Sends ONLY the 4K Crystal-Glass Peshi Parchi image file (ZERO message text!)
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
      if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `4K ग्लास पेशी पर्ची भेजी: ${cname} (${t.title})`, t.id, t.title);
      autoAdvanceToNextUnsentClientTab();
      showToast(`✔ ${cname} के लिए सिर्फ़ 4K पेशी पर्ची शेयर हो गई!`);
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }

  // Desktop / Fallback: Copy 4K PNG to clipboard + download + open exact client's direct WhatsApp chat with ZERO text!
  await copyPeshiParchiImageToClipboard(true);
  downloadPeshiParchiPNG(cname);
  if (ph) {
    window.open(`https://wa.me/${ph}`, '_blank');
    showToast(`✔ ${cname} की WhatsApp चैट खुली + 4K पर्ची कॉपी हो गई — सीधे Paste (Ctrl+V) करके भेज दें!`);
  } else {
    showToast('✔ 4K क्रिस्टल-ग्लास पेशी पर्ची सेव व कॉपी हो गई!');
  }
  if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `4K ग्लास पेशी पर्ची भेजी: ${cname} (${t.title})`, t.id, t.title);
  autoAdvanceToNextUnsentClientTab();
}

// DIRECT CLIENT WHATSAPP CHAT (ZERO TEXT MESSAGE — COPIES 4K PNG TO CLIPBOARD & OPENS EXACT CLIENT CHAT!)
async function openDirectClientWhatsAppForParchi(idx) {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const c = contacts[idx]; if (!c) return;
  const ph = cleanPhone(c.phone);
  if (!ph) { showToast('इस क्लाइंट का WhatsApp नंबर दर्ज नहीं है।'); return; }
  hapticTap(12);

  parchiSentMap[getParchiSentKey(t.id, t.date, ph)] = Date.now();
  storeSet('asr_v29_parchi_sent', parchiSentMap);
  window._awaitingParchiReturn = true;

  const copied = await copyPeshiParchiImageToClipboard(true);
  if (!copied) downloadPeshiParchiPNG(c.name);
  window.open(`https://wa.me/${ph}`, '_blank');

  renderPeshiParchiTabsAndPreview();
  renderDemandAndQueues();
  render7DayCourtPreview();
  if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `सीधे WhatsApp पर 4K पेशी पर्ची: ${c.name} (${t.title})`, t.id, t.title);
  showToast(copied ? `✔ ${c.name} का WhatsApp खुला — 4K पर्ची कॉपी है, सीधे Paste करके भेज दें!` : `✔ ${c.name} का WhatsApp खुला + 4K पर्ची सेव हो गई!`);
}

function autoAdvanceToNextUnsentClientTab() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const nextIdx = contacts.findIndex(c => cleanPhone(c.phone) && !parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))]);
  if (nextIdx >= 0) activePeshiClientIdx = nextIdx;
  renderPeshiParchiTabsAndPreview();
}

// Auto-advance to the next unsent client tab the instant you return from WhatsApp!
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && window._awaitingParchiReturn && document.getElementById('peshiParchiModal')?.classList.contains('open')) {
    window._awaitingParchiReturn = false;
    autoAdvanceToNextUnsentClientTab();
  }
});

function quickAddClientInParchiModal() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const nmEl = document.getElementById('ppQuickName'), phEl = document.getElementById('ppQuickPhone');
  const nm = (nmEl ? nmEl.value : '').trim();
  const ph = (phEl ? phEl.value : '').trim();
  if (!nm && !ph) { showToast('क्लाइंट का नाम और WhatsApp नंबर लिखें।'); return; }
  if (!cleanPhone(ph)) { showToast('सही 10-अंकीय WhatsApp नंबर लिखें।'); return; }
  hapticTap(12);

  if (!t.phone && !t.person) {
    t.person = nm || 'Client';
    t.phone = ph;
  } else {
    t.coPartyContacts = Array.isArray(t.coPartyContacts) ? t.coPartyContacts : [];
    t.coPartyContacts.push({ name: nm || 'Client', phone: ph });
    t.coParties = mergeCoPartiesWithContacts(t.coParties || '', t.coPartyContacts);
  }
  storeSet('sarthi_v3_tasks', tasks);
  if (nmEl) nmEl.value = '';
  if (phEl) phEl.value = '';
  const contacts = getAllCaseClientContacts(t);
  activePeshiClientIdx = Math.max(0, contacts.length - 1);
  renderPeshiParchiTabsAndPreview();
  renderDemandAndQueues();
  render7DayCourtPreview();
  renderDiary();
  autoSyncToCloud(t.id);
  showToast(`✔ ${nm || 'Client'} का अलग टैब बन गया — अब 1 क्लिक में पेशी पर्ची भेजें!`);
}

function resetPeshiParchiSentForCase() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  getAllCaseClientContacts(t).forEach(c => {
    const ph = cleanPhone(c.phone);
    if (ph) delete parchiSentMap[getParchiSentKey(t.id, t.date, ph)];
  });
  storeSet('asr_v29_parchi_sent', parchiSentMap);
  activePeshiClientIdx = 0;
  renderPeshiParchiTabsAndPreview();
  renderDemandAndQueues();
  render7DayCourtPreview();
  showToast('सभी क्लाइंट टैब रीसेट हो गए।');
}

async function copyPeshiParchiImageToClipboard(silent = false) {
  if (!activePeshiParchiDataUrl) return false;
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      const res = await fetch(activePeshiParchiDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      if (!silent) showToast('✔ 4K क्रिस्टल-ग्लास पेशी पर्ची कॉपी हो गई — WhatsApp में Paste करें!');
      return true;
    }
  } catch (e) {}
  if (!silent) showToast('"⬇ 4K PNG सेव" दबाकर फोटो सेव करें।');
  return false;
}

function downloadPeshiParchiPNG(customClientName = '') {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t || !activePeshiParchiDataUrl) return;
  const a = document.createElement('a');
  a.href = activePeshiParchiDataUrl;
  const tag = (customClientName || t.title || 'Case').replace(/[^a-zA-Z0-9]/g, '_').slice(0, 22);
  a.download = `Peshi_Parchi_4K_${tag}_${t.date}.png`;
  a.click();
  showToast('4K क्रिस्टल-ग्लास पेशी पर्ची PNG डाउनलोड हो गई!');
}

async function pushDigitalPeshiParchiToPortals() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  hapticTap(14);
  ensureCaseSecurityKeys(t);
  const evt = { type: 'peshi_parchi', caseTitle: t.title, date: t.date, stage: t.stage || '', at: new Date().toISOString() };
  try {
    if (isCloudConfigured()) {
      await publishCaseGistToGitHub(t, true);
      await syncPortfoliosContainingCase(t.id, evt);
      await saveChamberToGitHub();
    }
    await pushEncryptedSignalToClient(t.channelId, t.encKey, evt);
    if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `क्लाइंट पोर्टल फोन पर 4K डिजिटल पेशी पर्ची पुश की: ${t.title}`, t.id, t.title);
    showToast('✔ सभी क्लाइंट्स के पोर्टल फोन पर तुरंत 4K डिजिटल पेशी पर्ची पहुँच गई!');
  } catch (e) {
    showToast('Push त्रुटि: ' + e.message);
  }
}

async function broadcastPeshiParchiViaWebhook() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const url = (settings.waWebhookUrl || '').trim();
  if (!url) { showToast('Settings → Admin Vault में WhatsApp Webhook URL दर्ज करें।'); return; }
  const recipients = getAllCaseClientContacts(t).filter(c => cleanPhone(c.phone)).map(c => ({ name: c.name, phone: cleanPhone(c.phone) }));
  if (!recipients.length) { showToast('कोई वैध WhatsApp नंबर दर्ज नहीं है।'); return; }
  showToast(`API द्वारा ${recipients.length} नंबरों पर 4K पेशी पर्ची भेजी जा रही है...`);
  try {
    const res = await fetchWithTimeout(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'peshi_parchi_image_only',
        caseTitle: t.title, caseNo: t.caseNo || '', court: t.court || '', section: t.section || '',
        nextDate: t.date, nextDateHindi: niceHindiFullDate(t.date),
        imageBase64Png: activePeshiParchiDataUrl,
        recipients
      })
    }, 15000);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    recipients.forEach(r => { parchiSentMap[getParchiSentKey(t.id, t.date, r.phone)] = Date.now(); });
    storeSet('asr_v29_parchi_sent', parchiSentMap);
    renderPeshiParchiTabsAndPreview();
    renderDemandAndQueues();
    render7DayCourtPreview();
    showToast(`✔ सभी ${recipients.length} क्लाइंट्स को सिर्फ़ 4K पेशी पर्ची भेजी गई!`);
  } catch (e) {
    showToast('Webhook Error: ' + e.message);
  }
}

function openEditFromPeshiParchi() {
  const cid = activePeshiParchiCaseId;
  closeModal('peshiParchiModal');
  if (cid) openEditTaskModal(cid);
}


// ============================================================================
// 24. v40.0 PRACTICAL INDIAN TRIAL-COURT TOOLS (1-TAP HINDI DRAFTS & MUNSHI LIST)
// ============================================================================
function buildCourtApplicationDraftText(t, kind = 'haziri', customReason = '') {
  const courtName = (t && t.court) ? t.court : 'मुख्य न्यायिक मजिस्ट्रेट (CJM), मुज़फ्फरनगर';
  const caseNo = (t && t.caseNo) ? t.caseNo : '__________/2026';
  const title = (t && t.title) ? t.title : 'राज्य बनाम __________';
  const sec = (t && t.section) ? t.section : '__________';
  const ps = (t && t.policeStation) ? t.policeStation : 'जानसठ / मुज़फ्फरनगर';
  const cr = (t && t.crimeNo) ? t.crimeNo : '________';
  const client = (t && t.person) ? t.person : 'प्रार्थी / अभियुक्त';
  const todayHi = niceHindiFullDate(todayStr(0));
  const adv = settings.vcAdvName || 'Adv. Ankur S. Rajvardhan';
  const reason = customReason.trim() || 'आकस्मिक अस्वस्थता एवं अपरिहार्य पारिवारिक कारणों';

  if (kind === 'adjournment') {
    return `न्यायालय श्रीमान ${courtName}, मुज़फ्फरनगर (उ.प्र.)

मुकदमा संख्या: ${caseNo}
${title}
अंतर्गत धारा: ${sec}   |   थाना: ${ps}   |   अपराध सं.: ${cr}

विषय: स्थगन प्रार्थना पत्र (Adjournment Application)

महोदय,
सविनय निवेदन है कि उपरोक्त वाद माननीय न्यायालय के समक्ष आज दिनांक ${todayHi} को सुनवाई हेतु नियत है।

1. यह कि प्रार्थी / पक्षकार (${client}) अथवा उनके अधिवक्ता ${reason} के कारण आज माननीय न्यायालय में कार्यवाही पूर्ण करने में असमर्थ हैं।
2. यह कि उक्त स्थगन सद्भावपूर्वक न्यायहित में माँगा जा रहा है, किसी प्रकार का विलम्ब करने का आशय नहीं है।

अतः माननीय न्यायालय से विनम्र प्रार्थना है कि आज की सुनवाई स्थगित कर कोई अन्य अग्रिम तिथि नियत करने की कृपा करें।

दिनांक: ${todayHi}
प्रार्थी: ${client}
द्वारा अधिवक्ता: ${adv}
(राजवर्धन एंड एसोसिएट्स)`;
  }

  if (kind === 'nakal') {
    return `नकल सवाल / पत्रावली मुआयना पर्ची (CHAMBER SLIP)
राजवर्धन एंड एसोसिएट्स — जिला एवं सत्र न्यायालय, मुज़फ्फरनगर

• माननीय न्यायालय: ${courtName}
• मुकदमा संख्या / CNR: ${caseNo}
• मुकदमा शीर्षक: ${title}
• धारा: ${sec}   |   थाना: ${ps}   |   अपराध सं.: ${cr}
• पक्षकार: ${client}
• आगामी नियत तिथि: ${t ? niceHindiFullDate(t.date) : todayHi}
• आवश्यक प्रतिलिपि / कार्य: ${customReason.trim() || 'अंतिम आदेश पत्रक / बयान गवाह / चार्जशीट की प्रमाणित प्रतिलिपि'}

निर्देश: कृपया नकल सवाल / मुआयना तत्काल दाखिल करें।
— ${adv}`;
  }

  if (kind === 'notice') {
    const fSum = t ? getFeeSummaryForCase(t) : null;
    const feeTxt = (fSum && fSum.feeDue > 0) ? `\n• शेष बकाया फीस: ₹${fSum.feeDue.toLocaleString('en-IN')}` : '';
    return `अधिकृत चैंबर सूचना — राजवर्धन एंड एसोसिएट्स
दिनांक: ${todayHi}

पक्षकार: ${client}
मुकदमा: ${title} (${courtName})
मुकदमा सं.: ${caseNo}  |  धारा: ${sec}
आगामी नियत तिथि: ${t ? niceHindiFullDate(t.date) : todayHi}${feeTxt}

आपको सूचित किया जाता है कि उपरोक्त मुकदमे में आगामी नियत तिथि पर प्रातः 10:30 बजे मूल आधार कार्ड एवं संबंधित समस्त कागजात सहित चैंबर पर अनिवार्य रूप से उपस्थित हों।${customReason.trim() ? '\n\nविशेष निर्देश: ' + customReason.trim() : ''}

— कार्यालय: राजवर्धन एंड एसोसिएट्स
28, गुरु नानक मार्केट, मेन बाज़ार, जानसठ, जिला मुज़फ्फरनगर (उ.प्र.)`;
  }

  // Default: Haziri Mafi (Exemption Application u/s 355 BNSS / 317 CrPC)
  return `न्यायालय श्रीमान ${courtName}, मुज़फ्फरनगर (उ.प्र.)

मुकदमा संख्या: ${caseNo}
${title}
अंतर्गत धारा: ${sec}   |   थाना: ${ps}   |   अपराध सं.: ${cr}

विषय: प्रार्थना पत्र वास्ते माफी व्यक्तिगत उपस्थिति (अंतर्गत धारा 355 BNSS / 317 CrPC)

महोदय,
सविनय निवेदन है कि उपरोक्त वाद माननीय न्यायालय के समक्ष आज दिनांक ${todayHi} को नियत है।

1. यह कि प्रार्थी / अभियुक्त (${client}) ${reason} के कारण आज व्यक्तिगत रूप से माननीय न्यायालय में उपस्थित होने में असमर्थ है।
2. यह कि प्रार्थी की अनुपस्थिति जानबूझकर नहीं है तथा प्रार्थी अपनी पहचान (Identity) पर कोई आपत्ति नहीं करता है व अधिवक्ता के माध्यम से कार्यवाही संचालित किए जाने में उसे कोई आपत्ति नहीं है।

अतः माननीय न्यायालय से विनम्र प्रार्थना है कि आज दिनांक ${todayHi} के लिए प्रार्थी (${client}) की व्यक्तिगत उपस्थिति माफ (हाजिरी माफी) कर अधिवक्ता के माध्यम से उपस्थिति स्वीकार करने की कृपा करें।

दिनांक: ${todayHi}
प्रार्थी: ${client}
द्वारा अधिवक्ता: ${adv}
(राजवर्धन एंड एसोसिएट्स)`;
}

function openCourtDraftModal(caseId = null, defaultKind = 'haziri') {
  if (!requirePerm('view_cases')) return;
  hapticTap(10);
  const sel = document.getElementById('cdCaseSelect');
  const courtCases = tasks.filter(x => x.type === 'court');
  if (sel) {
    sel.innerHTML = (courtCases.length
      ? courtCases.map(c => `<option value="${c.id}" ${Number(caseId) === c.id ? 'selected' : ''}>${escapeHtml(c.title)}${c.court ? ' (' + escapeHtml(c.court) + ')' : ''}</option>`).join('')
      : '<option value="">-- सामान्य प्रारूप --</option>');
    if (caseId) sel.value = String(caseId);
  }
  const tSel = document.getElementById('cdTypeSelect');
  if (tSel) tSel.value = defaultKind || 'haziri';
  const rInp = document.getElementById('cdReasonInput');
  if (rInp) rInp.value = '';
  generateCourtDraftText();
  openModal('courtDraftModal');
}

function generateCourtDraftText() {
  const cid = Number(document.getElementById('cdCaseSelect')?.value || 0);
  const kind = document.getElementById('cdTypeSelect')?.value || 'haziri';
  const reason = document.getElementById('cdReasonInput')?.value || '';
  const t = tasks.find(x => x.id === cid) || null;
  const out = document.getElementById('cdDraftPaper');
  if (out) out.textContent = buildCourtApplicationDraftText(t, kind, reason);
}

function printCourtDraftPaper() {
  const txt = document.getElementById('cdDraftPaper')?.textContent || '';
  if (!txt) return;
  const w = window.open('', '_blank');
  if (!w) { window.print(); return; }
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Court Application — Rajvardhan & Associates</title><style>body{font-family:'Noto Sans Devanagari',serif;padding:28mm 22mm;font-size:15pt;line-height:1.9;white-space:pre-wrap;color:#000;}</style></head><body>${escapeHtml(txt)}</body></html>`);
  w.document.close();
  setTimeout(() => { w.print(); }, 250);
}

function shareMunshiCauseListWA() {
  if (!requirePerm('view_cases')) return;
  const today = todayStr(0), tmrw = todayStr(1);
  const buildCourtGrouped = (iso, label) => {
    const list = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === iso);
    if (!list.length) return `*${label} (${niceHindiFullDate(iso)}):* कोई पेशी नहीं\n`;
    const byCourt = {};
    list.forEach(c => { const k = (c.court || 'Other Court').trim(); (byCourt[k] = byCourt[k] || []).push(c); });
    let s = `*${label} (${niceHindiFullDate(iso)}) — कुल ${list.length} फाइलें:*\n`;
    Object.entries(byCourt).sort((a, b) => a[0].localeCompare(b[0])).forEach(([cn, arr]) => {
      s += `\n🏛 *${cn}* (${arr.length}):\n`;
      arr.forEach((c, i) => {
        s += `  ${i + 1}. ${c.caseNo ? `[${c.caseNo}] ` : ''}*${c.title}*${c.section ? ` (u/s ${c.section})` : ''}${c.stage ? ` — ${c.stage}` : ''}\n`;
      });
    });
    return s;
  };
  const full = `*📋 मुंशी / चैंबर कोर्ट-वार कोज़-लिस्ट*\n_राजवर्धन एंड एसोसिएट्स_\n\n` + buildCourtGrouped(today, 'आज की पेशी') + '\n━━━━━━━━━━━━━━━━\n\n' + buildCourtGrouped(tmrw, 'कल की पेशी');
  window.open(`https://wa.me/?text=${encodeURIComponent(full)}`, '_blank');
}

/* ==========================================================================
   ASR SMART JUNIOR — ENTERPRISE 3D + LIVE CLOUD ENGINE (v50.0 — SOVEREIGN CRYSTAL GLASS PRO + DIRECT PDF READER + SWIPE STATS DELETE + EXACT NAV + GEMINI 2.5 PRO AI)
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
const _CRITICAL_VAULT_KEYS = new Set(['sarthi_v3_tasks', 'asr_v5_fees', 'asr_v5_expenses', 'asr_v8_cashbook', 'asr_v27_associates', 'asr_v18_portfolios', 'asr_v28_perm_audit', 'sarthi_v3_settings', 'asr_v7_directory', 'asr_v25_trash', 'asr_v41_leads', 'asr_v43_promises']);
let _gdDirtySinceLastSync = false;

function storeSet(k, val) {
  const safeKey = getScopedStoreKey(k);
  memFallback[safeKey] = val;
  try { localStorage.setItem(safeKey, JSON.stringify(val)); } catch (e) {}
  if (_CRITICAL_VAULT_KEYS.has(k) && (!assocSession || assocSession.mode === 'independent')) {
    _gdDirtySinceLastSync = true;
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
      chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog, deletedStatsIds: [...deletedStatsIds], visitorLeads, feePromises, settings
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
    if (Array.isArray(snap.visitorLeads)) { visitorLeads = snap.visitorLeads; storeSet('asr_v41_leads', visitorLeads); }
    if (Array.isArray(snap.feePromises)) { feePromises = snap.feePromises; storeSet('asr_v43_promises', feePromises); }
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
  fontFamily: 'royal_serif',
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
const _v50FontMig = { yatra: 'royal_serif', eczar: 'tiro_court', modak: 'mukta_executive', amita: 'tiro_court', kalam: 'laila_regal', rajdhani: 'rajdhani_pro', rozha: 'rozha_imperial', gotu: 'gotu_palace', laila: 'laila_regal', khand: 'khand_swiss', poppins: 'noto_crystal' };
if (_v50FontMig[settings.fontFamily]) settings.fontFamily = _v50FontMig[settings.fontFamily];
if (!settings.fontFamily || !['royal_serif','tiro_court','rozha_imperial','mukta_executive','hind_chambers','rajdhani_pro','gotu_palace','laila_regal','khand_swiss','noto_crystal'].includes(settings.fontFamily)) settings.fontFamily = 'royal_serif';
const _v51PtMig = {
  pure_white: 'supreme_emboss', pure_crystal: 'supreme_emboss',
  ivory_champagne: 'heritage_gold',
  ice_sky: 'minimal_swiss', sapphire_mist: 'minimal_swiss',
  mint_pearl: 'chambers_emerald', emerald_glass: 'chambers_emerald',
  rose_blush: 'executive_charcoal', rose_alabaster: 'executive_charcoal'
};
if (_v51PtMig[settings.parchiTheme]) settings.parchiTheme = _v51PtMig[settings.parchiTheme];
if (!settings.parchiTheme || !['supreme_emboss','executive_charcoal','heritage_gold','chambers_emerald','minimal_swiss'].includes(settings.parchiTheme)) settings.parchiTheme = 'supreme_emboss';
const _v51PfMig = { royal_judicial: 'judicial_serif', heritage_serif: 'gazette_classic', palace_silk: 'formal_devanagari', soft_pearl: 'formal_devanagari', apple_crystal: 'executive_sans', swiss_exec: 'precision_pro' };
if (_v51PfMig[settings.parchiFont]) settings.parchiFont = _v51PfMig[settings.parchiFont];
if (!settings.parchiFont || !['judicial_serif','gazette_classic','formal_devanagari','executive_sans','precision_pro'].includes(settings.parchiFont)) settings.parchiFont = 'judicial_serif';
if (!settings.parchiQuality || !['hd','4k','8k'].includes(settings.parchiQuality)) settings.parchiQuality = 'hd';
if (typeof settings.smartTyping !== 'boolean') settings.smartTyping = true;
if (typeof settings.waWebhookUrl !== 'string') settings.waWebhookUrl = '';
if (!settings.aiDepth || !['fast','pro'].includes(settings.aiDepth)) settings.aiDepth = 'pro';
if (!settings.landConfig || typeof settings.landConfig !== 'object') settings.landConfig = { kacchaSqm: 843.09, kacchaInputVal: 843.09, kacchaInputUnit: 'sqm', puccaRatio: 3, biswaPerBigha: 20, biswansiPerBiswa: 20, gathaInches: 99 };
if (!settings.landConfig.biswansiPerBiswa) settings.landConfig.biswansiPerBiswa = 20;
if (!settings.landConfig.gathaInches) settings.landConfig.gathaInches = 99;
if (!settings.visibleModules || typeof settings.visibleModules !== 'object') settings.visibleModules = {
  safety_heartbeat: true, incomplete_scanner: true,
  visitor_leads: true, victory_board: true, daily_habits: true, chamber_tools: true
};
if (typeof settings.eveningHoldEnabled !== 'boolean') settings.eveningHoldEnabled = true;
if (!settings.eveningHoldTime) settings.eveningHoldTime = '18:00';
if (typeof settings.eveningHoldClosedDate !== 'string') settings.eveningHoldClosedDate = '';
if (!settings.reconciledDates || typeof settings.reconciledDates !== 'object') settings.reconciledDates = {};
if (typeof settings.eveningHoldSnoozeUntil !== 'number') settings.eveningHoldSnoozeUntil = 0;
if (typeof settings.reconcileStartDate !== 'string' || !settings.reconcileStartDate) {
  const _d0 = new Date();
  settings.reconcileStartDate = `${_d0.getFullYear()}-${String(_d0.getMonth() + 1).padStart(2, '0')}-${String(_d0.getDate()).padStart(2, '0')}`;
}
if (typeof settings.gdScriptUrl !== 'string') settings.gdScriptUrl = '';
if (typeof settings.gdFolderUrl !== 'string') settings.gdFolderUrl = '';
if (typeof settings.lastDriveBackupAt !== 'string') settings.lastDriveBackupAt = '';
if (typeof settings.lastJsonBackupAt !== 'string') settings.lastJsonBackupAt = '';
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
let deletedStatsIds = new Set(storeGet('asr_v50_deleted_stats', []));
let selectedStatsIds = new Set();
let statsSelectMode = false;
let visitorLeads = storeGet('asr_v41_leads', []);
let feePromises = storeGet('asr_v43_promises', []);
let _eihTargetDate = '';
let _eihActiveTab = 'kharcha_in';
let _caPeriod = 'today';
let _ccdPeriodStart = '';
let _ccdPeriodEnd = '';
let _ccdPeriodLabel = '';
let _moneyActionLockMs = 0;
let _eihPromRemMode = 'next_hearing';
let _eihTargetTotal = 0;
let _eihSessionEntries = [];
let _eihSnoozeTimer = null;
let _eihManualOpen = false;
let _activeCaseLedgerId = null;
let _activeCaseLedgerSummaryText = '';
let _qmeCtx = null;
let _activeProcCaseId = null;
let _editingProcHistIdx = -1;
let _ccdFilter = 'all';
let _landSubMode = 'area';
let _lastCourtFeeSummaryText = '';
storeSet('sarthi_v3_settings', settings);

// ==================== HOISTED GLOBAL STATE & STATIC TABLES (ZERO-TDZ v42) ====================
let editingAssocMode = 'independent';
let editingAssocLicenseType = 'trial30';
let _flushingIndepQ = false;
let _hydratedIndepAssocId = '';
let _pcvRecognition = null;
let _pcvListening = false;
let _pcvParsedObj = null;
let _incScannerShowAll = false;
let _lastLandSummaryText = '';
let _showAllLeads = false;

const FEATURE_HELP_HINDI = {
  home_cases: {
    title: '📋 आज की पेशियाँ व कॉम्पैक्ट टेबल',
    what: 'आपके सभी मुकदमे तारीख के बढ़ते क्रम में एक ही जगह साफ़ टेबल में दिखते हैं — हर तारीख का हल्का अलग रंग होता है और BNS/BNSS के साथ पुरानी IPC/CrPC धारा अपने आप दिखती है।',
    steps: [
      'ऊपर "आज की पेशी", "सभी सक्रिय केस" या "तारीख बाकी" बटन से तुरंत सूची बदलें।',
      'किसी भी केस लाइन पर टैप करें — केवल उसी मुकदमे का पूरा विवरण, फीस, गवाह, ड्राफ्ट और बटन खुलेंगे।',
      'दाईं ओर 🎫 आइकन दबाते ही सीधे उस केस की क्रिस्टल ग्लास पेशी पर्ची खुल जाएगी।'
    ]
  },
  safety_heartbeat: {
    title: '🛡 3-लेयर डेटा सुरक्षा हार्टबीट पट्टी',
    what: 'यह पट्टी आपको हमेशा लाइव दिखाती है कि आपका कीमती चैंबर डेटा कितने स्तरों (Google Drive/Cloud + Local Safety Vault + Offline JSON) पर सुरक्षित है ताकि किसी भी कीमत पर 1 भी केस न खोए।',
    steps: [
      'हरा निशान मतलब आपका डेटा सुरक्षित है; पीला निशान दिखने पर "☁ Drive सेव" दबाएँ।',
      '"📖 सुरक्षा व रिस्टोर गाइड" दबाकर 1 मिनट में अपना Google Drive ऑटो-बैकअप जोड़ें।',
      'एक बार Google Drive लिंक जुड़ने के बाद, ऐप बंद करते ही बैकअप अपने आप आपके Drive में सेव होगा।'
    ]
  },
  post_court_voice: {
    title: '🎙 पोस्ट-कोर्ट 30-सेकंड वॉइस अपडेट',
    what: 'कोर्ट से बाहर निकलते ही बिना टाइप किए सिर्फ़ बोलकर आप किसी केस की अगली तारीख, आज का आदेश सारांश और प्राप्त खर्चा/फीस — तीनों एक साथ अपडेट कर सकते हैं।',
    steps: [
      'बड़ा नीला माइक बटन दबाएँ और साफ़ बोलें — जैसे: "रामलाल वाले में अगली तारीख 18 लगी, गवाह नहीं आया, 300 खर्चा मिला"।',
      'ऐप खुद मुकदमा, तारीख, आदेश और राशि पहचानकर नीचे प्रीव्यू दिखाएगा।',
      'सही होने पर "✔ सब कुछ 1 क्लिक में अपडेट करें" दबाएँ — तारीख, खर्चा और पेशी पर्ची सब एक साथ अपडेट!'
    ]
  },
  incomplete_scanner: {
    title: '🔍 अधूरी फाइल और गायब विवरण स्कैनर',
    what: 'यह स्मार्ट स्कैनर आपके सभी सक्रिय मुकदमों को खुद चेक करके बताता है कि किस केस में CNR/केस नंबर, FIR/अपराध संख्या, थाना, चार्जशीट/दस्तावेज़ या मुवक्किल का WhatsApp नंबर अभी तक भरा नहीं गया है।',
    steps: [
      'हर अधूरे केस के नीचे लाल टैग में दिखेगा कि ठीक कौन-सी जानकारी छूटी हुई है।',
      'उसी लाइन के सामने "Edit" दबाकर तुरंत केस नंबर/थाना/WhatsApp भरें या "📁 Files" से चार्जशीट/आदेश की फोटो जोड़ें।',
      'जैसे-जैसे विवरण भरते जाएँगे, केस खुद इस सूची से हटकर 100% पूर्ण हो जाएगा।'
    ]
  },
  revenue_calc: {
    title: '📏 राजस्व भूमि (कच्चा बीघा / हेक्टेयर) व कोर्ट फीस कैलकुलेटर',
    what: 'खतौनी के हेक्टेयर या स्थानीय कच्चा/पक्का बीघा को 1 सेकंड में हर इकाई (बीघा, बिस्वा, बिस्वांसी, एकड़, वर्ग मीटर, वर्ग गज, वर्ग फुट, एयर, डिसमिल) में बदलता है और वाद मूल्यांकन पर यूपी कोर्ट फीस व स्टाम्प का अनुमान देता है।',
    steps: [
      'सबसे पहले ऊपर "⚙ कच्चा बीघा सेट" दबाकर अपने जिले का 1 कच्चा बीघा (वर्ग मीटर, वर्ग गज या वर्ग फुट में) एक बार फीड करके सेव कर लें।',
      'अब कोई भी संख्या डालें और उसकी इकाई चुनें — नीचे सभी इकाइयों का सटीक विश्लेषण और बीघा-बिस्वा-बिस्वांसी विवरण एक साथ दिखेगा।',
      'दूसरे टैब "⚖️ कोर्ट फीस व स्टाम्प" में वाद मूल्यांकन (₹) डालकर यूपी कोर्ट फीस और महिला/पुरुष बैनामा स्टाम्प तुरंत निकालें।'
    ]
  },
  visitor_leads: {
    title: '🤝 नए परामर्श (विज़िटर इनटेक) लीड बॉक्स',
    what: 'चैंबर पर जो नए लोग केवल कानूनी सलाह लेने आते हैं (जिनका अभी केस दर्ज नहीं हुआ), उनका नाम, मोबाइल, समस्या, परामर्श शुल्क और फॉलो-अप तारीख सहेजता है ताकि कोई संभावित मुवक्किल न छूटे।',
    steps: [
      'आगंतुक का नाम, नंबर, समस्या, परामर्श शुल्क (₹) व अगली बात की तारीख भरकर "+ परामर्श लीड सेव करें" दबाएँ।',
      'यदि आपने परामर्श शुल्क भरा है, तो वह अपने आप चैंबर कैशबुक में भी जुड़ जाएगा।',
      'जब वही व्यक्ति केस दायर कराने आए, तो "⚖️ केस में बदलें" दबाते ही उसका पूरा विवरण सीधे Add Case फॉर्म में भर जाएगा।'
    ]
  },
  victory_board: {
    title: '🏆 डिस्पोज़ल व जीत का गौरव बोर्ड',
    what: 'आपके चैंबर की उपलब्धियों का प्रेरणादायक डैशबोर्ड — दिखाता है कि इस वर्ष और कुल मिलाकर कितने मुकदमों में दोषमुक्ति (Acquittal), डिक्री/स्वीकृति, समझौता या निरस्तीकरण हासिल हुआ।',
    steps: [
      'जब भी कोई मुकदमा समाप्त या निस्तारित हो, उस केस में "⚖️ Dispose" बटन दबाकर परिणाम (दोषमुक्त / डिक्री / समझौता आदि) दर्ज करें।',
      'यह बोर्ड अपने आप ताज़ा आंकड़े और सफलता दर (%) अपडेट कर देगा।',
      '"सभी देखें" दबाकर आप सभी निस्तारित मुकदमों की सूची कभी भी खोल सकते हैं।'
    ]
  },
  evening_hold: {
    title: '📒 दैनिक आय-व्यय, टोटल मिलान व बकाया आश्वासन (Evening Closing)',
    what: 'शाम के तय समय पर (या पिछले दिन का हिसाब छूटने पर अगली सुबह) यह पेशेवर मिलान डेस्क खुलती है — जहाँ आप कुल प्राप्त राशि का सटीक मिलान (जैसे ₹5,000 = 2000 + 1000 + 2000), आज का खर्चा और मुवक्किलों का बकाया भुगतान आश्वासन (Fee Promise) एक ही जगह दर्ज कर सकते हैं।',
    steps: [
      'ड्रॉपडाउन में आज की पेशी वाले मुकदमे सबसे ऊपर दिखते हैं और ऊपर सर्च बार से कोई भी केस 1 सेकंड में मिल जाता है।',
      'ज़रूरी काम होने पर "⏳ 10 मिनट पॉज" दबाकर ऐप तुरंत चालू करें — 10 मिनट बाद ऐप फिर याद दिलाएगा।',
      'मिलान पूरा होते ही स्क्रीन सुगमता से बंद हो जाती है और हर केस का हिसाब सीधे केस के "📒 केस हिसाब" व AI चैट में हमेशा उपलब्ध रहता है।'
    ]
  },
  gdrive_backup: {
    title: '🛡 Google Drive ऑटो-बैकअप व 1-क्लिक रिस्टोर',
    what: 'आपका पूरा चैंबर डेटा (केस, फीस, खर्चा, लीड्स, डायरेक्टरी) हर बार ऐप बंद या मिनिमाइज़ करते ही अपने आप आपके अपने Google Drive में सेव हो जाता है — किसी भी कीमत पर डेटा खोने का डर 0%!',
    steps: [
      '"📖 पूरा सेटअप व रिस्टोर गाइड" दबाएँ और 1 मिनट में अपना निजी Google Drive Web App लिंक जोड़ें।',
      'इसके बाद जब भी आप ऐप बंद करेंगे, बैकअप अपने आप Drive के ASR_Chamber_Backups फ़ोल्डर में सेव हो जाएगा।',
      'नया फोन लेने या डेटा मिटने पर सिर्फ़ "⬇ Drive से डेटा रिस्टोर करें" दबाएँ — सारा डेटा 5 सेकंड में वापस आ जाएगा।'
    ]
  },
  peshi_parchi: {
    title: '💎 8K 3D इम्बोस क्रिस्टल कांच पेशी पर्ची स्टूडियो',
    what: '5 अल्ट्रा-लग्ज़री लाइट क्रिस्टल कांच थीम्स, 6 स्पेशल आकर्षक फॉंट्स, 100% राउंडेड कोने और 3D इम्बोस इफ़ेक्ट के साथ 8K (4320×5760) क्वालिटी में डिजिटल हस्ताक्षरित पेशी पर्ची बनाती है।',
    steps: [
      'ऊपर 5 लाइट कांच थीम (डायमंड, शाही पर्ल गोल्ड, गुलाब क्वार्ट्ज़, एमरल्ड मिंट, लैवेंडर ओपल) और 6 स्पेशल फॉंट्स में से अपनी पसंद चुनें।',
      '8K मास्टर (4320×5760) या 4K अल्ट्रा-फास्ट चुनकर हर क्लाइंट के अलग टैब से सीधे WhatsApp भेजें।',
      'WhatsApp पर 0% पिक्सेल लॉस हेतु सेंड स्क्रीन पर ऊपर "HD" टैप करें या "💎 8K PNG सेव" करके Document रूप में भेजें।'
    ]
  },
  bare_acts: {
    title: '📖 ऑथराइज्ड Bare Acts व नियमावली (Direct PDF)',
    what: 'यहाँ BNS, BNSS, BSA, IPC, CrPC, CPC, UP राजस्व संहिता सहित 18 प्रमुख अधिनियमों के सीधे सरकारी PDF और उनकी संबंधित नियमावली (Rules) एक ही जगह मिलते हैं।',
    steps: [
      '"📖 सीधे एक्ट PDF खोलें" दबाते ही सरकारी PDF बिना Google Search के सीधे ऐप के अंदर खुल जाएगा।',
      'संबंधित नियमों के लिए "📜 नियमावली (Rules)" बटन दबाएँ।',
      'कोर्ट में बिना इंटरनेट पढ़ने हेतु एक बार "Save Offline" से PDF फोन में सुरक्षित कर लें।'
    ]
  },
  themes_fonts: {
    title: '🎨 5 ग्लास थीम व 10 डिज़ाइनर फॉंट',
    what: 'आप पूरे ऐप, पेशी पर्ची और क्लाइंट पोर्टल का रंग-रूप और फॉंट स्टाइल 1 टैप में बदल सकते हैं — हर फॉंट बिल्कुल अलग व्यक्तित्व (टेक, शाही कोर्ट, हस्तलिखित, सुलेख, मैगज़ीन) देता है।',
    steps: [
      'ऊपर 5 लाइट क्रिस्टल थीम्स में से अपनी पसंदीदा थीम चुनें।',
      'नीचे 10 बिल्कुल अलग डिज़ाइनर फॉंट्स पर टैप करके तुरंत लाइव बदलाव देखें।',
      'चुना हुआ फॉंट आपकी नई पेशी पर्ची और क्लाइंट पोर्टल पर भी अपने आप लागू हो जाएगा।'
    ]
  },
  stats_4sec: {
    title: '📊 Statistics',
    what: 'प्रमुख अधिवक्ता, चैंबर के सहयोगी अधिवक्ता, स्वतंत्र चैंबर अधिवक्ता और सभी क्लाइंट्स — चारों की पूरी गतिविधि तारीख, दिन, समय और केस नाम सहित अलग-अलग सेक्शन में स्थायी सुरक्षित रहती है।',
    steps: [
      'सहयोगी (चैंबर) या स्वतंत्र अधिवक्ता सेक्शन में ऊपर दिए ड्रॉपडाउन मेनू से "सभी एक साथ" या किसी 1 विशेष अधिवक्ता की पूरी रिपोर्ट देखें।',
      'हर एंट्री में केस नाम, क्या जोड़ा/एडिट/हटाया और सटीक समय दिखेगा।',
      'पूरी रिपोर्ट एक्सेल में पाने के लिए ऊपर "⬇ CSV" बटन दबाएँ।'
    ]
  },
  cases_diary: {
    title: '⚖️ Cases & Advocate Diary',
    what: 'आपके सभी सक्रिय, तारीख-बाकी, निस्तारित (Disposed) और पूर्ण मुकदमों का संपूर्ण डिजिटल रजिस्टर।',
    steps: [
      'खोज बॉक्स में सिर्फ़ 1 अक्षर, केस नंबर या धारा लिखें — मिलता केस तुरंत सबसे ऊपर आ जाएगा।',
      '"टेबल" या "कार्ड" व्यू बदलकर अपनी सुविधा से देखें और "+ Add Case" या "Bulk OCR" से नए केस जोड़ें।'
    ]
  },
  fees_accounts: {
    title: '📊 चैंबर CA अकाउंट्स, खर्चा प्राप्ति (दैनिक आय) व व्यय खाता',
    what: 'मुवक्किल से वसूला गया खर्चा (हाजिरी माफी, नकल, ड्राफ्टिंग) + फीस + अन्य आय = आपकी कुल चैंबर आय, और दफ़्तर व्यय अलग घटकर सटीक शुद्ध बचत (Net Cash) दिखाता है।',
    steps: [
      'ऊपर 6 बटन से आज, 7 दिन, इस माह, माह-वार टेबल, भारतीय वित्तीय वर्ष (1 अप्रैल–31 मार्च) या संपूर्ण हिसाब 1 क्लिक में देखें।',
      'किसी भी कार्ड या महीने की पंक्ति पर टैप करें — उस अवधि की हर प्रविष्टि तुरंत खुलेगी और एडिट/डिलीट तुरंत लाइव अपडेट होगी।',
      '"⬇ CSV" दबाकर चुनी हुई अवधि या पूरे वित्तीय वर्ष की एक्सेल शीट सीधे डाउनलोड करें।'
    ]
  },
  chamber_tools: {
    title: '🧰 चैंबर टूल्स (ड्राफ्ट, 3D कार्ड, मुंशी कोज़-लिस्ट व AI)',
    what: 'रोज़ की वकालत के सभी विशेष औज़ार एक ही जगह — 1-टैप हाजिरी माफी/स्थगन ड्राफ्ट, 3D फ्लिप विज़िटिंग कार्ड, मल्टी-केस पोर्टल, 30-दिन रिसाइकल बिन और सुपर-AI जूनियर।',
    steps: [
      '"📜 कोर्ट ड्राफ्ट" से किसी भी केस की हाजिरी माफी या स्थगन अर्जी 2 सेकंड में प्रिंट-रेडी बनाएँ।',
      '"📋 मुंशी कोज़-लिस्ट" से आज व कल के कोर्ट-वार केस 1 क्लिक में मुंशी को WhatsApp करें।'
    ]
  },
  assoc_mgr: {
    title: '👥 सहयोगी व स्वतंत्र चैंबर प्रबंधन (50+ Advocates)',
    what: 'आप 50+ अधिवक्ताओं को उनका अपना 100% निजी स्वतंत्र चैंबर (केवल आपके Kill-Switch व स्टैट्स नियंत्रण के साथ) या अपने चैंबर के सहयोगी (26 अधिकार चुनकर) के रूप में जोड़ सकते हैं।',
    steps: [
      '"+ नया सहयोगी" दबाकर नाम लिखें, स्वतंत्र चैंबर या चैंबर सहयोगी चुनें और 30-दिन ट्रायल या अनलिमिटेड चुनें।',
      'सेव करते ही WhatsApp इंस्टॉल लिंक तैयार हो जाएगा।',
      'जब चाहें 1 क्लिक में किसी का भी लाइसेंस बंद (Kill-Switch) या पुनः चालू करें।'
    ]
  }
};

const GOOGLE_DRIVE_APPS_SCRIPT_CODE = `// ASR Smart Junior v50 — Error-Free Personal Google Drive Auto-Backup, Live Ping & 1-Click Restore
// Steps: script.google.com -> New Project -> Paste -> Deploy -> New deployment -> Web app
// Execute as: Me (स्वयं) | Who has access: Anyone (कोई भी) -> Deploy -> Copy /exec URL
function getBackupFolder_() {
  var name = 'ASR_Chamber_Backups';
  var it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}
function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var folder = getBackupFolder_();
    var latestName = 'ASR_Chamber_Latest_Backup.json';
    var files = folder.getFilesByName(latestName);
    if (files.hasNext()) { files.next().setContent(raw); }
    else { folder.createFile(latestName, raw, MimeType.PLAIN_TEXT); }
    var dStr = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
    var dailyName = 'ASR_Backup_' + dStr + '.json';
    var dFiles = folder.getFilesByName(dailyName);
    if (dFiles.hasNext()) { dFiles.next().setContent(raw); }
    else { folder.createFile(dailyName, raw, MimeType.PLAIN_TEXT); }
    return jsonOut_({ ok: true, savedAt: new Date().toISOString(), folderUrl: folder.getUrl(), sizeBytes: raw.length });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : 'restore';
    var folder = getBackupFolder_();
    var files = folder.getFilesByName('ASR_Chamber_Latest_Backup.json');
    if (action === 'ping') {
      var hasB = files.hasNext();
      var latestF = hasB ? files.next() : null;
      var cnt = 0; var allIt = folder.getFiles(); while (allIt.hasNext()) { allIt.next(); cnt++; }
      return jsonOut_({
        ok: true,
        connected: true,
        folderName: folder.getName(),
        folderUrl: folder.getUrl(),
        hasBackup: hasB,
        latestUpdated: latestF ? latestF.getLastUpdated().toISOString() : '',
        latestSize: latestF ? latestF.getSize() : 0,
        filesCount: cnt
      });
    }
    if (!files.hasNext()) return jsonOut_({ ok: false, error: 'Google Drive में अभी कोई बैकअप फाइल सेव नहीं हुई है। पहले "Drive में बैकअप लें" दबाएँ।' });
    return ContentService.createTextOutput(files.next().getBlob().getDataAsString()).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}`;

let statsActorFilter = 'all', statsCategoryFilter = 'all';
let assocSseSource = null, principalAssocSseList = [];
let editingAssocId = null, sharingAssocId = null, assocCloudParams = null, assocPinUnlocked = false;
let assocActionLastTsMap = storeGet('asr_v27_assoc_ts', {});
let ntfyLastTsMap = storeGet('asr_v18_ntfy_ts', {});
let homeCaseScope = 'today';
let diaryViewMode = storeGet('asr_v41_diary_view', 'table');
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
  {
    id: 'bns_2023', cat: 'criminal',
    en: 'Bharatiya Nyaya Sanhita (BNS), 2023', hi: 'भारतीय न्याय संहिता, 2023 (Act No. 45 of 2023)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf',
    altPdfUrl: 'https://www.mha.gov.in/sites/default/files/250883_english_01042024.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/20062',
    ikUrl: 'https://indiankanoon.org/search/?formInput=Bharatiya+Nyaya+Sanhita+2023',
    rulesName: 'BNS Official Gazette Notification (MHA)',
    rulesUrl: 'https://www.mha.gov.in/sites/default/files/250883_english_01042024.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/20062'
  },
  {
    id: 'bnss_2023', cat: 'criminal',
    en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023', hi: 'भारतीय नागरिक सुरक्षा संहिता, 2023 (Act No. 46 of 2023)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/20099/3/aa2023-46.pdf',
    altPdfUrl: 'https://www.mha.gov.in/sites/default/files/250884_2_english_01042024.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
    ikUrl: 'https://indiankanoon.org/search/?formInput=Bharatiya+Nagarik+Suraksha+Sanhita+2023',
    rulesName: 'General Rules (Criminal), Allahabad High Court',
    rulesUrl: 'https://www.allahabadhighcourt.in/rules/GeneralRulesCriminal.pdf',
    altRulesUrl: 'https://www.allahabadhighcourt.in/rules/rules.html'
  },
  {
    id: 'bsa_2023', cat: 'criminal',
    en: 'Bharatiya Sakshya Adhiniyam (BSA), 2023', hi: 'भारतीय साक्ष्य अधिनियम, 2023 (Act No. 47 of 2023)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/20063/1/aa2023-47.pdf',
    altPdfUrl: 'https://www.mha.gov.in/sites/default/files/250882_english_01042024.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/20063',
    ikUrl: 'https://indiankanoon.org/search/?formInput=Bharatiya+Sakshya+Adhiniyam+2023',
    rulesName: 'BSA Schedule & Sec. 63(4) Certificate (Official Gazette)',
    rulesUrl: 'https://www.mha.gov.in/sites/default/files/250882_english_01042024.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/20063'
  },
  {
    id: 'ipc_1860', cat: 'criminal',
    en: 'Indian Penal Code (IPC), 1860', hi: 'भारतीय दंड संहिता, 1860 (Act No. 45 of 1860)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2263/1/A1860-45.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1860-45.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2263',
    ikUrl: 'https://indiankanoon.org/doc/1569253/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'crpc_1973', cat: 'criminal',
    en: 'Code of Criminal Procedure (CrPC), 1973', hi: 'दंड प्रक्रिया संहिता, 1973 (Act No. 2 of 1974)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/16225/1/a1974-02.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure%2C_1973.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/16225',
    ikUrl: 'https://indiankanoon.org/doc/445276/',
    rulesName: 'General Rules (Criminal), Allahabad High Court',
    rulesUrl: 'https://www.allahabadhighcourt.in/rules/GeneralRulesCriminal.pdf',
    altRulesUrl: 'https://www.allahabadhighcourt.in/rules/rules.html'
  },
  {
    id: 'iea_1872', cat: 'criminal',
    en: 'Indian Evidence Act, 1872', hi: 'भारतीय साक्ष्य अधिनियम, 1872 (Act No. 1 of 1872)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/15351/1/iea_1872.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2188/1/A1872-01.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2188',
    ikUrl: 'https://indiankanoon.org/doc/1953529/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'cpc_1908', cat: 'civil',
    en: 'Code of Civil Procedure (CPC), 1908', hi: 'सिविल प्रक्रिया संहिता, 1908 (Act No. 5 of 1908)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2191/1/A1908-05.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/13813/1/the_code_of_civil_procedure%2C_1908.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2191',
    ikUrl: 'https://indiankanoon.org/doc/161831507/',
    rulesName: 'General Rules (Civil), Allahabad High Court (नियमावली)',
    rulesUrl: 'https://www.allahabadhighcourt.in/rules/GeneralRulesCivil.pdf',
    altRulesUrl: 'https://www.allahabadhighcourt.in/rules/rules.html'
  },
  {
    id: 'tpa_1882', cat: 'civil',
    en: 'Transfer of Property Act (TPA), 1882', hi: 'संपत्ति अंतरण अधिनियम, 1882',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2338/1/A1882-04.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1882-04.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2338',
    ikUrl: 'https://indiankanoon.org/doc/515323/',
    rulesName: 'Registration Act, 1908 (संबंधित पंजीकरण अधिनियम)',
    rulesUrl: 'https://www.indiacode.nic.in/bitstream/123456789/15937/1/the_registration_act%2C1908.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/15937'
  },
  {
    id: 'sra_1963', cat: 'civil',
    en: 'Specific Relief Act (SRA), 1963', hi: 'विनिर्दिष्ट अनुतोष अधिनियम, 1963',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1583/1/A1963-47.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1963-47.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1583',
    ikUrl: 'https://indiankanoon.org/doc/1671917/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'ica_1872', cat: 'civil',
    en: 'Indian Contract Act, 1872', hi: 'भारतीय संविदा अधिनियम, 1872',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1872-09.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2187',
    ikUrl: 'https://indiankanoon.org/doc/171398/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'lim_1963', cat: 'civil',
    en: 'Limitation Act, 1963', hi: 'परिसीमा अधिनियम, 1963 (अनुसूची सहित)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1565/1/a1963-36.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1963-36.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1565',
    ikUrl: 'https://indiankanoon.org/doc/1317393/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'hma_1955', cat: 'civil',
    en: 'Hindu Marriage Act, 1955', hi: 'हिंदू विवाह अधिनियम, 1955',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1560/1/A1955-25.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1955-25.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1560',
    ikUrl: 'https://indiankanoon.org/doc/590166/',
    rulesName: 'Family Courts Act, 1984 (कुटुंब न्यायालय अधिनियम)',
    rulesUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1832/1/A1984-66.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/1832'
  },
  {
    id: 'ni_1881', cat: 'special',
    en: 'Negotiable Instruments Act, 1881', hi: 'परक्राम्य लिखत अधिनियम, 1881 (धारा 138 चेक बाउंस)',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2189/1/A1881-26.pdf',
    altPdfUrl: 'https://legislative.gov.in/sites/default/files/A1881-26.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2189',
    ikUrl: 'https://indiankanoon.org/doc/1132672/',
    rulesName: '', rulesUrl: ''
  },
  {
    id: 'ndps_1985', cat: 'special',
    en: 'NDPS Act, 1985', hi: 'स्वापक औषधि एवं मनःप्रभावी पदार्थ अधिनियम, 1985',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/18974/1/narcotic-drugs-and-psychotropic-substances-act-1985.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1791/1/A1985-61.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1791',
    ikUrl: 'https://indiankanoon.org/doc/1727139/',
    rulesName: 'NDPS (Seizure, Storage, Sampling & Disposal) Rules, 2022',
    rulesUrl: 'https://dor.gov.in/sites/default/files/NDPS%20%28Seizure%2C%20Storage%2C%20Sampling%20and%20Disposal%29%20Rules%2C%202022.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/1791'
  },
  {
    id: 'arms_1959', cat: 'special',
    en: 'Arms Act, 1959', hi: 'आयुध अधिनियम, 1959',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/10486/1/arms_act_1959.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1398/1/A1959-54.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1398',
    ikUrl: 'https://indiankanoon.org/doc/1934415/',
    rulesName: 'Arms Rules, 2016 (आयुध नियमावली, 2016)',
    rulesUrl: 'https://www.mha.gov.in/sites/default/files/ArmsRules2016_0.pdf',
    altRulesUrl: 'https://www.indiacode.nic.in/handle/123456789/1398'
  },
  {
    id: 'dv_2005', cat: 'special',
    en: 'Domestic Violence Act, 2005', hi: 'घरेलू हिंसा से महिला संरक्षण अधिनियम, 2005',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/15436/1/protection_of_women_from_domestic_violence_act%2C_2005.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/2021/1/A2005-43.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/2021',
    ikUrl: 'https://indiankanoon.org/doc/542601/',
    rulesName: 'PWDV Rules, 2006 (घरेलू हिंसा संरक्षण नियमावली, 2006)',
    rulesUrl: 'https://www.indiacode.nic.in/bitstream/123456789/15436/1/protection_of_women_from_domestic_violence_act%2C_2005.pdf',
    altRulesUrl: 'https://indiankanoon.org/search/?formInput=Protection+of+Women+from+Domestic+Violence+Rules+2006'
  },
  {
    id: 'mv_1988', cat: 'special',
    en: 'Motor Vehicles Act, 1988', hi: 'मोटर यान अधिनियम, 1988',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/9460/1/a1988-59.pdf',
    altPdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/1798/1/A1988-59.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/1798',
    ikUrl: 'https://indiankanoon.org/doc/785258/',
    rulesName: 'Central Motor Vehicles Rules, 1989 (केंद्रीय मोटर यान नियमावली)',
    rulesUrl: 'https://parivahan.gov.in/parivahan/sites/default/files/NOTIFICATION%26ADVISORY/CMVR%201989.pdf',
    altRulesUrl: 'https://indiankanoon.org/search/?formInput=Central+Motor+Vehicles+Rules+1989'
  },
  {
    id: 'uprc_2006', cat: 'special',
    en: 'UP Revenue Code, 2006', hi: 'उत्तर प्रदेश राजस्व संहिता, 2006',
    pdfUrl: 'https://www.indiacode.nic.in/bitstream/123456789/19244/1/up_revenue_code_2006.pdf',
    altPdfUrl: 'https://bor.up.nic.in/pdfs/UP_Revenue_Code_2006.pdf',
    indiaCodeUrl: 'https://www.indiacode.nic.in/handle/123456789/19244',
    ikUrl: 'https://indiankanoon.org/search/?formInput=Uttar+Pradesh+Revenue+Code+2006',
    rulesName: 'UP Revenue Code Rules, 2016 (उ.प्र. राजस्व संहिता नियमावली, 2016)',
    rulesUrl: 'https://bor.up.nic.in/pdfs/UP_Revenue_Code_Rules_2016.pdf',
    altRulesUrl: 'https://indiankanoon.org/search/?formInput=Uttar+Pradesh+Revenue+Code+Rules+2016'
  }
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
  quantum:   { label: 'Classic Ivory — Chambers Standard', bar: '#E5E0FA' },
  arctic:    { label: 'Burgundy Tint — Senior Counsel', bar: '#FCE0EC' },
  champagne: { label: 'Sage Parchment — Judicial Ledger', bar: '#D5F5EA' },
  midnight:  { label: 'Courtroom Blue — High Court Edition', bar: '#D5E8FF' },
  nebula:    { label: 'Warm Sandstone — Legal Archive', bar: '#FDE5D4' }
};

const FONT_META = {
  royal_serif:     { label: 'Judicial Serif (न्यायालय मानक सेरिफ़)',      css: "'Noto Serif Devanagari', 'Cinzel', Georgia, serif",          head: "'Cinzel', 'Noto Serif Devanagari', serif",               canvas: "'Noto Serif Devanagari', 'Cinzel', serif" },
  tiro_court:      { label: 'Tiro Gazette (आधिकारिक गज़ट शैली)',         css: "'Tiro Devanagari Hindi', 'Playfair Display', Georgia, serif", head: "'Playfair Display', 'Tiro Devanagari Hindi', serif",     canvas: "'Tiro Devanagari Hindi', 'Playfair Display', serif" },
  rozha_imperial:  { label: 'High Court Classic (उच्च न्यायालय शीर्षक)',  css: "'Noto Serif Devanagari', 'Cormorant Garamond', serif",        head: "'Rozha One', 'Cormorant Garamond', serif",               canvas: "'Rozha One', 'Cormorant Garamond', serif" },
  mukta_executive: { label: 'Mukta Executive (आधुनिक स्पष्ट अक्षर)',      css: "'Mukta', 'Plus Jakarta Sans', sans-serif",                    head: "'Plus Jakarta Sans', 'Mukta', sans-serif",               canvas: "'Mukta', 'Plus Jakarta Sans', sans-serif" },
  hind_chambers:   { label: 'Hind Chambers (चैंबर प्रोफ़ेशनल)',           css: "'Hind', 'Sora', sans-serif",                                  head: "'Sora', 'Hind', sans-serif",                             canvas: "'Hind', 'Sora', sans-serif" },
  rajdhani_pro:    { label: 'Rajdhani Precision (सटीक ज्यामितीय शैली)',   css: "'Rajdhani', 'Noto Sans Devanagari', sans-serif",              head: "'Rajdhani', 'Noto Sans Devanagari', sans-serif",         canvas: "'Rajdhani', 'Noto Sans Devanagari', sans-serif" },
  gotu_palace:     { label: 'Gotu Formal (औपचारिक देवनागरी)',            css: "'Gotu', 'Cormorant Garamond', serif",                         head: "'Cormorant Garamond', 'Gotu', serif",                    canvas: "'Gotu', 'Cormorant Garamond', serif" },
  laila_regal:     { label: 'Laila Classic (क्लासिक दस्तावेज़ शैली)',     css: "'Laila', 'Lora', serif",                                      head: "'Lora', 'Laila', serif",                                 canvas: "'Laila', 'Lora', serif" },
  khand_swiss:     { label: 'Khand Condensed (स्पष्ट संक्षिप्त शीर्षक)',  css: "'Khand', 'Space Grotesk', sans-serif",                        head: "'Khand', 'Space Grotesk', sans-serif",                   canvas: "'Khand', 'Space Grotesk', sans-serif" },
  noto_crystal:    { label: 'Noto Standard (यूनिकोड मानक स्पष्ट)',        css: "'Noto Sans Devanagari', 'Poppins', sans-serif",               head: "'Poppins', 'Noto Sans Devanagari', sans-serif",          canvas: "'Noto Sans Devanagari', 'Poppins', sans-serif" }
};

// ==================== STRICT INDEPENDENT ADVOCATE WHITE-LABELING HELPERS ====================
function getActiveAdvName() {
  if (isIndependentChamber()) {
    const nm = (settings.vcAdvName || '').trim();
    if (nm && !/ankur\s*s\.?\s*rajvardhan/i.test(nm)) return nm;
    return (assocSession && assocSession.name) ? assocSession.name : 'Advocate';
  }
  return settings.vcAdvName || 'Adv. Ankur S. Rajvardhan';
}
function getActiveFirmEn() {
  if (isIndependentChamber()) {
    const bn = (settings.brandName || '').trim();
    if (bn && !/asr smart junior|rajvardhan/i.test(bn)) return bn;
    return `${getActiveAdvName()} Chambers`;
  }
  return 'Rajvardhan & Associates';
}
function getActiveFirmHi() {
  if (isIndependentChamber()) return getActiveFirmEn();
  return 'राजवर्धन एंड एसोसिएट्स';
}
function getActiveChamberAddrHi() {
  if (isIndependentChamber()) {
    const ad = (settings.vcAddr || '').trim();
    if (ad && !/District & Sessions Court, Muzaffarnagar & Jansath/i.test(ad)) return ad;
    return 'अधिवक्ता न्यायालय चैंबर';
  }
  const ad = (settings.vcAddr || '').trim();
  if (ad && !/District & Sessions Court, Muzaffarnagar & Jansath/i.test(ad)) return ad;
  return '28, गुरु नानक मार्केट, मेन बाज़ार, जानसठ, जिला मुज़फ्फरनगर (उत्तर प्रदेश)';
}
function getActiveChamberAddrEn() {
  if (isIndependentChamber()) {
    const ad = (settings.vcAddr || '').trim();
    if (ad && !/District & Sessions Court, Muzaffarnagar & Jansath/i.test(ad)) return ad;
    return 'Advocate Law Chamber';
  }
  return settings.vcAddr || 'District & Sessions Court, Muzaffarnagar & Jansath';
}
function getActiveFirmMonogram() {
  if (!isIndependentChamber()) return 'ASR';
  const words = getActiveFirmEn().replace(/^Adv\.?\s*/i, '').trim().split(/\s+/).filter(Boolean);
  return words.slice(0, 3).map(w => w[0].toUpperCase()).join('') || 'LAW';
}

function getActiveCanvasFont() {
  const f = FONT_META[settings.fontFamily] || FONT_META.royal_serif;
  return f.canvas;
}

function applyAppFont() {
  const fk = FONT_META[settings.fontFamily] ? settings.fontFamily : 'royal_serif';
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

// ==================== 6B. v50 EXACT-PAGE RELOAD PERSISTENCE & STEP-BY-STEP BACK STACK ====================
let allowRealExit = false;
let _lastBackPressAt = 0;
let _navHistoryStack = [];
let _sentinelPushed = false;
let _activeAccSub = 'expenses';
let _activeLibSub = 'acts';
let _restoringNav = false;

(function detectHardwareTier() {
  try {
    const mem = Number(navigator.deviceMemory || 4);
    const cores = Number(navigator.hardwareConcurrency || 4);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || mem <= 4 || cores <= 4) document.documentElement.classList.add('lite-gpu');
  } catch (e) {}
})();

function getCurrentNavSnapshot() {
  return {
    tab: activeTab || 'home',
    homeSub: homeSubView || 'dashboard',
    accSub: _activeAccSub || 'expenses',
    libSub: _activeLibSub || 'acts',
    homeScope: homeCaseScope || 'today',
    diaryFilter: diaryFilter || 'all',
    focusedCaseId: focusedCaseId || null,
    scrollY: Math.round(window.scrollY || 0)
  };
}

function isSameNavSnap(a, b) {
  if (!a || !b) return false;
  return a.tab === b.tab && a.homeSub === b.homeSub && a.accSub === b.accSub && a.libSub === b.libSub && a.focusedCaseId === b.focusedCaseId;
}

function saveCurrentNavState(pushPrevSnap = null) {
  if (_restoringNav) return;
  try {
    if (pushPrevSnap) {
      const cur = getCurrentNavSnapshot();
      if (!isSameNavSnap(pushPrevSnap, cur)) {
        const last = _navHistoryStack[_navHistoryStack.length - 1];
        if (!isSameNavSnap(last, pushPrevSnap)) {
          _navHistoryStack.push(pushPrevSnap);
          if (_navHistoryStack.length > 25) _navHistoryStack.shift();
        }
      }
    }
    const snap = getCurrentNavSnapshot();
    sessionStorage.setItem('asr_v50_nav_state', JSON.stringify(snap));
    sessionStorage.setItem('asr_v50_nav_stack', JSON.stringify(_navHistoryStack.slice(-15)));
  } catch (e) {}
}

let _scrollSaveTm = null;
window.addEventListener('scroll', () => {
  clearTimeout(_scrollSaveTm);
  _scrollSaveTm = setTimeout(() => { saveCurrentNavState(null); }, 250);
}, { passive: true });

function applyNavSnapshot(snap) {
  if (!snap || !snap.tab) return;
  _restoringNav = true;
  try {
    const idxMap = { home: 0, cases: 1, accounts: 2, library: 3, settings: 4 };
    const navBtns = document.querySelectorAll('nav button');
    const targetTab = (snap.tab in idxMap) ? snap.tab : 'home';
    if (snap.homeScope) homeCaseScope = snap.homeScope;
    if (snap.diaryFilter) diaryFilter = snap.diaryFilter;
    focusedCaseId = snap.focusedCaseId || null;

    openTab(targetTab, navBtns[idxMap[targetTab]] || null, true);

    if (targetTab === 'home') {
      switchHomeSubView(snap.homeSub === 'stats' ? 'stats' : 'dashboard', true);
    } else if (targetTab === 'accounts') {
      const aMap = { fees: 'segFeesBtn', expenses: 'segExpBtn', income: 'segIncBtn', statement: 'segStmtBtn' };
      const sub = aMap[snap.accSub] ? snap.accSub : 'expenses';
      const btn = document.getElementById(aMap[sub]);
      if (btn) switchAccountSub(sub, btn, true);
    } else if (targetTab === 'library') {
      const lIdx = { acts: 1, sections: 2, cal2027: 3 }[snap.libSub] || 1;
      const btn = document.querySelector(`#tab-library .seg-btn:nth-child(${lIdx})`);
      if (btn) switchLibrarySub(snap.libSub || 'acts', btn, true);
    }
    if (typeof snap.scrollY === 'number' && snap.scrollY > 0) {
      setTimeout(() => { try { window.scrollTo({ top: snap.scrollY, behavior: 'instant' }); } catch (e) { window.scrollTo(0, snap.scrollY); } }, 60);
    }
  } finally {
    _restoringNav = false;
    saveCurrentNavState(null);
  }
}

function restoreSavedNavOnBoot() {
  try {
    const rawStack = sessionStorage.getItem('asr_v50_nav_stack');
    if (rawStack) {
      const arr = JSON.parse(rawStack);
      if (Array.isArray(arr)) _navHistoryStack = arr;
    }
    const raw = sessionStorage.getItem('asr_v50_nav_state');
    if (!raw) return;
    const snap = JSON.parse(raw);
    if (snap && snap.tab) applyNavSnapshot(snap);
  } catch (e) {}
}

function ensureBackSentinel() {
  try {
    if (!_sentinelPushed) {
      history.replaceState({ asrRoot: true }, '');
      history.pushState({ asrSentinel: true }, '');
      _sentinelPushed = true;
    } else if (!history.state || !history.state.asrSentinel) {
      history.pushState({ asrSentinel: true }, '');
    }
  } catch (e) {}
}

function pushBackGuard() { ensureBackSentinel(); }

function getTopmostOpenModal() {
  const priorityIds = [
    'quickMoneyEditModal',
    'featureHelpModal',
    'quickJumpModal',
    'chamberCashDetailModal',
    'dataSafetyGuideModal',
    'caseProceedingModal',
    'caseLedgerModal',
    'courtSheetModal',
    'bareActPdfModal',
    'peshiParchiModal',
    'exitConfirmModal'
  ];
  for (const id of priorityIds) {
    const el = document.getElementById(id);
    if (el && el.classList.contains('open')) return el;
  }
  const allOpen = Array.from(document.querySelectorAll('.modal-bg.open')).filter(el => el.id !== 'exitConfirmModal');
  return allOpen.length ? allOpen[allOpen.length - 1] : null;
}

function handleNativeBackAction() {
  // 1. Exit Statistics Multi-Select Mode first if active
  if (statsSelectMode) { clearStatsSelection(); return true; }
  // 2. Close highest-z-index open modal
  const topM = getTopmostOpenModal();
  if (topM && topM.id !== 'exitConfirmModal') {
    if (topM.id === 'voiceNoteModal' && typeof closeVoiceNoteModal === 'function') closeVoiceNoteModal();
    else topM.classList.remove('open');
    return true;
  }
  // 3. Close AI Chat Sheet if open
  const chatBg = document.getElementById('chatSheetBg');
  if (chatBg && chatBg.classList.contains('open')) { closeChatSheet(); return true; }
  // 4. Close Global Search Dropdown if open
  const gsr = document.getElementById('globalSearchResults');
  if (gsr && gsr.style.display !== 'none' && gsr.style.display !== '') { clearGlobalSearch(); return true; }
  // 5. Close Evening Hold only if manually opened
  const eih = document.getElementById('eveningIncomeHoldOverlay');
  if (eih && eih.classList.contains('open')) {
    if (_eihManualOpen && typeof closeEveningIncomeHoldModal === 'function') closeEveningIncomeHoldModal();
    else showToast('⏳ अस्थायी पॉज के लिए ऊपर "10 मिनट पॉज" बटन दबाएँ।');
    return true;
  }
  // 6. Close Exit Confirm Modal if open
  const exM = document.getElementById('exitConfirmModal');
  if (exM && exM.classList.contains('open')) { exM.classList.remove('open'); return true; }
  // 7. POP EXACT PREVIOUS SCREEN FROM CHRONOLOGICAL NAVIGATION STACK!
  while (_navHistoryStack.length > 0) {
    const prev = _navHistoryStack.pop();
    if (prev && !isSameNavSnap(prev, getCurrentNavSnapshot())) {
      applyNavSnapshot(prev);
      return true;
    }
  }
  // 8. Fallback step-back to root dashboard if currently not on Home Dashboard
  if (activeTab === 'home' && homeSubView === 'stats') { switchHomeSubView('dashboard', true); return true; }
  if (activeTab === 'cases' && (focusedCaseId || diarySearchQuery)) { clearDiaryFocus(); return true; }
  if (activeTab !== 'home') { applyNavSnapshot({ tab: 'home', homeSub: 'dashboard' }); return true; }
  return false;
}

window.addEventListener('load', () => { ensureBackSentinel(); init3DTilt(); });

window.addEventListener('popstate', () => {
  if (allowRealExit) return;
  const handled = handleNativeBackAction();
  if (handled) { ensureBackSentinel(); return; }
  const now = Date.now();
  if (now - _lastBackPressAt < 2200) {
    allowRealExit = true;
    try { history.back(); } catch (e) {}
    setTimeout(() => { try { window.close(); } catch (e) {} }, 120);
    return;
  }
  _lastBackPressAt = now;
  ensureBackSentinel();
  showToast('बाहर निकलने के लिए 2 सेकंड में फिर से Back दबाएँ');
});

function stayInApp() { document.getElementById('exitConfirmModal')?.classList.remove('open'); ensureBackSentinel(); }
function confirmExitApp() { allowRealExit = true; document.getElementById('exitConfirmModal')?.classList.remove('open'); try { history.go(-2); } catch (e) {} setTimeout(() => window.close(), 150); }

// ==================== 7. DUAL-LAYER PHONE NOTIFICATION & TEMPLE BELL ENGINE ====================
const RUNNING_APP_VERSION = 53;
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
    tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays, chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog, deletedStatsIds: [...deletedStatsIds], visitorLeads, feePromises, landConfig: settings.landConfig,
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
    isIndependent: isIndependentChamber(),
    firm: getActiveFirmEn(),
    fontFamily: settings.fontFamily || 'poppins',
    parchiTheme: settings.parchiTheme || 'ivory_champagne',
    advName: getActiveAdvName(),
    advRole: settings.vcRole || 'Criminal, Civil & Revenue Law Specialist',
    advPhone: settings.vcPhone || '',
    advAddr: getActiveChamberAddrEn(),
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
    isIndependent: isIndependentChamber(),
    firm: getActiveFirmEn(),
    fontFamily: settings.fontFamily || 'poppins',
    advName: getActiveAdvName(),
    advRole: settings.vcRole || 'Criminal, Civil & Revenue Law Specialist',
    advPhone: settings.vcPhone || '',
    advAddr: getActiveChamberAddrEn(),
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
    if (Array.isArray(obj.deletedStatsIds)) { obj.deletedStatsIds.forEach(x => deletedStatsIds.add(x)); storeSet('asr_v50_deleted_stats', [...deletedStatsIds]); }
    if (Array.isArray(obj.permanentAuditLog)) { mergePermanentAuditLogs(obj.permanentAuditLog); }
    if (Array.isArray(obj.visitorLeads)) { visitorLeads = obj.visitorLeads; storeSet('asr_v41_leads', visitorLeads); }
    if (Array.isArray(obj.feePromises)) { feePromises = obj.feePromises; storeSet('asr_v43_promises', feePromises); }
    if (obj.landConfig && typeof obj.landConfig === 'object') { settings.landConfig = obj.landConfig; }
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
      url = `${base}client.html?v=53&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}`;
      ban.innerHTML = `<div class="alert-box alert-green" style="padding:10px 13px; font-size:0.84rem;"><b>Multi-Case Live Portal (${selIds.length} मुकदमे एक जगह):</b> क्लाइंट को एक ही लिंक में अपने सभी <b>${selIds.length} चुने हुए मुकदमे</b> (तारीख, धारा, थाना, अपराध सं. व फीस सहित) लाइव दिखेंगे।</div>`;
    } else {
      const items = [];
      for (const cid of selIds) {
        const cObj = tasks.find(x => x.id === cid);
        if (cObj) items.push(await buildClientCaseItem(cObj));
      }
      const snap = encodeBase64Utf8(JSON.stringify({ isPortfolio: true, pin: t.clientPin || '', isIndependent: isIndependentChamber(),
    firm: getActiveFirmEn(), advName: settings.vcAdvName, advRole: settings.vcRole, advPhone: settings.vcPhone, advAddr: settings.vcAddr, upi: (settings.vcUpi || '').trim(), cases: items }));
      url = `${base}client.html?v=50#snap=${encodeURIComponent(snap)}`;
      ban.innerHTML = `<div class="alert-box alert-violet" style="padding:10px 13px; font-size:0.84rem;"><b>Multi-Case Link (${selIds.length} मुकदमे):</b> ${isCloudConfigured() ? 'लाइव पोर्टल सेव हो रहा है...' : 'ऑटो-अपडेट हेतु Settings → Admin Vault में Cloud Sync चालू करें।'}</div>`;
    }
  } else {
    const pCnt = getCasePartiesList(t).length;
    if (isCloudConfigured() && t.clientGistId) {
      const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
      url = `${base}client.html?v=53&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}#k=${encodeURIComponent(t.encKey)}`;
      ban.innerHTML = `<div class="alert-box alert-green" style="padding:10px 13px; font-size:0.84rem;"><b>Single Case Live Portal Active:</b> यह लिंक (${escapeHtml(t.title)}) क्लाइंट व सभी ${pCnt > 1 ? pCnt + ' मुलजिमों / पक्षकारों' : '15–20+ मुलजिमों'} के लिए लाइव सक्रिय है।</div>`;
    } else {
      const payload = await buildClientCaseItem(t);
      const snap = encodeBase64Utf8(JSON.stringify(payload));
      url = `${base}client.html?v=50#snap=${encodeURIComponent(snap)}`;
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
  const msg = `*अधिकृत डिजिटल केस पोर्टल — ${getActiveFirmHi()}*\nपक्षकार: ${t.person || 'संबंधित पक्षकार'}\n\n${multiNote} की लाइव नियत तिथि, संबंधित धारा, थाना, अपराध संख्या, कार्यवाही इतिहास, फीस विवरण एवं गुप्त आधिकारिक सूचना हेतु आपका निजी पोर्टल लिंक नीचे दिया जा रहा है। इसे खोलकर अपने फोन में इंस्टॉल कर लें:\n\n${link}${pinLine}\n\n— *कार्यालय: ${getActiveFirmHi()}*\n${getActiveChamberAddrHi()}`;
  const ph = cleanPhone(t.phone);
  window.open(ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

async function sendGroupAccusedLinkWA() {
  const t = tasks.find(x => x.id === activeClientShareCaseId); if (!t) return;
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  const parties = getCasePartiesList(t);
  const pinLine = t.clientPin ? `\nसुरक्षा पिन (PIN): *${t.clientPin}*` : '';
  const msg = `*अधिकृत सामूहिक केस पोर्टल सूचना — ${getActiveFirmHi()}*\nमुकदमा: *${t.title}*${t.court ? ` (${t.court})` : ''}${t.section ? ` • धारा: ${t.section}` : ''}\n\nइस मुकदमे के सभी पक्षकार / सह-अभियुक्त (${parties.length > 1 ? parties.length + ' पक्षकार' : 'सभी मुलजिम'}) नीचे दिए गए *एक ही आधिकारिक लिंक* को अपने-अपने मोबाइल में खोलकर इंस्टॉल कर लें और पोर्टल के ऊपर अपना नाम चुन लें।\n\nअगली तारीख, चैंबर निर्देश एवं आधिकारिक सूचनाएँ सभी पक्षकारों को एक साथ लाइव प्राप्त होंगी:\n\n${link}${pinLine}\n\n— *कार्यालय: ${getActiveFirmHi()}*\n${getActiveChamberAddrHi()}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

async function copyClientShareLink() {
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  navigator.clipboard?.writeText(link).then(() => showToast('Client Portal Link Copied!'));
}
function appendAdvPreviewParams(rawUrl) {
  if (!rawUrl) return '';
  const advNm = encodeURIComponent(getActiveAdvName());
  const parts = rawUrl.split('#');
  const sep = parts[0].includes('?') ? '&' : '?';
  return parts[0] + `${sep}adv_preview=1&viewer=${advNm}` + (parts[1] ? '#' + parts[1] : '');
}
async function previewClientApp() {
  await ensureSharePublishedBeforeAction();
  const link = document.getElementById('csLinkInput').value;
  if (link) window.open(appendAdvPreviewParams(link), '_blank');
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
    const liveUrl = pf.gistId ? `${base}client.html?v=53&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}` : '';
    return `<div class="item-card today" style="padding:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
        <b>${escapeHtml(pf.label || validCases[0].person || validCases[0].title)}</b>
        <span class="pill-tag saved">${validCases.length} मुकदमे एक लिंक में</span>
      </div>
      <div class="item-meta" style="margin-bottom:8px;">${validCases.map((c, i) => `${i + 1}. <b>${escapeHtml(c.title)}</b> (${niceDate(c.date)})`).join('<br>')}</div>
      <div class="item-actions" style="margin-top:6px; padding-top:8px;">
        <button class="btn btn-primary btn-sm" onclick="closeModal('portfolioManagerModal'); openClientShareModal(${firstId}, 'portfolio')">Edit / Add Cases</button>
        ${liveUrl ? `<button class="btn btn-outline btn-sm" onclick="window.open(appendAdvPreviewParams('${liveUrl}'),'_blank')">Preview</button><button class="btn btn-soft btn-sm" onclick="navigator.clipboard?.writeText('${liveUrl}').then(()=>showToast('Multi-Case Link Copied!'))">Copy Link</button>` : ''}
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
  const log = `OFFICIAL ENCRYPTED COMMUNICATION RECORD — ${getActiveFirmEn().toUpperCase()}\nCase: ${t.title} (${t.court || '-'}, u/s ${t.section || '-'})\n\n` +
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
    if (data.isAdvocateSelf || data.viewerRole === 'principal') return false;
    if (deletedStatsIds.has(data.id || ('inst_' + data.at))) return false;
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
    const evId = data.id || ('vw_' + data.at);
    if (deletedStatsIds.has(evId)) return false;
    // STRICT ATTRIBUTION: If opened by Advocate themselves (Preview or Advocate's own phone), NEVER log under Client!
    if (data.isAdvocateSelf || data.viewerRole === 'principal') {
      const advWho = data.party || getActiveAdvName();
      recordPermanentAudit('principal', advWho, 'principal', 'portal', `👁 स्वयं क्लाइंट पोर्टल खोलकर देखा (${data.mode || 'Advocate Preview'})`, t.id, t.title, 'adv_vw_' + evId, data.at);
      changed = true;
    } else {
      t.clientStats = t.clientStats || { installs: [], views: [] };
      t.clientStats.views = Array.isArray(t.clientStats.views) ? t.clientStats.views : [];
      if (!t.clientStats.views.some(x => x.id === evId)) {
        t.clientStats.views.unshift({
          id: evId,
          party: data.party || t.person || 'Client',
          at: data.at,
          mode: data.mode || 'Browser'
        });
        changed = true;
        const viaLbl = data.mode === 'Installed App' ? 'डाउनलोडेड ऐप से देखा' : 'भेजे गए लिंक से देखा';
        recordPermanentAudit('client', data.party || t.person || 'Client', 'case:' + t.id, 'portal', `क्लाइंट पोर्टल देखा (${viaLbl})`, t.id, t.title, evId, data.at);
      }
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
  } else if (data.type === 'client_arrived' && data.at) {
    const evId = data.id || ('arr_' + data.at);
    if (!t.clientArrival || t.clientArrival.id !== evId) {
      t.clientArrival = { id: evId, date: data.hearingDate || todayStr(0), party: data.party || t.person || 'Client', place: data.place || 'कोर्ट / चैंबर', at: data.at };
      changed = true;
      recordPermanentAudit('client', t.clientArrival.party, 'case:' + t.id, 'comm', `📍 ${t.clientArrival.place} पहुँच गए (Check-In)`, t.id, t.title, evId, data.at);
      fireSystemNotification(`📍 क्लाइंट पहुँच गए — ${t.title}`, `${t.clientArrival.party} अभी ${t.clientArrival.place} पहुँच गए हैं।`, null, 'arr_' + evId);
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

  const _anaRows = getAllChamberCashEntries().filter(r => (r.date || '').startsWith(ym));
  const _anaSum = summarizeCashEntries(_anaRows);
  const monthFeesRec = _anaSum.totalIncome;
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
      <div class="stat-mini-box"><span>इस माह कुल आय (खर्चा+फीस)</span><b style="font-size:1.15rem; color:var(--ok);">₹${monthFeesRec.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>इस माह शुद्ध बचत (व्यय घटाकर)</span><b style="font-size:1.15rem; color:var(--danger);">₹${_anaSum.netCash.toLocaleString('en-IN')}</b></div>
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

function switchHomeSubView(mode, fromBack = false) {
  if (mode === 'stats' && !requirePerm('view_stats')) return;
  const _prevSnap = (!fromBack && !_restoringNav && homeSubView !== mode) ? getCurrentNavSnapshot() : null;
  hapticTap(10);
  homeSubView = (mode === 'stats') ? 'stats' : 'dashboard';
  saveCurrentNavState(_prevSnap);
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
    const delRec = await dbGet('reminders_sync', 'deleted_stats_ids'); if (delRec && Array.isArray(delRec.value)) { delRec.value.forEach(x => deletedStatsIds.add(x)); }
    const rec = await dbGet('reminders_sync', 'perm_audit_log');
    if (rec && Array.isArray(rec.value) && rec.value.length) {
      mergePermanentAuditLogs(rec.value);
    }
  } catch (e) {}
}

function persistDeletedStatsIds() {
  storeSet('asr_v50_deleted_stats', [...deletedStatsIds]);
  dbPut('reminders_sync', { key: 'deleted_stats_ids', value: [...deletedStatsIds] }).catch(() => {});
}

function deleteStatEventById(evId, silent = false) {
  if (!evId) return;
  hapticTap(12);
  deletedStatsIds.add(evId);
  selectedStatsIds.delete(evId);
  permanentAuditLog = (permanentAuditLog || []).filter(x => x && x.id !== evId);
  storeSet('asr_v28_perm_audit', permanentAuditLog);
  dbPut('reminders_sync', { key: 'perm_audit_log', value: permanentAuditLog }).catch(() => {});

  // Also remove from clientStats & associate activityLogs so counts match 100%
  let tasksChanged = false;
  for (const c of tasks) {
    if (!c || !c.clientStats) continue;
    const i0 = (c.clientStats.installs || []).length, v0 = (c.clientStats.views || []).length;
    if (Array.isArray(c.clientStats.installs)) c.clientStats.installs = c.clientStats.installs.filter(x => (x.id || ('inst_' + c.id + '_' + x.at)) !== evId);
    if (Array.isArray(c.clientStats.views)) c.clientStats.views = c.clientStats.views.filter(x => (x.id || ('vw_' + c.id + '_' + x.at)) !== evId);
    if ((c.clientStats.installs || []).length !== i0 || (c.clientStats.views || []).length !== v0) tasksChanged = true;
  }
  if (tasksChanged) storeSet('sarthi_v3_tasks', tasks);

  let assocChanged = false;
  for (const a of (associates || [])) {
    if (!a || !Array.isArray(a.activityLog)) continue;
    const l0 = a.activityLog.length;
    const pfx = a.mode === 'independent' ? 'iaud_' : 'aact_';
    a.activityLog = a.activityLog.filter(lg => (pfx + (lg.id || (a.id + '_' + lg.at))) !== evId && ('aact_' + lg.id) !== evId && ('iaud_' + lg.id) !== evId);
    if (a.activityLog.length !== l0) assocChanged = true;
  }
  if (assocChanged) storeSet('asr_v27_associates', associates);

  persistDeletedStatsIds();
  if (!silent) {
    updateStatsBulkBar();
    renderHomeStatsTab();
    renderDashboard();
    if (document.getElementById('clientStatsModal')?.classList.contains('open')) renderClientStatsModal();
    autoSyncToCloud();
    showToast('🗑 रिकॉर्ड स्टैटिस्टिक्स से डिलीट कर दिया गया।');
  }
}

function updateStatsBulkBar() {
  const bar = document.getElementById('statsBulkBar');
  const cnt = document.getElementById('statsSelCount');
  if (!selectedStatsIds.size) statsSelectMode = false;
  if (cnt) cnt.textContent = String(selectedStatsIds.size);
  if (bar) bar.classList.toggle('open', statsSelectMode && selectedStatsIds.size > 0);
}

function toggleStatSelect(evId) {
  if (!evId) return;
  hapticTap(10);
  if (selectedStatsIds.has(evId)) selectedStatsIds.delete(evId);
  else { selectedStatsIds.add(evId); statsSelectMode = true; }
  updateStatsBulkBar();
  document.querySelectorAll(`.stat-swipe-wrap[data-evid="${CSS.escape(evId)}"]`).forEach(el => {
    el.classList.toggle('stat-selected', selectedStatsIds.has(evId));
  });
}

function selectAllVisibleStatsItems() {
  document.querySelectorAll('#stats3ColGrid .stat-swipe-wrap[data-evid]').forEach(el => {
    const id = el.getAttribute('data-evid');
    if (id && el.offsetParent !== null) {
      selectedStatsIds.add(id);
      el.classList.add('stat-selected');
    }
  });
  statsSelectMode = selectedStatsIds.size > 0;
  updateStatsBulkBar();
}

function clearStatsSelection() {
  selectedStatsIds.clear();
  statsSelectMode = false;
  updateStatsBulkBar();
  document.querySelectorAll('.stat-swipe-wrap.stat-selected').forEach(el => el.classList.remove('stat-selected'));
}

function deleteSelectedStatsItems() {
  const ids = [...selectedStatsIds];
  if (!ids.length) return;
  if (!confirm(`क्या आप चुने गए ${ids.length} स्टैटिस्टिक्स रिकॉर्ड डिलीट करना चाहते हैं?`)) return;
  ids.forEach(id => deleteStatEventById(id, true));
  clearStatsSelection();
  renderHomeStatsTab();
  renderDashboard();
  autoSyncToCloud();
  showToast(`🗑 ${ids.length} रिकॉर्ड डिलीट कर दिए गए!`);
}

// TOUCH SWIPE-LEFT + LONG-PRESS (550ms) GESTURE ENGINE FOR EVERY STATS ROW!
function bindStatsSwipeAndLongPress(containerEl) {
  if (!containerEl || containerEl.dataset.gesturesBound === '1') return;
  containerEl.dataset.gesturesBound = '1';
  let startX = 0, startY = 0, curDx = 0, activeWrap = null, activeContent = null, lpTimer = null, longPressed = false;

  containerEl.addEventListener('touchstart', (e) => {
    const wrap = e.target.closest('.stat-swipe-wrap');
    if (!wrap || e.target.closest('button')) return;
    activeWrap = wrap;
    activeContent = wrap.querySelector('.stat-swipe-content');
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY; curDx = 0; longPressed = false;
    clearTimeout(lpTimer);
    lpTimer = setTimeout(() => {
      longPressed = true;
      const evId = wrap.getAttribute('data-evid');
      if (evId) toggleStatSelect(evId);
    }, 520);
  }, { passive: true });

  containerEl.addEventListener('touchmove', (e) => {
    if (!activeWrap || !activeContent) return;
    const t = e.touches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) clearTimeout(lpTimer);
    if (dx < -14 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      curDx = Math.max(-135, dx);
      activeWrap.classList.add('swiping');
      activeContent.style.transform = `translateX(${curDx}px)`;
    }
  }, { passive: true });

  const endGesture = () => {
    clearTimeout(lpTimer);
    if (!activeWrap || !activeContent) return;
    activeWrap.classList.remove('swiping');
    const evId = activeWrap.getAttribute('data-evid');
    if (curDx <= -88 && evId) {
      activeContent.style.transform = 'translateX(-110%)';
      const delId = evId;
      setTimeout(() => deleteStatEventById(delId), 140);
    } else {
      activeContent.style.transform = '';
    }
    activeWrap = null; activeContent = null; curDx = 0;
  };
  containerEl.addEventListener('touchend', endGesture, { passive: true });
  containerEl.addEventListener('touchcancel', endGesture, { passive: true });

  // Support desktop right-click / long-click & multi-select tap
  containerEl.addEventListener('click', (e) => {
    if (longPressed) { longPressed = false; e.preventDefault(); e.stopPropagation(); return; }
    if (!statsSelectMode) return;
    const wrap = e.target.closest('.stat-swipe-wrap');
    if (!wrap || e.target.closest('button')) return;
    e.preventDefault(); e.stopPropagation();
    const evId = wrap.getAttribute('data-evid');
    if (evId) toggleStatSelect(evId);
  }, true);
}

function getAllUnifiedPermanentEvents() {
  const byId = new Map();
  const indepIdSet = new Set((associates || []).filter(a => a && a.mode === 'independent').map(a => a.id));

  for (const ev of (permanentAuditLog || [])) {
    if (ev && ev.id && !deletedStatsIds.has(ev.id)) {
      let role = ev.actorRole || 'principal';
      if (role === 'associate' && indepIdSet.has(ev.actorId)) role = 'independent';
      byId.set(ev.id, { ...ev, actorRole: role });
    }
  }
  for (const c of tasks.filter(t => t.type === 'court')) {
    const st = c.clientStats || { installs: [], views: [] };
    (st.installs || []).forEach(ev => {
      const id = ev.id || ('inst_' + c.id + '_' + ev.at);
      if (!byId.has(id) && !deletedStatsIds.has(id)) {
        byId.set(id, {
          id, actorRole: 'client', actorName: ev.party || c.person || 'Client', actorId: 'case:' + c.id,
          category: 'portal', summary: `मोबाइल में क्लाइंट ऐप इंस्टॉल किया (${ev.device || 'PWA'})`,
          caseId: c.id, caseTitle: c.title, at: ev.at, blocked: false
        });
      }
    });
    (st.views || []).forEach(ev => {
      const id = ev.id || ('vw_' + c.id + '_' + ev.at);
      if (!byId.has(id) && !deletedStatsIds.has(id)) {
        byId.set(id, {
          id, actorRole: 'client', actorName: ev.party || c.person || 'Client', actorId: 'case:' + c.id,
          category: 'portal', summary: `क्लाइंट पोर्टल देखा (${ev.mode === 'Installed App' ? 'डाउनलोडेड ऐप से' : 'भेजे गए लिंक से'})`,
          caseId: c.id, caseTitle: c.title, at: ev.at, blocked: false
        });
      }
    });
  }
  for (const a of (associates || [])) {
    const aRole = (a && a.mode === 'independent') ? 'independent' : 'associate';
    (a.activityLog || []).forEach(lg => {
      const id = (aRole === 'independent' ? 'iaud_' : 'aact_') + (lg.id || (a.id + '_' + lg.at));
      if (!byId.has(id) && !byId.has('ablk_' + lg.id) && !byId.has('aact_' + lg.id) && !deletedStatsIds.has(id)) {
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

function onStatsSharedAssocChange(val) { hapticTap(6); statsSharedAssocFilter = val || 'all'; renderHomeStatsTab(); }
function onStatsIndepAssocChange(val) { hapticTap(6); statsIndepAssocFilter = val || 'all'; renderHomeStatsTab(); }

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
        : (e.actorRole === 'associate' ? 'सहयोगी अधिवक्ता' : 'सभी क्लाइंट्स'));
    rows.push([escCsv(fmtStatsDateTimeExact(e.at)), escCsv(roleLbl), escCsv(e.actorName), escCsv(e.caseTitle), escCsv(e.summary), escCsv(e.blocked ? 'BLOCKED' : 'RECORDED')].join(','));
  });
  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ASR_Statistics_${todayStr(0)}.csv`; a.click();
  showToast(`✔ ${evs.length} Statistics रिकॉर्ड CSV में डाउनलोड हो गए!`);
}

function getStatsActionVerbTag(summary) {
  const s = String(summary || '');
  if (/हटाया|डिलीट|Trash|बंद|समाप्त/i.test(s)) return `<span class="stats-act-tag del">🗑 हटाया</span>`;
  if (/एडिट|बदला|बदली|अपडेट|तारीख|डिस्पोज़|Restore/i.test(s)) return `<span class="stats-act-tag edit">✏️ अपडेट</span>`;
  if (/जोड़ा|दर्ज|नई|नया|किश्त|बनाया/i.test(s)) return `<span class="stats-act-tag add">➕ जोड़ा</span>`;
  if (/पर्ची|सूचना|संदेश|RSVP|भेंट/i.test(s)) return `<span class="stats-act-tag">🎫 संदेश</span>`;
  if (/ऑनलाइन|खोला|इंस्टॉल|देखी|देखा/i.test(s)) return `<span class="stats-act-tag">👁 देखा</span>`;
  return '';
}

function renderSingleStatsColumn(containerId, list, emptyMsg, roleType) {
  const el = document.getElementById(containerId);
  if (!el) return;
  bindStatsSwipeAndLongPress(el);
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
      ? `<b style="color:var(--primary);">${actorPrefix}${escapeHtml(ev.actorName)}</b>`
      : `<b>${actorPrefix}${escapeHtml(ev.actorName)}</b>`;
    const isSel = selectedStatsIds.has(ev.id);
    const safeIdAttr = escapeHtml(ev.id).replace(/'/g, '');

    return `<div class="stat-swipe-wrap ${isSel ? 'stat-selected' : ''}" data-evid="${escapeHtml(ev.id)}">
      <div class="stat-swipe-bg">🗑 डिलीट</div>
      <div class="stat-swipe-content">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
          <div style="font-size:0.84rem; line-height:1.35; flex:1; min-width:0; ${canJumpCase ? 'cursor:pointer;' : ''}" ${canJumpCase ? `onclick="if(!statsSelectMode) focusSingleCaseInDiary(${ev.caseId})"` : ''}>${whoLine}${ev.blocked ? ' <span class="actor-badge blocked">⛔ Blocked</span>' : ''}</div>
          <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
            ${verbBadge}
            <button type="button" class="stat-row-del-btn" title="डिलीट करें" onclick="event.stopPropagation(); deleteStatEventById('${safeIdAttr}')">×</button>
          </div>
        </div>
        ${caseChip ? `<div>${caseChip}</div>` : ''}
        <div style="font-size:0.84rem; font-weight:700; color:var(--text); line-height:1.42;">${escapeHtml(ev.summary)}</div>
        <div style="font-size:0.74rem; font-weight:800; color:var(--muted);">🕒 ${fmtStatsDateTimeExact(ev.at)}</div>
      </div>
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
  const opts = [`<option value="all">${escapeHtml(allLabel)} (${eventsList.length})</option>`];
  for (const a of assocList) {
    seen.add(a.id);
    opts.push(`<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${countById[a.id] || 0})</option>`);
  }
  for (const e of eventsList) {
    if (e.actorId && !seen.has(e.actorId)) {
      seen.add(e.actorId);
      opts.push(`<option value="${escapeHtml(e.actorId)}">${escapeHtml(e.actorName)} (${countById[e.actorId] || 0})</option>`);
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

  statsSharedAssocFilter = populateStatsDropdown('statsSharedAssocFilter', 'सभी सहयोगी अधिवक्ता', sharedAssocs, allSharedList, statsSharedAssocFilter);
  statsIndepAssocFilter = populateStatsDropdown('statsIndepAssocFilter', 'सभी स्वतंत्र अधिवक्ता', indepAssocs, allIndepList, statsIndepAssocFilter);

  const sharedShown = statsSharedAssocFilter === 'all' ? allSharedList : allSharedList.filter(e => e.actorId === statsSharedAssocFilter);
  const indepShown = statsIndepAssocFilter === 'all' ? allIndepList : allIndepList.filter(e => e.actorId === statsIndepAssocFilter);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('stColCntPrincipal', `(${principalList.length})`);
  setTxt('stColCntAssociate', `(${allSharedList.length})`);
  setTxt('stColCntIndependent', `(${allIndepList.length})`);
  setTxt('stColCntClient', `(${clientList.length})`);

  setTxt('stHeadPrincipal', String(principalList.length));
  setTxt('stHeadAssociate', String(sharedShown.length));
  setTxt('stHeadIndependent', String(indepShown.length));
  setTxt('stHeadClient', String(clientList.length));

  renderSingleStatsColumn('statsColPrincipal', principalList, 'प्रमुख अधिवक्ता का अभी कोई रिकॉर्ड नहीं।', 'principal');
  renderSingleStatsColumn('statsColAssociate', sharedShown, 'सहयोगी अधिवक्ताओं का अभी कोई रिकॉर्ड नहीं।', 'associate');
  renderSingleStatsColumn('statsColIndependent', indepShown, 'स्वतंत्र अधिवक्ताओं का अभी कोई रिकॉर्ड नहीं।', 'independent');
  renderSingleStatsColumn('statsColClient', clientList, 'क्लाइंट्स की अभी कोई गतिविधि दर्ज नहीं।', 'client');

  const grid = document.getElementById('stats3ColGrid');
  if (grid) grid.setAttribute('data-mobile-col', mobileStatsCol);
  updateStatsBulkBar();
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

function openTab(name, btn, fromBack = false) {
  const _prevSnap = (!fromBack && !_restoringNav && activeTab !== name) ? getCurrentNavSnapshot() : null;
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
  if (name === 'settings') { applyTheme(); applyAppFont(); renderLockState(); updateCloudBadge(); renderBackupStatus(); updateAssocCountBadge(); renderAssociateSelfCard(); hydrateGoogleDriveAndHoldInputs(); }
  if (name === 'accounts' && isSharedAssociateMode()) ensureValidAccountSubTab();
  applyAssociateRBAC();
  saveCurrentNavState(_prevSnap);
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
  setTimeout(() => { location.replace(location.pathname + '?v=53&r=' + Date.now()); }, 250);
}

// SELF-HEALING CHAT SHEET UPGRADER (v51 — ZERO DOUBLE-FIRE, 100% VISIBLE USER QUESTIONS + DIRECT MIC!)
function ensureV35ChatSheetDOM() {
  const bg = document.getElementById('chatSheetBg');
  if (!bg || bg.dataset.v51Upgraded === '1') return;
  bg.dataset.v51Upgraded = '1';
  bg.innerHTML = `
  <div class="chat-sheet">
    <div class="chat-sheet-head">
      <div>
        <div style="font-weight:800; font-size:1.05rem;">ASR Smart Junior AI <span class="v35-ver-pill">v53</span></div>
        <div style="font-size:0.73rem; color:var(--primary); font-weight:700;">Chamber Intelligence • Gemini • Groq • OpenRouter</div>
      </div>
      <div style="display:flex; gap:5px; align-items:center;">
        <button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:3px 9px; font-size:0.73rem;" onclick="clearChatHistory()">Clear</button>
        <button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:3px 9px; font-size:0.73rem;" onclick="closeChatSheet()">✕</button>
      </div>
    </div>
    <div class="ai-brain-strip">
      <span id="aiBrainBadge">⚡ AI Ready</span>
      <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
        <div class="ai-mode-pill-bar">
          <button type="button" class="ai-mode-pill" id="aiDepthFastBtn" onclick="setAiDepthMode('fast')">⚡ Fast</button>
          <button type="button" class="ai-mode-pill active" id="aiDepthProBtn" onclick="setAiDepthMode('pro')">🧠 Senior Pro</button>
        </div>
        <button type="button" class="btn btn-primary btn-sm" style="min-height:26px; padding:2px 9px; font-size:0.71rem;" onclick="toggleInlineAiKeyDrawer()">🔑 API Keys</button>
        <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.71rem;" onclick="runAiQuickSelfTest()">🧪 Test</button>
      </div>
    </div>
    <div class="ai-key-drawer" id="aiInlineKeyDrawer">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px;">
        <b style="font-size:0.86rem; color:var(--primary);">🔑 Google Gemini / Groq / OpenRouter API Keys प्रबंधन</b>
        <button type="button" class="btn btn-soft btn-sm" style="min-height:26px; padding:2px 8px; font-size:0.72rem;" onclick="toggleInlineAiKeyDrawer(false)">✕ बंद</button>
      </div>
      <div style="font-size:0.76rem; color:var(--muted); margin-bottom:8px; line-height:1.45;">
        फ्री Gemini Key: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--primary); font-weight:800;">aistudio.google.com/apikey ↗</a> &nbsp;|&nbsp;
        Groq Key: <a href="https://console.groq.com/keys" target="_blank" rel="noopener" style="color:var(--primary); font-weight:800;">console.groq.com ↗</a> &nbsp;|&nbsp;
        OpenRouter: <a href="https://openrouter.ai/keys" target="_blank" rel="noopener" style="color:var(--primary); font-weight:800;">openrouter.ai ↗</a>
      </div>
      <label style="margin-bottom:3px; font-size:0.77rem;">1. Google Gemini API Key (AIzaSy...):</label>
      <input type="password" id="inlineGeminiKey" placeholder="AIzaSy... यहाँ पेस्ट करें" style="margin-bottom:7px; padding:8px 10px; font-size:0.85rem;" />
      <div class="row" style="gap:7px;">
        <div>
          <label style="margin-bottom:3px; font-size:0.77rem;">2. Groq API Key (gsk_... बैकअप):</label>
          <input type="password" id="inlineGroqKey" placeholder="gsk_... (वैकल्पिक)" style="margin-bottom:7px; padding:8px 10px; font-size:0.84rem;" />
        </div>
        <div>
          <label style="margin-bottom:3px; font-size:0.77rem;">3. OpenRouter Key (sk-or-...):</label>
          <input type="password" id="inlineOrKey" placeholder="sk-or-v1-... (वैकल्पिक)" style="margin-bottom:7px; padding:8px 10px; font-size:0.84rem;" />
        </div>
      </div>
      <div class="row" style="gap:7px;">
        <button type="button" class="btn btn-primary btn-sm" id="inlineAiSaveBtn" onclick="saveAndConnectInlineAiKeys()">⚡ सेव करें व लाइव कनेक्ट जाँचें</button>
        <button type="button" class="btn btn-soft btn-sm" style="flex:0.55;" onclick="toggleInlineAiKeyDrawer(false)">बंद करें</button>
      </div>
      <div id="inlineAiKeyStatus" style="font-size:0.78rem; font-weight:700; margin-top:6px;"></div>
    </div>

    <div class="chat-messages" id="chatBox"></div>
    <div class="chat-footer">
      <div class="chips" style="margin-top:0; margin-bottom:7px;">
        <button type="button" class="chip" onclick="quickChat('पिछली तारीख के सभी मुकदमे दिखाओ')">पिछली तारीखें</button>
        <button type="button" class="chip" onclick="quickChat('आज की पेशियों की पूरी रिपोर्ट दो')">आज के केस</button>
        <button type="button" class="chip" onclick="quickChat('धारा 482 BNSS अग्रिम जमानत के सबसे मज़बूत ग्राउंड्स बताओ')">जमानत रणनीति</button>
        <button type="button" class="chip" onclick="quickChat('PW-1 गवाह से जिरह के 15 तीखे सवाल तैयार करो')">जिरह सवाल</button>
        <button type="button" class="chip" onclick="quickChat('115(2), 352, 351(2), 109 BNS')">BNS→IPC</button>
      </div>
      <div class="chat-form-row">
        <button type="button" class="omni-btn omni-mic" style="border:1px solid var(--border); background:var(--surface-soft);" id="sheetMicBtn" onclick="toggleVoiceRecorder('sheet')" title="सीधे बोलें (Direct Mic)">${SVG.mic}</button>
        <textarea id="sheetChatInput" rows="1" enterkeyhint="send" autocomplete="off" placeholder="किसी क्लाइंट के केस, तारीखें, पैसा या कानूनी सवाल बोलें या लिखें..."></textarea>
        <button type="button" id="sheetSendBtn" class="btn btn-primary btn-sm chat-send-btn">Send ➤</button>
      </div>
      <div class="status-line" id="chatStatus" style="margin-top:5px;">v53 AI तैयार है — चैंबर डेटाबेस (हिंदी/English) + डायरेक्ट माइक + क्लाउड AI सक्रिय।</div>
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
    inp.addEventListener('compositionend', syncDraft);
    inp.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if ((e.key === 'Enter' || e.keyCode === 13) && !e.shiftKey) {
        e.preventDefault();
        sendFromSheet();
      }
    });
  }
  if (sendBtn) {
    sendBtn.addEventListener('click', (e) => { e.preventDefault(); sendFromSheet(); });
  }
}

function setAiDepthMode(mode) {
  hapticTap(8);
  settings.aiDepth = (mode === 'fast') ? 'fast' : 'pro';
  if (settings.aiDepth === 'pro' && (!settings.model || settings.model === 'gemini-2.5-flash' || settings.model === 'gemini-flash-latest')) {
    settings.model = 'gemini-2.5-pro';
  } else if (settings.aiDepth === 'fast') {
    settings.model = 'gemini-2.5-flash';
  }
  storeSet('sarthi_v3_settings', settings);
  updateAiBrainBadge();
  showToast(settings.aiDepth === 'pro' ? '🧠 Senior Pro (Gemini 2.5 Pro) मोड सक्रिय!' : '⚡ Ultra-Fast (Gemini 2.5 Flash) मोड सक्रिय!');
}

function toggleInlineAiKeyDrawer(forceState = null) {
  const dr = document.getElementById('aiInlineKeyDrawer'); if (!dr) return;
  const open = (typeof forceState === 'boolean') ? forceState : !dr.classList.contains('open');
  dr.classList.toggle('open', open);
  if (open) {
    const gEl = document.getElementById('inlineGeminiKey'); if (gEl) gEl.value = settings.apiKey || '';
    const qEl = document.getElementById('inlineGroqKey'); if (qEl) qEl.value = settings.groqKey || '';
    const oEl = document.getElementById('inlineOrKey'); if (oEl) oEl.value = settings.orKey || '';
    const st = document.getElementById('inlineAiKeyStatus'); if (st) st.textContent = '';
  }
}

async function saveAndConnectInlineAiKeys() {
  const gK = cleanKey(document.getElementById('inlineGeminiKey')?.value || '');
  const qK = cleanKey(document.getElementById('inlineGroqKey')?.value || '');
  const oK = cleanKey(document.getElementById('inlineOrKey')?.value || '');
  const st = document.getElementById('inlineAiKeyStatus');
  const btn = document.getElementById('inlineAiSaveBtn');
  if (!gK && !qK && !oK) {
    if (st) { st.style.color = 'var(--danger)'; st.textContent = 'कम से कम 1 API Key (Google Gemini, Groq या OpenRouter) पेस्ट करें।'; }
    return;
  }
  settings.apiKey = gK; settings.groqKey = qK; settings.orKey = oK;
  settings.provider = 'auto';
  if (gK) settings.model = (settings.aiDepth === 'fast') ? 'gemini-2.5-flash' : 'gemini-2.5-pro';
  storeSet('sarthi_v3_settings', settings);
  setValSafe('apiKeyInput', gK); setValSafe('groqKeyInput', qK); setValSafe('orKeyInput', oK);
  updateAiBrainBadge();

  if (btn) btn.disabled = true;
  if (st) { st.style.color = 'var(--primary)'; st.textContent = '⏳ लाइव मॉडल खोजकर कनेक्शन सत्यापित किया जा रहा है...'; }
  try {
    if (gK) {
      const mRes = await fetchWithTimeout(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(gK)}`, {}, 10000);
      if (mRes.ok) {
        const live = ((await mRes.json()).models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '')).filter(n => n.includes('gemini') && !/embedding|tts|image|vision|audio/i.test(n));
        settings.discoveredModels = live;
        populateModelDropdown(live);
        storeSet('sarthi_v3_settings', settings);
      }
    }
    const reply = await callCloudFast('Reply in 1 short Hindi sentence: "मैं लाइव हूँ और आपकी वकालत में सहायता के लिए तैयार हूँ।"', 'Ping', [], null, []);
    if (st) { st.style.color = 'var(--ok)'; st.textContent = '✔ 100% लाइव कनेक्टेड! ' + reply.slice(0, 80); }
    updateAiBrainBadge();
    showToast('✔ रियल AI इंजन 100% लाइव कनेक्ट हो गया!');
    setTimeout(() => toggleInlineAiKeyDrawer(false), 1200);
  } catch (e) {
    if (st) { st.style.color = 'var(--danger)'; st.textContent = '✖ त्रुटि: ' + e.message; }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function updateAiBrainBadge() {
  const el = document.getElementById('aiBrainBadge');
  const isPro = (settings.aiDepth || 'pro') === 'pro';
  document.getElementById('aiDepthFastBtn')?.classList.toggle('active', !isPro);
  document.getElementById('aiDepthProBtn')?.classList.toggle('active', isPro);
  if (!el) return;
  const engines = [];
  if (cleanKey(settings.apiKey)) engines.push(isPro ? 'Gemini 2.5 Pro' : 'Gemini 2.5 Flash');
  if (cleanKey(settings.groqKey)) engines.push('Groq 70B');
  if (cleanKey(settings.orKey)) engines.push('DeepSeek');
  el.textContent = engines.length
    ? `🧠 LIVE: ${engines.join(' + ')}`
    : `⚠ Offline Mode — 🔑 API Keys जोड़ें`;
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
    `<b>🧪 ASR Smart Junior v53 लाइव जाँच रिपोर्ट:</b>`,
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
  if (st) st.textContent = 'जाँच पूर्ण (v53).';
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

// ==================== v51 HINDI (DEVANAGARI) <-> ENGLISH PHONETIC MATCHING ENGINE ====================
function devanagariToLatin(input) {
  const s = String(input || '');
  if (!/[ऀ-ॿ]/.test(s)) return s.toLowerCase();
  const cons = {
    'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n',
    'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n',
    'प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h',
    'क़':'q','ख़':'kh','ग़':'g','ज़':'z','ड़':'r','ढ़':'rh','फ़':'f','ळ':'l'
  };
  const indepVow = { 'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o','ॲ':'a' };
  const matra = { 'ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o','ॅ':'a' };
  const nuktaMap = { 'क':'क़','ख':'ख़','ग':'ग़','ज':'ज़','ड':'ड़','ढ':'ढ़','फ':'फ़' };
  const chars = Array.from(s);
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    let ch = chars[i];
    if (chars[i + 1] === '़' && nuktaMap[ch]) { ch = nuktaMap[ch]; i++; }
    if (cons[ch]) {
      out += cons[ch];
      const next = chars[i + 1] || '';
      if (next === '्') { i++; }
      else if (matra[next]) { out += matra[next]; i++; }
      else if (next && /[ऀ-ॿ]/.test(next) && next !== 'ं' && next !== 'ँ' && next !== 'ः') { out += 'a'; }
      else if (next === 'ं' || next === 'ँ') { out += 'an'; i++; }
    } else if (indepVow[ch]) { out += indepVow[ch]; }
    else if (matra[ch]) { out += matra[ch]; }
    else if (ch === 'ं' || ch === 'ँ') { out += 'n'; }
    else if (ch === 'ः') { out += 'h'; }
    else if (ch === '्' || ch === '़') { /* skip */ }
    else { out += ch.toLowerCase(); }
  }
  return out;
}

function normalizePhoneticWord(w) {
  let x = devanagariToLatin(String(w || '')).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!x) return '';
  x = x.replace(/aa+/g, 'a').replace(/ee+|ii+/g, 'i').replace(/oo+|uu+/g, 'u')
       .replace(/ph/g, 'f').replace(/w/g, 'v').replace(/sh/g, 's').replace(/z/g, 'j')
       .replace(/q/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/([a-z])\1+/g, '$1');
  if (x.length > 3 && x.endsWith('a')) x = x.slice(0, -1);
  return x;
}

function textMatchesQueryToken(haystackClean, haystackPhonWords, rawToken) {
  const tk = cleanSearchTokenStr(rawToken);
  if (!tk) return false;
  if (haystackClean.includes(tk)) return true;
  const lat = devanagariToLatin(tk).replace(/[^a-z0-9]/g, '');
  if (lat.length >= 2 && haystackClean.includes(lat)) return true;
  const ph = normalizePhoneticWord(tk);
  if (ph.length >= 2) {
    for (const hw of haystackPhonWords) {
      if (!hw) continue;
      if (hw === ph || (ph.length >= 3 && (hw.startsWith(ph) || hw.includes(ph)))) return true;
    }
  }
  return false;
}

function getPhoneticWords(str) {
  return cleanSearchTokenStr(str).split(' ').map(normalizePhoneticWord).filter(Boolean);
}

function scoreTaskSearch(t, rawQuery) {
  const qClean = cleanSearchTokenStr(rawQuery);
  if (!qClean) return 0;
  const tokens = qClean.split(' ').filter(Boolean);
  if (!tokens.length) return 0;
  const title = cleanSearchTokenStr(t.title), person = cleanSearchTokenStr(t.person), coParties = cleanSearchTokenStr(t.coParties);
  const coPhones = Array.isArray(t.coPartyContacts) ? cleanSearchTokenStr(t.coPartyContacts.map(x => `${x.name || ''} ${x.phone || ''}`).join(' ')) : '';
  const caseNo = cleanSearchTokenStr(t.caseNo), court = cleanSearchTokenStr(t.court), section = cleanSearchTokenStr(t.section);
  const ps = cleanSearchTokenStr(t.policeStation), crimeNo = cleanSearchTokenStr(t.crimeNo), phone = cleanSearchTokenStr(t.phone), stage = cleanSearchTokenStr(t.stage);
  const combined = `${title} ${person} ${coParties} ${coPhones} ${caseNo} ${court} ${section} ${ps} ${crimeNo} ${phone} ${stage}`;
  const phonWords = getPhoneticWords(combined);
  if (!tokens.every(tok => textMatchesQueryToken(combined, phonWords, tok))) return 0;

  const qLat = cleanSearchTokenStr(devanagariToLatin(qClean));
  let score = 25;
  if (caseNo === qClean || title === qClean || title === qLat) score += 200;
  else if (title.startsWith(qClean) || title.startsWith(qLat) || caseNo.startsWith(qClean)) score += 130;
  else if (person.startsWith(qClean) || person.startsWith(qLat) || section.startsWith(qClean)) score += 105;
  else if (title.split(' ').some(w => w.startsWith(qClean) || (qLat && w.startsWith(qLat)))) score += 85;
  else if (title.includes(qClean) || (qLat && title.includes(qLat))) score += 65;
  if (caseNo.includes(qClean)) score += 55;
  if (section.includes(qClean)) score += 45;
  if (person.includes(qClean) || (qLat && person.includes(qLat)) || coParties.includes(qClean) || (qLat && coParties.includes(qLat))) score += 42;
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
        const dateBadge = buildInlineCaseDateBadgeHtml(t, todayStr(0));
        return `<div class="intl-row-wrap ${isDateUpdatePending(t) ? 'demand-red' : 'today'}" onclick="focusSingleCaseInDiary(${t.id})" style="cursor:pointer;">
          <div class="intl-row-head" style="padding:9px 11px;">
            <div class="intl-row-main">
              <div class="tbl-title-date-row" style="margin-bottom:3px;">
                <div class="intl-title-line" style="flex:1 1 auto; min-width:0; white-space:normal;">${highlightMatchHtml(t.title, raw)}</div>
                ${dateBadge}
              </div>
              <div class="intl-row-meta-top" style="margin-bottom:0;">
                ${t.caseNo ? `<span class="intl-caseno-tag">वाद सं. ${highlightMatchHtml(t.caseNo, raw)}</span>` : ''}
                ${t.section ? `<span class="intl-sec-tag">u/s ${highlightMatchHtml(t.section, raw)}</span>` : ''}
                ${t.court ? `<span style="font-size:0.72rem; color:var(--muted); font-weight:700;">${highlightMatchHtml(t.court, raw)}</span>` : ''}
              </div>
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
  demandBox.innerHTML = demandCases.length ? `<div class="alert-box alert-red"><div style="font-weight:800; margin-bottom:8px;">Pending Date Demand — ${demandCases.length} फाइलों की अगली तारीख भरना बाकी है</div>${demandCases.map(t => {
    const caseNoBadge = t.caseNo
      ? `<span class="demand-caseno-pill">वाद सं.: ${escapeHtml(t.caseNo)}</span>`
      : (t.crimeNo ? `<span class="demand-caseno-pill">अपराध सं.: ${escapeHtml(t.crimeNo)}</span>` : `<span class="demand-caseno-pill" style="opacity:0.75;">वाद सं.: दर्ज नहीं</span>`);
    const metaSub = [t.court ? '🏛 ' + t.court : '', t.section ? 'u/s ' + t.section : '', t.stage ? t.stage : ''].filter(Boolean).map(escapeHtml).join(' • ');
    const histArr = Array.isArray(t.history) ? [...t.history].reverse() : [];
    const histCount = histArr.length;
    const histRowsHtml = histCount
      ? histArr.slice(0, 12).map(h => `• <b>${niceHindiFullDate(h.date)} (${niceDate(h.date)})</b>: ${escapeHtml(h.todayWork || h.orderSummary || h.stage || 'पेशी')}${h.nextDate ? ` → अगली तिथि: <b>${niceDate(h.nextDate)}</b>` : ''}`).join('<br>')
      : `<span style="color:var(--muted);">इस मुकदमे की कोई पिछली तारीख हिस्ट्री अभी दर्ज नहीं है।</span>`;
    return `<div class="demand-item-block">
      <div class="demand-item-top">
        <div style="min-width:0; flex:1 1 180px;">
          <div><b>${escapeHtml(t.title)}</b> ${caseNoBadge}</div>
          <small style="display:block; margin-top:2px; font-weight:700;">📅 ${niceHindiFullDate(t.date)} (${niceDate(t.date)})${t.date === today ? ' • 2:00 PM+ आज की तारीख' : ' • पुरानी छूटी तारीख'}</small>
          ${metaSub ? `<small style="display:block; color:var(--muted); margin-top:1px;">${metaSub}</small>` : ''}
        </div>
        <div style="display:flex; gap:5px; flex-wrap:wrap; flex-shrink:0; align-items:center;">
          <button type="button" class="btn btn-soft btn-sm" style="min-height:32px; padding:4px 9px; font-size:0.75rem;" onclick="toggleDemandCaseHistory(${t.id})">📜 हिस्ट्री (${histCount})</button>
          ${hasPerm('act_update_date') ? `<button type="button" class="btn btn-danger btn-sm" style="min-height:32px; padding:4px 10px; font-size:0.76rem;" onclick="openNextDateModal(${t.id}, true)">${SVG.cal} तारीख भरें</button>` : ''}
        </div>
      </div>
      <div class="demand-hist-panel" id="demandHist_${t.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px; flex-wrap:wrap;">
          <b style="color:var(--primary);">📜 पिछली तारीखों की हिस्ट्री (${escapeHtml(t.caseNo || t.title)})</b>
          <button type="button" class="btn btn-outline btn-sm" style="min-height:24px; padding:2px 8px; font-size:0.71rem;" onclick="openCaseProceedingModal(${t.id})">✏️ पूरा इतिहास / एडिट</button>
        </div>
        <div>${histRowsHtml}</div>
      </div>
    </div>`;
  }).join('')}</div>` : '';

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
function toggleDemandCaseHistory(caseId) {
  hapticTap(7);
  const el = document.getElementById('demandHist_' + caseId);
  if (el) el.classList.toggle('open');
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
  storeSet('asr_v41_diary_view', diaryViewMode);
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

// ULTRA-COMPACT ZERO-CONFUSION CASE TABLE (DAY + DATE ALWAYS INLINE WITH CASE NAME — NO MIDDLE DIVIDERS!)
function buildInlineCaseDateBadgeHtml(t, today) {
  if (!t || !t.date) return `<span class="case-date-inline-badge">📅 तिथि अज्ञात</span>`;
  const dObj = parseLocalDate(t.date);
  const isDisp = (t.status === 'disposed' || t.disposed);
  const pendingRed = isDateUpdatePending(t);
  const dl = (!isDisp && t.status === 'pending') ? daysBetween(today, t.date) : null;
  const hiDay = HI_DAYS_APP[dObj.getDay()] || '';
  const dd = String(dObj.getDate()).padStart(2, '0');
  const mon = EN_MONTHS[dObj.getMonth()] || '';
  const yr = dObj.getFullYear();
  let cls = '';
  let prefix = '';
  if (isDisp) { cls = 'is-disposed'; prefix = '⚖️ '; }
  else if (pendingRed) { cls = 'is-overdue'; prefix = '⚠ '; }
  else if (dl === 0) { cls = 'is-today'; prefix = 'आज • '; }
  else if (dl === 1) { cls = 'is-tmrw'; prefix = 'कल • '; }
  return `<span class="case-date-inline-badge ${cls}">${prefix}${escapeHtml(hiDay)}, ${dd} ${mon} ${yr}</span>`;
}

function buildCompactCaseTableHtml(items, opts = {}) {
  const today = todayStr(0), q = opts.highlightQuery || '', idPrefix = opts.idPrefix || 'tb';
  const keepOrder = Boolean(opts.preserveOrder);
  const ordered = keepOrder
    ? [...items]
    : [...items].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (a.date || '9999-99-99').localeCompare(b.date || '9999-99-99') || (a.time || '').localeCompare(b.time || '') || (a.title || '').localeCompare(b.title || ''));

  const dateColorIdx = {};
  let palSeq = 0;
  for (const t of ordered) {
    const dk = t.date || 'NO_DATE';
    if (!(dk in dateColorIdx)) {
      dateColorIdx[dk] = palSeq % 8;
      palSeq++;
    }
  }

  const rowsHtml = ordered.map((t, idx) => {
    const dk = t.date || 'NO_DATE';
    const pal = dateColorIdx[dk] || 0;
    const isOpen = expandedCaseIds.has(Number(t.id)) || Boolean(opts.forceOpenSingle && ordered.length === 1);
    const pendingRed = isDateUpdatePending(t);
    const isDisp = (t.status === 'disposed' || t.disposed);
    const dateBadge = buildInlineCaseDateBadgeHtml(t, today);

    const conv = t.section ? convertLegalSectionsSerial(t.section, false) : null;
    const secInline = t.section
      ? `<span class="tbl-inline-sec">u/s ${highlightMatchHtml(t.section, q)}</span>${conv ? ` <span class="tbl-inline-conv">⇄ ${escapeHtml(conv.compactBadge)}</span>` : ''}`
      : '';
    const metaParts = [
      t.caseNo ? `<span style="color:var(--primary); font-weight:800;">वाद सं. ${highlightMatchHtml(t.caseNo, q)}</span>` : '',
      secInline,
      t.court ? `<span>🏛 ${highlightMatchHtml(t.court, q)}</span>` : '',
      t.stage ? `<span>${highlightMatchHtml(t.stage, q)}</span>` : ''
    ].filter(Boolean).join(' • ');

    const rowCls = `dt-pal-${pal} ${pendingRed ? 'demand-red' : ''} ${isDisp ? 'disposed-case' : ''} ${isOpen ? 'is-open' : ''}`;
    const mainRow = `<tr class="case-tbl-row ${rowCls}" onclick="toggleTableCaseExpand(${t.id})">
      <td class="tbl-sno">${idx + 1}</td>
      <td class="tbl-main-cell">
        <div class="tbl-title-date-row">
          <span class="tbl-title-name">${t.pinned ? "📌 " : ""}${highlightMatchHtml(t.title, q)} ${getCustodyBailBadgeHtml(t)}${getClientArrivedBadgeHtml(t)}</span>
          ${dateBadge}
        </div>
        <div class="tbl-meta-inline">${metaParts || escapeHtml(t.person || '-')}</div>
      </td>
      <td class="tbl-act-cell">${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button type="button" class="intl-quick-slip-btn" style="width:30px;height:30px;font-size:0.82rem;" title="पेशी पर्ची" onclick="event.stopPropagation(); openPeshiParchiModal(${t.id})">🎫</button>` : (isOpen ? '▴' : '▾')}</td>
    </tr>`;
    const detailRow = isOpen ? `<tr class="case-tbl-detail-row"><td colspan="3">${buildCaseCompleteDrawerHtml(t, idPrefix)}</td></tr>` : '';
    return mainRow + detailRow;
  }).join('');

  return `<div class="case-tbl-wrap"><table class="case-compact-table">
    <colgroup><col class="col-sno"><col class="col-main"><col class="col-act"></colgroup>
    <thead><tr><th class="tbl-sno">#</th><th>मुकदमा नाम व नियत दिन/तारीख • वाद सं. • धारा</th><th></th></tr></thead>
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
  const histHtml = histCount ? `<div class="history-box" id="${histDomId}"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;"><b>📜 तिथिवार कार्यवाही व स्टेज प्रगति:</b><button type="button" class="btn btn-soft btn-sm" style="min-height:24px; padding:2px 8px; font-size:0.71rem;" onclick="openCaseProceedingModal(${t.id})">✏️ एडिट / नया जोड़ें</button></div>` + [...t.history].reverse().map(h => `• <b>${niceDate(h.date)}</b>: ${escapeHtml(h.todayWork || h.orderSummary || h.stage || '')}${h.prevStage && h.stage && h.prevStage !== h.stage ? ` <span style="color:var(--primary); font-weight:800;">[${escapeHtml(h.prevStage)} → ${escapeHtml(h.stage)}]</span>` : (h.stage ? ` <span style="color:var(--primary);">[${escapeHtml(h.stage)}]</span>` : '')}${h.nextDate ? ` → अगली तिथि: <b>${niceDate(h.nextDate)}</b>` : ''}`).join('<br>') + `</div>` : '';

  const secConvDrawerHtml = _secConvDrawer
    ? `<div class="drawer-sec-conv-strip"><b>⚖️ ${escapeHtml(_secConvDrawer.serialText)}</b><div class="sec-conv-pairs" style="margin-top:4px;">${_secConvDrawer.allDetailed.map(x => `<span class="sec-pair-chip">${escapeHtml(x.src)}→<b>${escapeHtml(x.dst)} ${escapeHtml(x.targetAct)}</b> <small style="color:var(--muted); font-weight:600;">(${escapeHtml((x.desc || '').split('(')[0].trim())})</small></span>`).join('')}</div></div>`
    : '';
  return `<div style="padding-top:10px;">
    <div class="case-pills" style="margin-top:0;">${pills.join('')}</div>
    ${secConvDrawerHtml}
    ${feePillHtml}${buildCasePromiseBadgeHtml(t.id)}${statsPillHtml}${rsvpDiaryPill}${ordSumHtml}${oppStripHtml}${holBadge}
    ${(t.status === 'disposed' || t.disposed) ? `<div class="order-summary-strip" style="border-left-color:#7C3AED; background:rgba(124,58,237,0.11); margin-bottom:6px;"><b>⚖️ मुकदमा निस्तारित (${escapeHtml(t.disposalType || 'Disposed')}):</b> ${niceDate(t.disposalDate || t.date)}${t.disposalNotes ? '<br>' + escapeHtml(t.disposalNotes) : ''}</div>` : ''}
    <div class="case-dock">
      ${(!isArc && t.status !== 'disposed' && t.repeat === 'once' && hasPerm('act_update_date')) ? `<button class="btn ${pendingRed ? 'btn-danger' : 'btn-primary'} btn-sm" onclick="openNextDateModal(${t.id})">${SVG.cal} Next Date</button>` : ''}
      ${(t.type === 'court' && t.status !== 'disposed' && hasPerm('act_share_portal')) ? `<button class="btn btn-wa btn-sm" onclick="openPeshiParchiModal(${t.id})">🎫 पेशी पर्ची</button>` : (!isArc && t.status !== 'disposed' && hasPerm('act_share_portal') ? buildWaButton(t, 'WhatsApp') : '')}
      ${(t.type === 'court' && hasPerm('act_share_portal')) ? `<button class="btn btn-outline btn-sm" onclick="openClientShareModal(${t.id})">${SVG.phoneApp} Portal</button>` : ''}
      ${t.type === 'court' ? `<button class="btn btn-soft btn-sm" onclick="toggleCasePin(${t.id})">${t.pinned ? '📌 Pinned' : '📌 Pin'}</button>` : ''}
      ${(t.type === 'court' && hasPerm('act_edit_case')) ? (t.status === 'disposed' ? `<button class="btn btn-primary btn-sm" onclick="restoreTask(${t.id})">↩ Reopen Case</button>` : `<button class="btn btn-soft btn-sm" style="border-color:rgba(124,58,237,0.45); color:#7C3AED;" onclick="openDisposeCaseModal(${t.id})">⚖️ Dispose</button>`) : ''}
      <button class="btn btn-soft btn-sm" onclick="document.getElementById('${moreDomId}')?.classList.toggle('open')">${SVG.more} More${Number(t.unreadClientMsgs || 0) > 0 && hasPerm('view_messages') ? `<span class="unread-dot-badge">${t.unreadClientMsgs}</span>` : ''}</button>
    </div>
    <div class="more-panel" id="${moreDomId}">
      ${(t.type === 'court' && hasPerm('view_cases')) ? `<button class="btn btn-soft btn-sm" onclick="openCourtDraftModal(${t.id})">📜 Draft</button>` : ''}
      ${(t.type === 'court' && hasPerm('act_add_fee')) ? `<button class="btn btn-soft btn-sm" onclick="openQuickCaseFeeModal(${t.id})">${SVG.wallet} Fee</button>` : ''}
      ${(t.type === 'court' && hasPerm('view_cases')) ? `<button class="btn btn-outline btn-sm" onclick="openCaseProceedingModal(${t.id})">📜 कार्यवाही/स्टेज (${(t.history || []).length})</button>` : ''}
      ${(t.type === 'court' && (hasPerm('view_fees') || hasPerm('view_expenses') || hasPerm('view_cashbook'))) ? `<button class="btn btn-outline btn-sm" onclick="openCaseFinancialLedgerModal(${t.id})">📒 केस हिसाब</button>` : ''}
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

// INTERNATIONAL COMPACT CARD ROW (Case Name + Day & Date ALWAYS together on Top Line!)
function buildInternationalCaseRowHtml(t, opts = {}) {
  const today = todayStr(0), isArc = t.status === 'done', doneToday = (!isArc && t.repeat !== 'once' && t.lastCompletedDate === today), pendingRed = isDateUpdatePending(t);
  const forceOpen = Boolean(opts.forceOpen || expandedCaseIds.has(Number(t.id)));
  const q = opts.highlightQuery || '';
  const idPrefix = opts.idPrefix || 'h';

  let cls = '';
  if (t.status === 'disposed' || t.disposed) cls = 'disposed-case';
  else if (isArc || doneToday) cls = 'done-today';
  else if (pendingRed) cls = 'demand-red';
  else if (t.date === today) cls = 'today';

  const caseNoDisplay = t.caseNo ? `वाद सं. ${highlightMatchHtml(t.caseNo, q)}` : (t.crimeNo ? 'Cr. ' + highlightMatchHtml(t.crimeNo, q) : `#${String(t.id).slice(-4)}`);
  const _secConvRow = t.section ? convertLegalSectionsSerial(t.section) : null;
  const secDisplay = t.section
    ? `<span class="intl-sec-tag">u/s ${highlightMatchHtml(t.section, q)}</span>${_secConvRow ? `<span class="intl-sec-conv-tag" title="${escapeHtml(_secConvRow.pairedText)}">⇄ ${escapeHtml(_secConvRow.compactBadge)}</span>` : ''}`
    : '';
  const dispTag = (t.status === 'disposed' || t.disposed) ? `<span class="disposal-pill">⚖️ ${escapeHtml((t.disposalType || 'Disposed').split('(')[0].trim())}</span>` : '';
  const unreadDot = (Number(t.unreadClientMsgs || 0) > 0 && hasPerm('view_messages')) ? `<span class="unread-dot-badge" style="margin-left:2px;">${t.unreadClientMsgs}</span>` : '';
  const dateBadge = buildInlineCaseDateBadgeHtml(t, today);

  return `<div class="intl-row-wrap ${cls} ${forceOpen ? 'is-expanded' : ''}" data-cid="${t.id}">
    <div class="intl-row-head" onclick="toggleCaseRowExpand(${t.id})">
      <div class="intl-row-main">
        <div class="tbl-title-date-row" style="margin-bottom:4px;">
          <div class="intl-title-line" style="flex:1 1 auto; min-width:0; white-space:normal;">${t.pinned ? '📌 ' : ''}${highlightMatchHtml(t.title, q)}${unreadDot}</div>
          ${dateBadge}
        </div>
        <div class="intl-row-meta-top" style="margin-bottom:0;">
          <span class="intl-caseno-tag">${caseNoDisplay}</span>
          ${secDisplay}
          ${t.court ? `<span style="font-size:0.72rem; color:var(--muted); font-weight:700;">🏛 ${highlightMatchHtml(t.court, q)}</span>` : ''}
          ${dispTag}
        </div>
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
    ? `*आज की कोर्ट सूची (${niceHindiFullDate(today)})*\n_${getActiveFirmEn()}_\n\n` + todayCases.map((c, i) => `${i + 1}. ${c.title}${c.court ? ' (' + c.court + ')' : ''}${c.section ? ' • u/s ' + c.section : ''}${c.stage ? ' • ' + c.stage : ''}`).join('\n')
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
  return `*आगामी 7 दिनों की तिथिवार कोर्ट सूची*\n_${getActiveFirmEn()}_\n\n` + lines.join('\n');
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
  renderDataSafetyHeartbeat();
  renderIncompleteFileScanner(false);
  renderVisitorLeads();
  renderVictoryBoard();
  renderFeePromiseBanner();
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
  const newObj = { id: newId, type: document.getElementById('tType').value, repeat: document.getElementById('tRepeat').value, title, court: document.getElementById('tCourt').value.trim(), caseNo: document.getElementById('tCaseNo').value.trim(), section: document.getElementById('tSection').value.trim(), policeStation: (document.getElementById('tPoliceStation')?.value || '').trim(), crimeNo: (document.getElementById('tCrimeNo')?.value || '').trim(), stage: stageVal, coParties: mergedCoStr, coPartyContacts: extraContacts, oppName: document.getElementById('tOppName').value.trim(), oppPhone: document.getElementById('tOppPhone').value.trim(), oppChamber: (document.getElementById('tOppChamber')?.value || '').trim(), lastOrderSummary: initOrdSum, custodyDate: (document.getElementById('tCustodyDate')?.value || '').trim(), bailLimitDays: Number(document.getElementById('tBailLimitDays')?.value || 60), pinned: false, date: dateVal, time: timeVal, person: document.getElementById('tPerson').value.trim(), phone: document.getElementById('tPhone').value.trim(), status: 'pending', lastCompletedDate: null, officialMessages: [], history: [{ date: dateVal, stage: stageVal || 'Initial Entry', orderSummary: initOrdSum }] };
  ensureCaseSecurityKeys(newObj);
  tasks.push(newObj);
  storeSet('sarthi_v3_tasks', tasks);
  if (newObj.type === 'court' && (initFeeTotal > 0 || initFeePaid > 0)) {
    const fTot = initFeeTotal > 0 ? initFeeTotal : initFeePaid;
    feeLedger.unshift({ id: Date.now() + 1, caseId: newId, client: title, miscDetail: '', phone: newObj.phone || '', totalFee: fTot, receivedFee: initFeePaid, date: todayStr(0), mode: 'Cash', note: 'Initial Case Fee', payments: initFeePaid > 0 ? [{ date: todayStr(0), amt: initFeePaid, mode: 'Cash', note: 'Initial Payment' }] : [] });
    storeSet('asr_v5_fees', feeLedger);
  }
  ['tTitle', 'tCourt', 'tCaseNo', 'tSection', 'tPoliceStation', 'tCrimeNo', 'tStage', 'tCoParties', 'tOppName', 'tOppPhone', 'tOppChamber', 'tPerson', 'tPhone', 'tFeeTotal', 'tFeePaid', 'tOrderSummary', 'tCustodyDate'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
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
  document.getElementById('edOppName').value = t.oppName || ''; document.getElementById('edOppPhone').value = t.oppPhone || ''; document.getElementById('edOppChamber').value = t.oppChamber || ''; document.getElementById('edOrderSummary').value = t.lastOrderSummary || ''; const _ecd = document.getElementById('edCustodyDate'); if (_ecd) _ecd.value = t.custodyDate || ''; const _ebd = document.getElementById('edBailLimitDays'); if (_ebd) _ebd.value = String(t.bailLimitDays || 60);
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
  t.oppName = (document.getElementById('edOppName')?.value || '').trim(); t.oppPhone = (document.getElementById('edOppPhone')?.value || '').trim(); t.oppChamber = (document.getElementById('edOppChamber')?.value || '').trim(); t.lastOrderSummary = (document.getElementById('edOrderSummary')?.value || '').trim(); t.custodyDate = (document.getElementById('edCustodyDate')?.value || '').trim(); t.bailLimitDays = Number(document.getElementById('edBailLimitDays')?.value || 60);
  storeSet('sarthi_v3_tasks', tasks); closeModal('editTaskModal');
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview(); refreshClientDropdowns();
  syncRemindersToSW();
  const pushEvt = (oldDate !== t.date) ? { type: 'date_update', caseTitle: t.title, date: t.date, stage: t.stage || '', at: new Date().toISOString() } : { type: 'refresh', caseTitle: t.title, at: new Date().toISOString() };
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_edit_case', 'edit_task', { caseId: t.id, patch: { title: t.title, date: t.date, time: t.time, court: t.court, caseNo: t.caseNo, section: t.section, policeStation: t.policeStation, crimeNo: t.crimeNo, stage: t.stage, person: t.person, phone: t.phone, coParties: t.coParties, coPartyContacts: t.coPartyContacts, oppName: t.oppName, oppPhone: t.oppPhone, oppChamber: t.oppChamber, lastOrderSummary: t.lastOrderSummary } }, `केस एडिट किया: ${t.title}`); }
  else { recordPrincipalAudit('case', `केस एडिट किया: ${t.title} (${niceDate(t.date)})`, t.id, t.title); autoSyncToCloud(t.id, null, pushEvt); }
  showToast('केस विवरण व धारा अपडेट + लाइव सिंक!');
}
function openDateInputPicker(el) {
  if (!el) return;
  try {
    void el.offsetHeight;
    el.focus({ preventScroll: true });
    if (typeof el.showPicker === 'function') {
      el.showPicker();
      return;
    }
  } catch (e) {}
  try { el.focus(); el.click(); } catch (e2) {}
}

function openNextDateModal(id, autoOpenCalendar = true) {
  if (!requirePerm('act_update_date')) return;
  const t = tasks.find(x => x.id === id); if (!t) return; modalTaskId = id;
  const caseNoTxt = t.caseNo ? ` • वाद सं.: ${t.caseNo}` : (t.crimeNo ? ` • अपराध सं.: ${t.crimeNo}` : '');
  document.getElementById('modalCaseTitle').textContent = `${t.title}${caseNoTxt}${t.court ? ' (' + t.court + ')' : ''}`;
  const prevBox = document.getElementById('modalPrevStatusBox');
  if (prevBox) {
    const histArr = Array.isArray(t.history) ? [...t.history].reverse() : [];
    const recentHist = histArr.slice(0, 4).map(h => `• ${niceDate(h.date)}: ${escapeHtml(h.todayWork || h.orderSummary || h.stage || 'पेशी')}`).join('<br>');
    prevBox.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px; flex-wrap:wrap;">
        <div><b>पहले की स्थिति:</b> नियत तिथि: <b>${niceHindiFullDate(t.date)}</b> • स्टेज: <b style="color:var(--primary);">${escapeHtml(t.stage || 'दर्ज नहीं')}</b></div>
        <button type="button" class="btn btn-soft btn-sm" style="min-height:24px; padding:2px 8px; font-size:0.71rem;" onclick="openCaseProceedingModal(${t.id})">📜 पूरी हिस्ट्री (${histArr.length})</button>
      </div>`
      + (t.lastOrderSummary ? `<div style="margin-top:3px;"><b>पिछली कार्यवाही:</b> ${escapeHtml(t.lastOrderSummary)}</div>` : '')
      + (recentHist ? `<div style="margin-top:4px; padding-top:4px; border-top:1px dashed var(--border-strong); font-size:0.75rem; line-height:1.45;"><b>पिछली तारीखें:</b><br>${recentHist}</div>` : '');
  }
  document.getElementById('modalStage').value = suggestNextLegalStage(t.stage || '');
  const osEl = document.getElementById('modalOrderSummary'); if (osEl) osEl.value = '';
  document.getElementById('modalSection').value = t.section || '';
  document.getElementById('modalPoliceStation').value = t.policeStation || '';
  document.getElementById('modalCrimeNo').value = t.crimeNo || '';
  const dtEl = document.getElementById('modalCustomDate');
  if (dtEl) dtEl.value = getNext7WorkingDays(todayStr(0), false)[0].iso;
  document.getElementById('modalHolidayWarn').innerHTML = '';
  render7WorkingDayChips('modal7Workdays', 'modalCustomDate', 'modalHolidayWarn');
  updateLiveSectionConvPreview('modalSection', 'modalSectionConvPreview');
  openModal('nextDateModal');
  // Synchronously invoke native calendar picker inside the exact user click gesture!
  if (autoOpenCalendar && dtEl) {
    openDateInputPicker(dtEl);
  }
}
function confirmNextDate() {
  if (!requirePerm('act_update_date')) return;
  const t = tasks.find(x => x.id === modalTaskId); if (!t) return;
  const nd = document.getElementById('modalCustomDate').value; if (!nd) return;
  hapticTap(15);
  ensureCaseSecurityKeys(t);
  const prevStage = t.stage || '';
  const prevDate = t.date || todayStr(0);
  const newStage = document.getElementById('modalStage').value.trim() || prevStage || 'Next Date Fixed';
  const sec = document.getElementById('modalSection').value.trim();
  const ps = document.getElementById('modalPoliceStation').value.trim();
  const cr = document.getElementById('modalCrimeNo').value.trim();
  const ordSum = (document.getElementById('modalOrderSummary')?.value || '').trim();
  t.history = Array.isArray(t.history) ? t.history : [];
  // Record exact hearing day proceeding entry with stage transition & next date!
  const hearingIso = prevDate <= todayStr(0) ? prevDate : todayStr(0);
  const existingIdx = t.history.findIndex(h => h && h.date === hearingIso && h.isProceeding);
  const entry = {
    id: 'h_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    isProceeding: true,
    date: hearingIso,
    prevStage,
    stage: newStage,
    todayWork: ordSum || `अगली तिथि ${niceDate(nd)} नियत`,
    orderSummary: ordSum || `अगली तिथि ${niceDate(nd)} नियत`,
    nextDate: nd,
    updatedAt: new Date().toISOString()
  };
  if (existingIdx !== -1) t.history[existingIdx] = entry;
  else t.history.push(entry);
  t.lastProceedingDate = hearingIso;
  if (ordSum) t.lastOrderSummary = ordSum;
  t.date = nd; t.stage = newStage; if (sec) t.section = sec; if (ps) t.policeStation = ps; if (cr) t.crimeNo = cr; t.status = 'pending';
  storeSet('sarthi_v3_tasks', tasks); closeModal('nextDateModal');
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview();
  syncRemindersToSW();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_update_date', 'update_date', { caseId: t.id, date: nd, stage: newStage, section: sec, policeStation: ps, crimeNo: cr, orderSummary: ordSum }, `${t.title}: ${ordSum || 'अगली तारीख'} → ${niceDate(nd)} (${newStage})`); }
  else { recordPrincipalAudit('case', `कार्यवाही व तारीख अपडेट: ${t.title} → ${niceDate(nd)} | स्टेज: ${prevStage ? prevStage + ' → ' : ''}${newStage}${ordSum ? ' | आज: ' + ordSum : ''}`, t.id, t.title); autoSyncToCloud(t.id, null, { type: 'date_update', caseTitle: t.title, date: nd, stage: t.stage || '', at: new Date().toISOString() }); }
  showToast(isCloudConfigured() ? '✔ कार्यवाही, नई स्टेज व अगली तारीख अपडेट + क्लाइंट पोर्टल सिंक!' : '✔ कार्यवाही, नई स्टेज व अगली तारीख अपडेट हो गई!');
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
let _pdfJsPromise = null;
function loadPdfJsLib() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (_pdfJsPromise) return _pdfJsPromise;
  const cdns = [
    { lib: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', worker: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js' },
    { lib: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', worker: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js' }
  ];
  _pdfJsPromise = (async () => {
    for (const c of cdns) {
      try {
        await new Promise((resolve, reject) => {
          const sc = document.createElement('script'); sc.src = c.lib;
          sc.onload = () => resolve(); sc.onerror = () => reject(new Error('CDN failed'));
          document.head.appendChild(sc);
        });
        if (window.pdfjsLib) { window.pdfjsLib.GlobalWorkerOptions.workerSrc = c.worker; return window.pdfjsLib; }
      } catch (e) {}
    }
    _pdfJsPromise = null;
    throw new Error('PDF.js offline');
  })();
  return _pdfJsPromise;
}

window._offlinePdfState = { pdf: null, renderedUpTo: 0 };

async function renderNextOfflinePdfBatch(batchSize = 20) {
  const st = window._offlinePdfState;
  const box = document.getElementById('offlinePdfCanvasBox');
  if (!st || !st.pdf || !box) return;
  document.getElementById('offlinePdfMoreBtn')?.remove();
  const startP = st.renderedUpTo + 1;
  const endP = Math.min(st.pdf.numPages, st.renderedUpTo + batchSize);
  for (let pNum = startP; pNum <= endP; pNum++) {
    const page = await st.pdf.getPage(pNum);
    const vp = page.getViewport({ scale: 1.4 });
    const cv = document.createElement('canvas');
    cv.width = vp.width; cv.height = vp.height;
    await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    box.appendChild(cv);
    st.renderedUpTo = pNum;
  }
  if (st.renderedUpTo < st.pdf.numPages) {
    const more = document.createElement('button');
    more.id = 'offlinePdfMoreBtn'; more.type = 'button'; more.className = 'btn btn-primary btn-sm'; more.style.marginTop = '8px';
    more.textContent = `अगले पेज लोड करें (${st.renderedUpTo}/${st.pdf.numPages} पेज)`;
    more.onclick = () => renderNextOfflinePdfBatch(20);
    box.appendChild(more);
  }
}

async function openStoredBlob(s, k) {
  const rec = await dbGet(s, k);
  if (!rec || !rec.blob) { showToast('फ़ाइल नहीं मिली।'); return; }
  const blob = rec.blob, fname = rec.name || 'Document.pdf';
  const isPdf = (blob.type && blob.type.includes('pdf')) || /\.pdf$/i.test(fname);
  const isImg = (blob.type && blob.type.startsWith('image/')) || /\.(png|jpe?g|webp|gif)$/i.test(fname);
  const blobUrl = URL.createObjectURL(blob);

  const titleEl = document.getElementById('baPdfModalTitle');
  const metaEl = document.getElementById('baPdfModalMeta');
  const bodyEl = document.getElementById('baPdfBodyBox');
  const prevWrap = document.getElementById('baInlinePreviewWrap');
  if (prevWrap) prevWrap.style.display = 'none';
  if (titleEl) titleEl.textContent = isPdf ? `📄 ${fname}` : `🖼 ${fname}`;
  if (metaEl) metaEl.textContent = `ऑफलाइन सेव फ़ाइल (${(blob.size / 1024).toFixed(0)} KB)`;
  window._activeOfflineBlob = { blob, fname, blobUrl };

  if (isImg && bodyEl) {
    bodyEl.innerHTML = `<div style="text-align:center;">
      <img src="${blobUrl}" style="max-width:100%; max-height:60vh; border-radius:12px; border:1px solid var(--border);" />
      <div class="row" style="margin-top:10px;">
        <a class="btn btn-primary btn-sm" href="${blobUrl}" download="${escapeHtml(fname)}">📥 डाउनलोड करें</a>
        <button type="button" class="btn btn-outline btn-sm" onclick="shareActiveOfflineBlob()">📲 अन्य ऐप में खोलें</button>
      </div></div>`;
    openModal('bareActPdfModal');
    return;
  }

  if (isPdf && bodyEl) {
    bodyEl.innerHTML = `<div class="row" style="margin-bottom:9px;">
        <button type="button" class="btn btn-primary btn-sm" onclick="shareActiveOfflineBlob()">📲 फोन PDF रीडर में खोलें</button>
        <a class="btn btn-outline btn-sm" href="${blobUrl}" download="${escapeHtml(fname)}">📥 डाउनलोड PDF</a>
      </div>
      <div class="pdf-canvas-pages" id="offlinePdfCanvasBox"><div style="padding:20px; color:#1E3A8A; font-weight:800;">📄 ऑफलाइन PDF सफेद पेजों पर खुल रहा है...</div></div>`;
    openModal('bareActPdfModal');
    try {
      const pdfjs = await loadPdfJsLib();
      const buf = await blob.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: buf }).promise;
      const box = document.getElementById('offlinePdfCanvasBox');
      if (!box) return;
      box.innerHTML = '';
      window._offlinePdfState = { pdf, renderedUpTo: 0 };
      await renderNextOfflinePdfBatch(20);
    } catch (err) {
      const box = document.getElementById('offlinePdfCanvasBox');
      if (box) box.innerHTML = `<div style="padding:18px; text-align:center; color:#0F172A; font-weight:700;">ऑफलाइन मोड में ऊपर <b>"📲 फोन PDF रीडर में खोलें"</b> या <b>"📥 डाउनलोड PDF"</b> दबाकर अपने फोन के PDF रीडर में सीधे पढ़ें।</div>`;
    }
    return;
  }
  const a = document.createElement('a'); a.href = blobUrl; a.download = fname; a.click();
}

async function shareActiveOfflineBlob() {
  const rec = window._activeOfflineBlob;
  if (!rec || !rec.blob) return;
  try {
    const file = new File([rec.blob], rec.fname, { type: rec.blob.type || 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: rec.fname });
      return;
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = rec.blobUrl; a.download = rec.fname; a.click();
  showToast('📥 फ़ाइल डाउनलोड हो गई — अपने PDF रीडर में खोलें!');
}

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
  const adv = getActiveAdvName();
  const role = settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law';
  const addr = getActiveChamberAddrEn();
  const phone = settings.vcPhone || '';
  const box = document.getElementById('visitingCardPreview');

  let frontInner = '';
  if (activeVcDesign === 1) {
    frontInner = `<div class="vc-top"><span class="vc-firm">${escapeHtml(getActiveFirmEn())}</span><span class="vc-monogram">${escapeHtml(getActiveFirmMonogram())}</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else if (activeVcDesign === 2) {
    frontInner = `<div class="vc-top"><span class="vc-firm">${escapeHtml(getActiveFirmEn())}</span><span class="vc-monogram">EST. LAW</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div class="vc-contact-box"><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else if (activeVcDesign === 3) {
    frontInner = `<div class="vc-top"><span class="vc-monogram">${escapeHtml(getActiveFirmMonogram())}</span><span class="vc-firm">${escapeHtml(getActiveFirmEn())}</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
  } else {
    frontInner = `<div class="vc-top"><span class="vc-monogram">${escapeHtml(getActiveFirmMonogram())}</span><span class="vc-firm">${escapeHtml(getActiveFirmEn())}</span></div><div><div class="vc-name">${escapeHtml(adv)}</div><div class="vc-role">${escapeHtml(role)}</div></div><div><div class="vc-row">${SVG.pin} <span>${escapeHtml(addr)}</span></div>${phone ? `<div class="vc-row">${SVG.phone} <span>${escapeHtml(phone)}</span></div>` : ''}</div>`;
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
  const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${adv}\nORG:${getActiveFirmEn()}\nTITLE:${role}\n${phone ? `TEL;TYPE=CELL:${phone}\n` : ''}ADR;TYPE=WORK:;;${addr};;;;\nEND:VCARD`;
  renderQrInto(document.getElementById('vcBackQr'), vcard);
}

function shareVisitingCardWA() {
  const txt = `*${getActiveAdvName()}*\n_${settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law'}_\n*${getActiveFirmEn()}*\nAddress: ${getActiveChamberAddrEn()}${settings.vcPhone ? `\nPhone: ${settings.vcPhone}` : ''}`;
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
  ctx.fillStyle = st.accent; ctx.font = `700 34px ${st.font}`; ctx.fillText(getActiveFirmEn().toUpperCase(), 96, 150);
  ctx.fillStyle = st.name; ctx.font = `700 78px ${st.font}`; ctx.fillText(adv, 96, 365);
  ctx.fillStyle = st.accent; ctx.font = '600 34px sans-serif'; ctx.fillText(role.toUpperCase(), 96, 435);
  ctx.strokeStyle = st.border; ctx.globalAlpha = 0.35; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(96, 515); ctx.lineTo(W - 96, 515); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.fillStyle = st.text; ctx.font = '500 34px sans-serif'; ctx.fillText('Chamber: ' + addr.slice(0, 72), 96, 610);
  if (phone) ctx.fillText('Contact:  ' + phone, 96, 680);
  ctx.fillStyle = st.accent; ctx.globalAlpha = 0.8; ctx.font = '700 26px sans-serif'; ctx.fillText(isIndependentChamber() ? `${getActiveFirmEn().toUpperCase()}  •  ADVOCATE CHAMBER` : 'ASR SMART JUNIOR  •  CREATION OF RAJVARDHAN AND ASSOCIATES', 96, H - 84);
  const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `${getActiveFirmEn().replace(/[^a-zA-Z0-9]+/g,'_')}_Card_${activeVcDesign}.png`; a.click();
  showToast('HD Visiting Card PNG saved!');
}

// ==================== 15. CLIENT DROPDOWN + MISC + UPI QR STATEMENT ====================
function switchAccountSub(sub, btn, fromBack = false) {
  const _prevSnap = (!fromBack && !_restoringNav && _activeAccSub !== sub) ? getCurrentNavSnapshot() : null;
  hapticTap(8);
  _activeAccSub = sub;
  ['fees', 'expenses', 'income', 'statement'].forEach(s => document.getElementById('acc-sub-' + s).style.display = s === sub ? 'block' : 'none');
  if (btn && btn.parentElement) { btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }
  if (sub === 'statement') renderClientStatement();
  if (sub === 'income') renderCashbook();
  saveCurrentNavState(_prevSnap);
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

// ==================== v46 CA-GRADE EXACT MONEY PARSING, ANTI-CORRUPTION & LEDGER INTEGRITY ====================
function parseMoneyAmount(rawVal) {
  if (rawVal === null || rawVal === undefined) return 0;
  let s = String(rawVal).trim();
  if (!s) return 0;
  const devMap = { '०':'0','१':'1','२':'2','३':'3','४':'4','५':'5','६':'6','७':'7','८':'8','९':'9' };
  s = s.replace(/[०-९]/g, ch => devMap[ch] || ch).replace(/[₹,\s]/g, '');
  const n = Number(s);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(n * 100) / 100;
}

function acquireMoneyLock() {
  const now = Date.now();
  if (now - _moneyActionLockMs < 450) return false;
  _moneyActionLockMs = now;
  return true;
}

// SINGLE SOURCE OF TRUTH SANITIZER: Ensures receivedFee ALWAYS equals sum(payments[]) — ZERO DRIFT, ZERO 500->5000 BUG!
function reconcileLedgerIntegrity(persistIfChanged = false) {
  let dirty = false;
  feeLedger = Array.isArray(feeLedger) ? feeLedger.filter(Boolean) : [];
  for (const f of feeLedger) {
    const cleanTot = parseMoneyAmount(f.totalFee);
    const cleanRec = parseMoneyAmount(f.receivedFee);
    if (f.totalFee !== cleanTot) { f.totalFee = cleanTot; dirty = true; }
    if (Array.isArray(f.payments) && f.payments.length > 0) {
      const cleanPays = [];
      for (const p of f.payments) {
        if (!p) continue;
        const pa = parseMoneyAmount(p.amt);
        if (pa > 0) cleanPays.push({ ...p, amt: pa, date: p.date || f.date || todayStr(0), mode: p.mode || f.mode || 'Cash' });
        else dirty = true;
      }
      f.payments = cleanPays;
      const sumP = Math.round(cleanPays.reduce((s, p) => s + p.amt, 0) * 100) / 100;
      if (f.receivedFee !== sumP) { f.receivedFee = sumP; dirty = true; }
    } else if (cleanRec > 0) {
      f.receivedFee = cleanRec;
      f.payments = [{ date: f.date || todayStr(0), recordedAt: f.recordedAt || '', amt: cleanRec, mode: f.mode || 'Cash', note: f.note || 'Fee Received' }];
      dirty = true;
    } else {
      if (f.receivedFee !== 0) { f.receivedFee = 0; dirty = true; }
      if (!Array.isArray(f.payments)) { f.payments = []; dirty = true; }
    }
    if (f.totalFee < f.receivedFee) { f.totalFee = f.receivedFee; dirty = true; }
  }

  expenseLedger = Array.isArray(expenseLedger) ? expenseLedger.filter(Boolean) : [];
  for (const e of expenseLedger) {
    const ea = parseMoneyAmount(e.amount);
    if (e.amount !== ea) { e.amount = ea; dirty = true; }
    if (!e.status) { e.status = 'paid'; dirty = true; }
    if (!e.date) { e.date = todayStr(0); dirty = true; }
  }

  cashbook = Array.isArray(cashbook) ? cashbook.filter(Boolean) : [];
  for (const c of cashbook) {
    const ca = parseMoneyAmount(c.amount);
    if (c.amount !== ca) { c.amount = ca; dirty = true; }
    if (c.type !== 'in' && c.type !== 'out') { c.type = 'out'; dirty = true; }
    if (!c.date) { c.date = todayStr(0); dirty = true; }
  }

  if (dirty && persistIfChanged) {
    storeSet('asr_v5_fees', feeLedger);
    storeSet('asr_v5_expenses', expenseLedger);
    storeSet('asr_v8_cashbook', cashbook);
  }
}

// Prevents accidental scroll-wheel changes & auto-selects edit number inputs so typing 400 replaces 500 cleanly (never 500400/5000)!
function attachNumberInputSafetyGuards() {
  if (window._asrNumGuardAttached) return;
  window._asrNumGuardAttached = true;
  document.addEventListener('wheel', (ev) => {
    const el = document.activeElement;
    if (el && el.tagName === 'INPUT' && el.type === 'number') el.blur();
  }, { passive: true });
  const editNumIds = new Set(['qmeAmtInput', 'edFeeTotal', 'edFeeRec', 'feePayAmt', 'cfqTotal', 'cfqAddPaid', 'eihTargetTotalInput']);
  document.addEventListener('focusin', (ev) => {
    const el = ev.target;
    if (el && el.tagName === 'INPUT' && el.type === 'number' && editNumIds.has(el.id)) {
      setTimeout(() => { try { el.select(); } catch (e) {} }, 25);
    }
  });
}

function renderAccountsAll() {
  reconcileLedgerIntegrity(false);
  renderCaAccountsDashboard();
  renderFeeList();
  renderExpenseList();
  renderCashbook();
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
  if (!acquireMoneyLock()) return;
  const t = tasks.find(x => x.id === quickCaseFeeId); if (!t) return;
  const newTotal = parseMoneyAmount(document.getElementById('cfqTotal').value);
  const addPaid = parseMoneyAmount(document.getElementById('cfqAddPaid').value);
  const mode = document.getElementById('cfqMode').value || 'Cash';
  const dt = document.getElementById('cfqDate').value || todayStr(0);
  const note = document.getElementById('cfqNote').value.trim() || 'Case Fee Update';

  if (newTotal <= 0 && addPaid <= 0) { showToast('तय कुल फीस या प्राप्त राशि भरें।'); return; }
  hapticTap(15);

  const existing = getFeesForCase(t);
  if (existing.length) {
    const primary = existing[0];
    primary.caseId = t.id;
    const otherTotals = existing.slice(1).reduce((s, f) => s + parseMoneyAmount(f.totalFee), 0);
    primary.payments = Array.isArray(primary.payments) ? primary.payments : [];
    if (addPaid > 0) {
      primary.payments.push({ date: dt, recordedAt: new Date().toISOString(), amt: addPaid, mode, note });
      primary.receivedFee = Math.round(primary.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
    }
    if (newTotal > 0) primary.totalFee = Math.max(primary.receivedFee, Math.max(0, newTotal - otherTotals));
    else if (primary.totalFee < primary.receivedFee) primary.totalFee = primary.receivedFee;
    if (!primary.phone && t.phone) primary.phone = t.phone;
  } else {
    feeLedger.unshift({
      id: Date.now(),
      caseId: t.id,
      client: t.title,
      miscDetail: '',
      phone: t.phone || '',
      totalFee: Math.max(newTotal, addPaid),
      receivedFee: addPaid,
      date: dt,
      recordedAt: new Date().toISOString(),
      mode,
      note,
      payments: addPaid > 0 ? [{ date: dt, recordedAt: new Date().toISOString(), amt: addPaid, mode, note }] : []
    });
  }

  storeSet('asr_v5_fees', feeLedger);
  closeModal('caseFeeQuickModal');
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) {
    sendAssociateActionToPrincipal('act_add_fee', 'quick_fee', { caseId: t.id, newTotal, addPaid, mode, dt, note }, `${t.title} की फीस अपडेट की (तय ₹${newTotal}, जमा +₹${addPaid})`);
    showToast('फीस प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!');
  } else {
    recordPrincipalAudit('finance', `केस फीस अपडेट की: ${t.title} (तय ₹${newTotal}, आज जमा ₹${addPaid})`, t.id, t.title);
    showToast(`✔ फीस अपडेट: ₹${addPaid.toLocaleString('en-IN')} दर्ज!`);
    syncFeeUpdateToClients(t.id, t.title, t.phone);
  }
}

function openEditFeeModal(id) {
  if (!requirePerm('act_edit_fee')) return;
  const f = feeLedger.find(x => Number(x.id) === Number(id)); if (!f) return;
  hapticTap(10);
  editFeeId = f.id;
  document.getElementById('edFeeTitle').textContent = f.miscDetail || f.client;
  const sel = document.getElementById('edFeeCaseSelect');
  const courtCases = tasks.filter(x => x.type === 'court');
  sel.innerHTML = `<option value="">-- Name/Phone से ऑटो-लिंक --</option>` +
    courtCases.map(c => `<option value="${c.id}" ${Number(f.caseId) === c.id ? 'selected' : ''}>${escapeHtml(c.title)}${c.person ? ' (' + escapeHtml(c.person) + ')' : ''}</option>`).join('');
  document.getElementById('edFeeTotal').value = parseMoneyAmount(f.totalFee);
  document.getElementById('edFeeRec').value = parseMoneyAmount(f.receivedFee);
  document.getElementById('edFeeMode').value = f.mode || 'Cash';
  document.getElementById('edFeePhone').value = f.phone || '';
  document.getElementById('edFeeNote').value = f.note || '';
  openModal('editFeeModal');
}

async function saveEditFee() {
  if (!requirePerm('act_edit_fee')) return;
  if (!acquireMoneyLock()) return;
  const f = feeLedger.find(x => Number(x.id) === Number(editFeeId)); if (!f) return;
  hapticTap(14);
  const newTotal = parseMoneyAmount(document.getElementById('edFeeTotal').value);
  const newRec = parseMoneyAmount(document.getElementById('edFeeRec').value);
  const linkedCaseVal = document.getElementById('edFeeCaseSelect').value;
  f.caseId = linkedCaseVal ? Number(linkedCaseVal) : null;
  f.mode = document.getElementById('edFeeMode').value || 'Cash';
  f.phone = document.getElementById('edFeePhone').value.trim();
  f.note = document.getElementById('edFeeNote').value.trim();

  // EXACT SINGLE-SOURCE-OF-TRUTH RECONCILIATION FOR payments[] (FIXES 500->400/4000 DRIFT FOREVER!)
  f.payments = Array.isArray(f.payments) ? f.payments.filter(p => p && parseMoneyAmount(p.amt) > 0) : [];
  if (newRec <= 0) {
    f.payments = [];
  } else if (f.payments.length <= 1) {
    const keepDate = (f.payments[0] && f.payments[0].date) ? f.payments[0].date : (f.date || todayStr(0));
    const keepTs = (f.payments[0] && f.payments[0].recordedAt) ? f.payments[0].recordedAt : new Date().toISOString();
    f.payments = [{ date: keepDate, recordedAt: keepTs, amt: newRec, mode: f.mode, note: f.note || 'Fee Received' }];
  } else {
    const curSum = Math.round(f.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
    const diff = Math.round((newRec - curSum) * 100) / 100;
    if (diff > 0) {
      f.payments.push({ date: todayStr(0), recordedAt: new Date().toISOString(), amt: diff, mode: f.mode, note: f.note || 'Updated Payment' });
    } else if (diff < 0) {
      let toCut = Math.abs(diff);
      for (let i = f.payments.length - 1; i >= 0 && toCut > 0; i--) {
        const curA = parseMoneyAmount(f.payments[i].amt);
        if (curA <= toCut) { toCut = Math.round((toCut - curA) * 100) / 100; f.payments.splice(i, 1); }
        else { f.payments[i].amt = Math.round((curA - toCut) * 100) / 100; toCut = 0; }
      }
    }
  }
  f.receivedFee = Math.round(f.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
  f.totalFee = Math.max(newTotal, f.receivedFee);

  storeSet('asr_v5_fees', feeLedger);
  closeModal('editFeeModal');
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) {
    sendAssociateActionToPrincipal('act_edit_fee', 'edit_fee', { feeId: f.id, patch: { caseId: f.caseId, totalFee: f.totalFee, receivedFee: f.receivedFee, payments: f.payments, mode: f.mode, phone: f.phone, note: f.note } }, `फीस एडिट की: ${f.client}`);
    showToast('फीस बदलाव लाइव सिंक हो गया!');
  } else {
    recordPrincipalAudit('finance', `फीस एडिट की: ${f.client} (जमा ₹${f.receivedFee} / तय ₹${f.totalFee})`, f.caseId, f.client);
    showToast(`✔ फीस अपडेट: जमा ₹${f.receivedFee.toLocaleString('en-IN')} / तय ₹${f.totalFee.toLocaleString('en-IN')}`);
    syncFeeUpdateToClients(f.caseId, f.client, f.phone);
  }
}

async function addFeeEntry() {
  if (!requirePerm('act_add_fee')) return;
  if (!acquireMoneyLock()) return;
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

  const totalFee = parseMoneyAmount(document.getElementById('feeTotal').value);
  const receivedFee = parseMoneyAmount(document.getElementById('feePaid').value);
  const date = document.getElementById('feeDate').value || todayStr(0), mode = document.getElementById('feeMode').value, phone = document.getElementById('feePhone').value.trim();
  if (totalFee <= 0 && receivedFee <= 0) { showToast('राशि भरें।'); return; }
  hapticTap(14);
  const finalTotal = Math.max(totalFee, receivedFee);
  const nowIso = new Date().toISOString();
  feeLedger.unshift({
    id: Date.now(), caseId: linkedCaseId, client, miscDetail, phone,
    totalFee: finalTotal, receivedFee, date, recordedAt: nowIso, mode, note,
    payments: receivedFee > 0 ? [{ date, recordedAt: nowIso, amt: receivedFee, mode, note: note || 'Fee Received' }] : []
  });
  storeSet('asr_v5_fees', feeLedger);
  ['feeClientNew', 'feeMiscDesc', 'feeMiscPerson', 'feePhone', 'feeTotal', 'feePaid', 'feeNote', 'feeClientSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('feeDate').value = todayStr(0); document.getElementById('feeClientSelect').value = ''; onFeeClientSelectChange();
  refreshAllAfterMoneyMutation();
  if (receivedFee > 0) showReceiptBanner(miscDetail || client, phone, receivedFee, Math.max(0, finalTotal - receivedFee), 'Professional Fee', date);
  if (isSharedAssociateMode()) {
    sendAssociateActionToPrincipal('act_add_fee', 'add_fee', { entry: feeLedger[0] }, `नई फीस दर्ज की: ${client} (₹${receivedFee}/${finalTotal})`);
    showToast('फीस प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!');
  } else {
    recordPrincipalAudit('finance', `फीस दर्ज की: ${client} (प्राप्त ₹${receivedFee} / तय ₹${finalTotal})`, linkedCaseId, client);
    showToast(`✔ फीस दर्ज: ₹${receivedFee.toLocaleString('en-IN')}`);
    syncFeeUpdateToClients(linkedCaseId, client, phone);
  }
}

function openFeePayModal(id) {
  if (!requirePerm('act_add_fee')) return;
  const f = feeLedger.find(x => Number(x.id) === Number(id)); if (!f) return; activeFeePayId = f.id;
  const due = Math.max(0, parseMoneyAmount(f.totalFee) - parseMoneyAmount(f.receivedFee));
  document.getElementById('feePayTitle').textContent = `${f.miscDetail || f.client} — Pending Fee: ₹${due.toLocaleString('en-IN')}`;
  document.getElementById('feePayAmt').value = due; document.getElementById('feePayDate').value = todayStr(0); document.getElementById('feePayNote').value = '';
  openModal('feePayModal');
}

async function confirmFeeInstallment() {
  if (!requirePerm('act_add_fee')) return;
  if (!acquireMoneyLock()) return;
  const f = feeLedger.find(x => Number(x.id) === Number(activeFeePayId)); if (!f) return;
  const amt = parseMoneyAmount(document.getElementById('feePayAmt').value);
  const dt = document.getElementById('feePayDate').value || todayStr(0);
  const note = document.getElementById('feePayNote').value.trim() || 'Installment';
  if (amt <= 0) { showToast('सही राशि (₹) भरें।'); return; }
  hapticTap(14);
  f.payments = Array.isArray(f.payments) ? f.payments : [];
  f.payments.push({ date: dt, recordedAt: new Date().toISOString(), amt, mode: 'Cash/UPI', note });
  f.receivedFee = Math.round(f.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
  if (parseMoneyAmount(f.totalFee) < f.receivedFee) f.totalFee = f.receivedFee;
  storeSet('asr_v5_fees', feeLedger); closeModal('feePayModal');
  refreshAllAfterMoneyMutation();
  showReceiptBanner(f.miscDetail || f.client, f.phone, amt, Math.max(0, f.totalFee - f.receivedFee), 'Professional Fee', dt);
  if (isSharedAssociateMode()) {
    sendAssociateActionToPrincipal('act_add_fee', 'fee_installment', { feeId: f.id, amt, dt, note }, `किश्त चढ़ाई: ${f.client} (₹${amt})`);
    showToast('किश्त प्रमुख अधिवक्ता को लाइव सिंक भेज दी गई!');
  } else {
    recordPrincipalAudit('finance', `फीस किश्त दर्ज की: ${f.client} (+₹${amt})`, f.caseId, f.client);
    showToast(`✔ ₹${amt.toLocaleString('en-IN')} फीस किश्त दर्ज!`);
    syncFeeUpdateToClients(f.caseId, f.client, f.phone);
  }
}

async function deleteFeeEntry(id) {
  if (!requirePerm('act_edit_fee')) return;
  if (!confirm('क्या आप इस फीस एंट्री को डिलीट करना चाहते हैं?')) return;
  const old = feeLedger.find(x => Number(x.id) === Number(id));
  if (old) softDeleteToTrash('fee', old);
  feeLedger = feeLedger.filter(x => Number(x.id) !== Number(id));
  storeSet('asr_v5_fees', feeLedger);
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode() && old) {
    sendAssociateActionToPrincipal('act_edit_fee', 'delete_fee', { feeId: id }, `फीस डिलीट की: ${old.client}`);
  } else {
    if (old) recordPrincipalAudit('finance', `फीस Trash में भेजी: ${old.client}`, old.caseId, old.client);
    showToast('🗑 फीस प्रविष्टि हटा दी गई!');
    syncFeeUpdateToClients(old ? old.caseId : null, old ? old.client : null, old ? old.phone : null);
  }
}

function renderFeeList() {
  const box = document.getElementById('feeListBox'); if (!box) return;
  if (!feeLedger.length) { box.innerHTML = '<p class="sub-note">अभी कोई फीस रिकॉर्ड दर्ज नहीं है।</p>'; return; }
  box.innerHTML = feeLedger.map(f => {
    const totF = parseMoneyAmount(f.totalFee), recF = parseMoneyAmount(f.receivedFee);
    const due = Math.max(0, totF - recF), paid = due === 0;
    const displayClient = f.client === 'Miscellaneous' ? `Miscellaneous${f.miscDetail ? ' — ' + f.miscDetail : ''}` : f.client;
    const msg = `*अधिकृत फीस विवरण — ${getActiveFirmHi()}*\nपक्षकार: ${displayClient}\nतय कुल फीस: ₹${totF.toLocaleString('en-IN')} | प्राप्त फीस: ₹${recF.toLocaleString('en-IN')} | *बकाया फीस: ₹${due.toLocaleString('en-IN')}*\nकृपया बकाया फीस समय पर जमा कराना सुनिश्चित करें।`;
    const ph = cleanPhone(f.phone), waHref = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    const payHist = (f.payments || []).map((p, pIdx) => `• ${niceDate(p.date)}: <b>₹${parseMoneyAmount(p.amt).toLocaleString('en-IN')}</b> (${escapeHtml(p.mode || 'Cash')}${p.note ? ' — ' + escapeHtml(p.note) : ''}) ${hasPerm('act_edit_fee') ? `<button type="button" class="v44-mini-ico-btn" style="height:22px; min-width:22px; font-size:0.68rem;" onclick="openQuickMoneyEditModal('fee', ${f.id}, ${pIdx})">✏️</button>` : ''}`).join('<br>');
    return `<div class="item-card ${paid ? 'done-today' : 'soon'}"><div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;"><div class="item-title" style="margin:0;">${escapeHtml(displayClient)}</div><span class="pill-tag ${paid ? 'saved' : 'red'}">${paid ? 'Settled' : 'Due ₹' + due.toLocaleString('en-IN')}</span></div><div class="item-meta" style="margin-top:6px;">तय: ₹${totF.toLocaleString('en-IN')} • प्राप्त: ₹${recF.toLocaleString('en-IN')} • ${niceDate(f.date)}${payHist ? '<br>' + payHist : ''}</div><div class="item-actions">${(!paid && hasPerm('act_add_fee')) ? `<button class="btn btn-primary btn-sm" onclick="openFeePayModal(${f.id})">${SVG.wallet} + Receive</button>` : ''}${hasPerm('act_edit_fee') ? `<button class="btn btn-soft btn-sm" onclick="openEditFeeModal(${f.id})">${SVG.edit} Edit</button>` : ''}${(hasPerm('act_share_portal') && hasPerm('view_client_phones')) ? `<a class="btn btn-wa btn-sm" href="${waHref}" target="_blank">${SVG.wa} WhatsApp</a>` : ''}${hasPerm('act_edit_fee') ? `<button class="btn btn-soft btn-sm" onclick="deleteFeeEntry(${f.id})">${SVG.trash}</button>` : ''}</div></div>`;
  }).join('');
}

function pickExpType(label, btn) { document.querySelectorAll('#expPresetChips .chip').forEach(c => c.classList.remove('active-filter')); if (btn) btn.classList.add('active-filter'); const inp = document.getElementById('expHead'); inp.value = label; if (!label) inp.focus(); }

function addExpenseEntry() {
  if (!requirePerm('act_manage_expense')) return;
  if (!acquireMoneyLock()) return;
  const selVal = document.getElementById('expClientSelect').value; let client = '', miscDetail = '', linkedCaseId = null;
  if (selVal === '__MISC__') { miscDetail = document.getElementById('expMiscDesc').value.trim(); if (!miscDetail) { showToast('Miscellaneous कार्य का नाम लिखें।'); return; } client = 'Miscellaneous'; }
  else if (selVal === '__NEW__') { client = document.getElementById('expClientNew').value.trim(); if (!client) { showToast('नए क्लाइंट का नाम लिखें।'); return; } }
  else if (selVal && selVal.startsWith('CASEID:')) { const mc = tasks.find(x => x.id === Number(selVal.slice(7))); client = mc ? mc.title : selVal; if (mc) linkedCaseId = mc.id; }
  else if (selVal) {
    client = selVal;
    const mc = tasks.find(x => x.type === 'court' && (normalizeMatchStr(x.title) === normalizeMatchStr(selVal) || normalizeMatchStr(x.person) === normalizeMatchStr(selVal)));
    if (mc) linkedCaseId = mc.id;
  } else { showToast('पहले क्लाइंट या Miscellaneous चुनें।'); return; }

  const head = document.getElementById('expHead').value.trim();
  const amount = parseMoneyAmount(document.getElementById('expAmt').value);
  const date = document.getElementById('expDate').value || todayStr(0);
  const status = document.getElementById('expStatus').value || 'paid';
  const phone = document.getElementById('expPhone').value.trim();
  if (!head || amount <= 0) { showToast('खर्चा प्राप्ति का विवरण और सही राशि (₹) भरें।'); return; }
  hapticTap(14);
  expenseLedger.unshift({ id: Date.now(), caseId: linkedCaseId, client, miscDetail, phone, head, amount, date, recordedAt: new Date().toISOString(), status, mode: 'Cash' });
  storeSet('asr_v5_expenses', expenseLedger);
  ['expClientNew', 'expMiscDesc', 'expAmt', 'expPhone', 'expClientSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('expDate').value = todayStr(0); document.getElementById('expStatus').value = 'paid';
  document.getElementById('expClientSelect').value = ''; onExpClientSelectChange();
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_expense', 'add_expense', { entry: expenseLedger[0] }, `खर्चा प्राप्ति दर्ज की: ${head} (₹${amount})`); }
  else { recordPrincipalAudit('finance', `खर्चा प्राप्ति (दैनिक आय): ${head} — +₹${amount} (${client})`, linkedCaseId, client); autoSyncToCloud(); }
  showToast(`✔ खर्चा प्राप्ति (आय) +₹${amount.toLocaleString('en-IN')} सेव हो गई!`);
}

function toggleExpenseStatus(id) {
  if (!requirePerm('act_manage_expense')) return;
  const e = expenseLedger.find(x => Number(x.id) === Number(id)); if (!e) return;
  e.status = e.status === 'paid' ? 'due' : 'paid';
  storeSet('asr_v5_expenses', expenseLedger);
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_expense', 'toggle_expense', { expId: id, status: e.status }, `खर्चा प्राप्ति स्थिति बदली: ${e.head} -> ${e.status}`); }
  else { recordPrincipalAudit('finance', `खर्चा प्राप्ति स्थिति बदली: ${e.head} (₹${e.amount}) → ${e.status === 'paid' ? 'प्राप्त (आय)' : 'बकाया'}`, e.caseId, e.client || ''); autoSyncToCloud(); }
}

function deleteExpenseEntry(id) {
  if (!requirePerm('act_manage_expense')) return;
  if (!confirm('क्या आप इस खर्चा प्राप्ति एंट्री को डिलीट करना चाहते हैं?')) return;
  const oldE = expenseLedger.find(x => Number(x.id) === Number(id));
  if (oldE) softDeleteToTrash('expense', oldE);
  expenseLedger = expenseLedger.filter(x => Number(x.id) !== Number(id));
  storeSet('asr_v5_expenses', expenseLedger);
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode() && oldE) { sendAssociateActionToPrincipal('act_manage_expense', 'delete_expense', { expId: id }, `खर्चा प्राप्ति डिलीट की: ${oldE.head}`); }
  else { if (oldE) recordPrincipalAudit('finance', `खर्चा प्राप्ति हटाई (डिलीट): ${oldE.head} — ₹${oldE.amount}`, oldE.caseId, oldE.client || ''); autoSyncToCloud(); }
  showToast('🗑 खर्चा प्राप्ति हटा दी गई!');
}

function renderExpenseList() {
  const box = document.getElementById('expenseListBox'); if (!box) return;
  if (!expenseLedger.length) { box.innerHTML = '<p class="sub-note">अभी कोई खर्चा प्राप्ति (दैनिक आय) दर्ज नहीं है।</p>'; return; }
  box.innerHTML = [...expenseLedger].sort((a, b) => (b.date || '').localeCompare(a.date || '') || Number(b.id || 0) - Number(a.id || 0)).map(e => {
    const isPaid = e.status === 'paid', who = e.client === 'Miscellaneous' ? `Miscellaneous${e.miscDetail ? ' — ' + e.miscDetail : ''}` : e.client;
    const dtFull = formatEntryDateDayTime(e.date, e.recordedAt, e.id);
    return `<div class="item-card ${isPaid ? 'done-today' : 'soon'}"><div style="display:flex; justify-content:space-between; align-items:center; gap:8px;"><div class="item-title" style="margin:0;">${escapeHtml(e.head)}</div><b style="color:${isPaid ? 'var(--ok)' : 'var(--accent)'};">${isPaid ? '+' : ''}₹${parseMoneyAmount(e.amount).toLocaleString('en-IN')}</b></div><div class="item-meta" style="margin-top:5px;"><b>${escapeHtml(who)}</b> • ${escapeHtml(dtFull)} • <b>${isPaid ? '✔ खर्चा प्राप्ति (दैनिक आय में शामिल)' : '⏳ बकाया'}</b></div>${hasPerm('act_manage_expense') ? `<div class="item-actions"><button class="btn btn-soft btn-sm" onclick="openQuickMoneyEditModal('expense_rec', ${e.id})">${SVG.edit} Edit</button><button class="btn btn-soft btn-sm" onclick="toggleExpenseStatus(${e.id})">${isPaid ? 'Mark Pending' : '✔ Mark Received'}</button><button class="btn btn-soft btn-sm" onclick="deleteExpenseEntry(${e.id})">${SVG.trash}</button></div>` : ''}</div>`;
  }).join('');
}

function addCashbookEntry() {
  if (!requirePerm('act_manage_cashbook')) return;
  if (!acquireMoneyLock()) return;
  const type = document.getElementById('cbType').value === 'in' ? 'in' : 'out';
  const date = document.getElementById('cbDate').value || todayStr(0);
  const title = document.getElementById('cbTitle').value.trim();
  const amount = parseMoneyAmount(document.getElementById('cbAmt').value);
  if (!title || amount <= 0) { showToast('विवरण और सही राशि (₹) भरें।'); return; }
  cashbook.unshift({ id: Date.now(), type, date, recordedAt: new Date().toISOString(), title, amount });
  storeSet('asr_v8_cashbook', cashbook);
  document.getElementById('cbTitle').value = ''; document.getElementById('cbAmt').value = '';
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_cashbook', 'add_cashbook', { entry: cashbook[0] }, `कैशबुक एंट्री: ${title} (₹${amount})`); }
  else { recordPrincipalAudit('finance', `कैशबुक (${type === 'in' ? 'अन्य आय' : 'दफ़्तर व्यय'}): ${title} — ₹${amount}`, null, ''); autoSyncToCloud(); }
  showToast(type === 'out' ? `✔ दफ़्तर व्यय −₹${amount.toLocaleString('en-IN')} दर्ज!` : `✔ अन्य आय +₹${amount.toLocaleString('en-IN')} दर्ज!`);
}

function deleteCashbook(id) {
  if (!requirePerm('act_manage_cashbook')) return;
  if (!confirm('क्या आप इस एंट्री को डिलीट करना चाहते हैं?')) return;
  const oldCb = cashbook.find(x => Number(x.id) === Number(id));
  cashbook = cashbook.filter(x => Number(x.id) !== Number(id));
  storeSet('asr_v8_cashbook', cashbook);
  refreshAllAfterMoneyMutation();
  if (isSharedAssociateMode()) { sendAssociateActionToPrincipal('act_manage_cashbook', 'delete_cashbook', { cbId: id }, `कैशबुक एंट्री हटाई`); }
  else { recordPrincipalAudit('finance', `कैशबुक एंट्री हटाई (डिलीट): ${oldCb ? oldCb.title + ' (₹' + oldCb.amount + ')' : ''}`, null, ''); autoSyncToCloud(); }
  showToast('🗑 एंट्री हटा दी गई!');
}

function renderCashbook() {
  const all = getAllChamberCashEntries();
  const totalIn = all.filter(r => r.isIncome).reduce((s, r) => s + r.amount, 0);
  const totalOut = all.filter(r => r.bucket === 'out').reduce((s, r) => s + r.amount, 0);
  const cbInEl = document.getElementById('cbTotalIn');
  if (cbInEl) cbInEl.textContent = '₹' + totalIn.toLocaleString('en-IN');
  const cbOutEl = document.getElementById('cbTotalOut');
  if (cbOutEl) cbOutEl.textContent = '₹' + totalOut.toLocaleString('en-IN');
  const box = document.getElementById('cashbookListBox'); if (!box) return;
  const rows = all.filter(r => r.bucket === 'out' || r.bucket === 'cb_in');
  if (!rows.length) { box.innerHTML = '<p class="sub-note">अभी कोई दफ़्तर व्यय या अन्य विविध आय दर्ज नहीं है।</p>'; return; }
  box.innerHTML = rows.slice(0, 60).map(r => buildChamberCashRowHtml(r)).join('');
}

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
      <div><b style="color:var(--primary); font-size:1.05rem;">${escapeHtml(getActiveFirmEn())}</b><br><small>Statement: ${escapeHtml(client)}</small></div>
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
  latestStatementText = `*${getActiveFirmEn()}*\nAccount Statement: *${client}*\nDate: ${niceDate(todayStr(0))}\n\n*A. Professional Fees:*\nAgreed: ₹${feeTotal} | Paid: ₹${feeRec} | *Fee Due: ₹${feeDue}*\n\n*B. Case Expenses:*\n${expText}\n*Expense Due: ₹${expDue}*\n\n*Net Balance Due: ₹${netBalance}*${upiId && netBalance > 0 ? `\n\nUPI ID for Payment: *${upiId}*` : ''}`;
}
function shareStatementWhatsApp() { if (!latestStatementText) { showToast('Select a client first.'); return; } window.open(`https://wa.me/?text=${encodeURIComponent(latestStatementText)}`, '_blank'); }
function showReceiptBanner(client, phone, got, due, label, dt) {
  const msg = `*अधिकृत फीस रसीद — ${getActiveFirmHi()}*\nपक्षकार: ${client}\nदिनांक ${niceDate(dt)} को ${label} मद में ₹${Number(got).toLocaleString('en-IN')} प्राप्त हुए। शेष बकाया: ₹${Number(due).toLocaleString('en-IN')}।`;
  const ph = cleanPhone(phone), href = ph ? `https://wa.me/${ph}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  document.getElementById('lastReceiptBox').innerHTML = `<div class="alert-box alert-green"><b>₹${Number(got).toLocaleString('en-IN')} Recorded!</b> (Balance: ₹${Number(due).toLocaleString('en-IN')})<div style="margin-top:8px; display:flex; gap:7px;"><a class="btn btn-wa btn-sm" href="${href}" target="_blank">${SVG.wa} WhatsApp Receipt</a><button class="btn btn-soft btn-sm" onclick="document.getElementById('lastReceiptBox').innerHTML=''">Dismiss</button></div></div>`;
}

// ==================== 16. BARE ACTS, 2027 HC CALENDAR & SMART SEC. 4 LIMITATION CALCULATOR ====================
function switchLibrarySub(sub, btn, fromBack = false) { const _prevSnap = (!fromBack && !_restoringNav && _activeLibSub !== sub) ? getCurrentNavSnapshot() : null; _activeLibSub = sub; ['acts', 'sections', 'cal2027'].forEach(s => document.getElementById('lib-sub-' + s).style.display = s === sub ? 'block' : 'none'); if (btn && btn.parentElement) { btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); } if (sub === 'cal2027') render2027Calendar(); saveCurrentNavState(_prevSnap); }
async function refreshSavedPdfIds() { savedPdfIds = new Set((await dbGetAll('bare_acts')).map(x => x.id)); }
function filterActs(cat, btn) { actCategoryFilter = cat; document.querySelectorAll('#actCatChips .chip').forEach(c => c.classList.remove('active-filter')); if (btn) btn.classList.add('active-filter'); renderBareActs(); }
let _activeBareActModalObj = null;
let _activeBareActViewingRules = false;
let _activeBareActEngine = 'gview';
let _baPdfWatchdogTimer = null;

function getBareActFallbackLinks(act, isRules = false) {
  const nameQ = isRules ? (act.rulesName || (act.en + ' Rules')) : act.en;
  const pdfUrl = isRules ? (act.rulesUrl || '') : (act.pdfUrl || '');
  const altPdfUrl = isRules ? (act.altRulesUrl || '') : (act.altPdfUrl || '');
  const ikUrl = (!isRules && act.ikUrl) ? act.ikUrl : `https://indiankanoon.org/search/?formInput=${encodeURIComponent(nameQ)}`;
  let indiaCodePage = (!isRules && act.indiaCodeUrl) ? act.indiaCodeUrl : `https://www.indiacode.nic.in/simple-search?query=${encodeURIComponent(act.en.replace(/\([^)]*\)/g, '').trim())}`;
  const m = String(act.pdfUrl || '').match(/bitstream\/(\d+\/\d+)/);
  if (m && !isRules && !act.indiaCodeUrl) indiaCodePage = `https://www.indiacode.nic.in/handle/${m[1]}`;
  return { pdfUrl, altPdfUrl, ikUrl, indiaCodePage, nameQ };
}

function openBareActPdfViewer(actId, showRules = false) {
  hapticTap(10);
  const allActs = [...MAJOR_BARE_ACTS, ...customActs];
  const act = allActs.find(a => a.id === actId);
  if (!act) return;
  _activeBareActModalObj = act;
  _activeBareActViewingRules = Boolean(showRules && act.rulesUrl);
  _activeBareActEngine = 'gview';
  renderActiveBareActPdfModal();
  openModal('bareActPdfModal');
}

function setBareActPdfEngine(eng) { _activeBareActEngine = eng || 'gview'; renderActiveBareActPdfModal(); }

function getBareActViewerFrameUrl(engine, primaryPdf, altPdf) {
  const target = (engine === 'alt_gview' && altPdf) ? altPdf : primaryPdf;
  if (!target) return '';
  if (engine === 'mozilla_pdfjs' && /\.pdf(\?|$|#)/i.test(target)) {
    return `https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(target)}`;
  }
  return `https://docs.google.com/viewer?url=${encodeURIComponent(target)}&embedded=true`;
}

function renderActiveBareActPdfModal() {
  const act = _activeBareActModalObj;
  if (!act) return;
  if (_baPdfWatchdogTimer) { clearTimeout(_baPdfWatchdogTimer); _baPdfWatchdogTimer = null; }
  const isRules = _activeBareActViewingRules && Boolean(act.rulesUrl);
  const { pdfUrl, altPdfUrl, ikUrl, indiaCodePage } = getBareActFallbackLinks(act, isRules);
  const titleEl = document.getElementById('baPdfModalTitle');
  const metaEl = document.getElementById('baPdfModalMeta');
  const bodyEl = document.getElementById('baPdfBodyBox');
  const prevWrap = document.getElementById('baInlinePreviewWrap');
  const frameEl = document.getElementById('baPdfFrame');

  if (prevWrap) prevWrap.style.display = 'none';
  if (frameEl) frameEl.src = 'about:blank';
  if (titleEl) titleEl.textContent = isRules ? `📜 ${act.rulesName || 'संबंधित नियमावली (Rules)'}` : `📖 ${act.en}`;
  if (metaEl) metaEl.textContent = isRules ? `${act.en} — अधिकृत नियमावली (Rules)` : `${act.hi}`;

  const isSaved = savedPdfIds.has(act.id);
  const activeUrl = (_activeBareActEngine === 'alt_gview' && altPdfUrl) ? altPdfUrl : pdfUrl;
  const frameUrl = getBareActViewerFrameUrl(_activeBareActEngine, pdfUrl, altPdfUrl);

  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="row" style="margin-bottom:8px; gap:6px;">
        ${pdfUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(pdfUrl)}" target="_blank" rel="noopener noreferrer">📄 सीधा फोन में PDF खोलें</a>` : ''}
        ${altPdfUrl && altPdfUrl !== pdfUrl ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(altPdfUrl)}" target="_blank" rel="noopener noreferrer">🔗 वैकल्पिक PDF लिंक</a>` : ''}
        <a class="btn btn-wa btn-sm" href="${escapeHtml(ikUrl)}" target="_blank" rel="noopener noreferrer">📖 सभी धाराएँ पढ़ें</a>
        ${act.rulesUrl ? `<button type="button" class="btn btn-accent btn-sm" onclick="switchBareActModalToRules()">${isRules ? '📖 मुख्य एक्ट' : '📜 नियमावली'}</button>` : ''}
      </div>
      ${isSaved && !isRules ? `<button type="button" class="btn btn-outline btn-full btn-sm" style="margin-bottom:8px;" onclick="openStoredBlob('bare_acts','${escapeHtml(act.id)}')">📂 फोन में सेव ऑफलाइन PDF खोलें (100% बिना इंटरनेट)</button>` : ''}
      ${frameUrl ? `
        <div class="pdf-engine-tabs">
          <button type="button" class="pdf-engine-tab ${_activeBareActEngine === 'gview' ? 'active' : ''}" onclick="setBareActPdfEngine('gview')">रीडर 1 (Google PDF)</button>
          ${altPdfUrl && /\.pdf(\?|$|#)/i.test(altPdfUrl) ? `<button type="button" class="pdf-engine-tab ${_activeBareActEngine === 'alt_gview' ? 'active' : ''}" onclick="setBareActPdfEngine('alt_gview')">रीडर 2 (Mirror PDF)</button>` : ''}
          <button type="button" class="pdf-engine-tab ${_activeBareActEngine === 'mozilla_pdfjs' ? 'active' : ''}" onclick="setBareActPdfEngine('mozilla_pdfjs')">रीडर 3 (PDF.js)</button>
          <button type="button" class="pdf-engine-tab" onclick="reloadLiveBareActIframe()">↻ रिफ्रेश</button>
        </div>
        <div class="pdf-fallback-banner" id="baPdfSlowNotice" style="display:none;">
          <b>सरकारी सर्वर (.nic.in / .gov.in) ऐप के भीतर प्रीव्यू रोक रहा हो तो ऊपर "📄 सीधा फोन में PDF खोलें" दबाएँ या रीडर 2 / रीडर 3 चुनें — फोन के असली PDF रीडर में 100% खुलेगा।</b>
        </div>
        <div class="pdf-reader-frame-wrap">
          <div class="pdf-reader-loader" id="baLivePdfLoader">
            <div>📄 PDF लोड हो रहा है...</div>
            <small style="color:#475569; font-weight:600;">तुरंत पढ़ने हेतु सीधे फोन PDF रीडर बटन भी दबा सकते हैं</small>
            <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap; justify-content:center;">
              <a class="btn btn-primary btn-sm" href="${escapeHtml(activeUrl)}" target="_blank" rel="noopener noreferrer">📄 सीधा फोन PDF रीडर में खोलें</a>
              <button type="button" class="btn btn-soft btn-sm" onclick="reloadLiveBareActIframe()">↻ पुनः लोड</button>
            </div>
          </div>
          <iframe id="baLiveGviewFrame" src="${escapeHtml(frameUrl)}" title="Official Bare Act PDF Reader" onload="onBareActIframeLoaded()"></iframe>
        </div>
        <div class="row" style="margin-top:8px; gap:6px;">
          <a class="btn btn-soft btn-sm" href="${escapeHtml(indiaCodePage)}" target="_blank" rel="noopener noreferrer">🌐 IndiaCode आधिकारिक पेज</a>
          <button type="button" class="btn btn-soft btn-sm" onclick="triggerSaveBareActPdf('${escapeHtml(act.id)}')">💾 ऑफलाइन सेव करें</button>
        </div>`
      : `<div class="ba-launch-box">
          <a class="btn btn-wa btn-full btn-sm" style="margin-bottom:8px;" href="${escapeHtml(ikUrl)}" target="_blank" rel="noopener noreferrer">📖 IndianKanoon पर सभी धाराएँ पढ़ें</a>
          <a class="btn btn-outline btn-full btn-sm" href="${escapeHtml(indiaCodePage)}" target="_blank" rel="noopener noreferrer">🌐 IndiaCode आधिकारिक पेज</a>
        </div>`}`;

    if (frameUrl) {
      _baPdfWatchdogTimer = setTimeout(() => {
        document.getElementById('baLivePdfLoader')?.remove();
        const notice = document.getElementById('baPdfSlowNotice');
        if (notice) notice.style.display = 'block';
      }, 6000);
    }
  }
}

function onBareActIframeLoaded() {
  document.getElementById('baLivePdfLoader')?.remove();
  if (_baPdfWatchdogTimer) { clearTimeout(_baPdfWatchdogTimer); _baPdfWatchdogTimer = null; }
  const notice = document.getElementById('baPdfSlowNotice');
  if (notice) notice.style.display = 'block';
}
function reloadLiveBareActIframe() {
  const fr = document.getElementById('baLiveGviewFrame'); if (!fr) return;
  const cur = fr.getAttribute('src') || ''; fr.src = 'about:blank'; setTimeout(() => { fr.src = cur; }, 120);
}
function switchBareActModalToRules() {
  if (!_activeBareActModalObj || !_activeBareActModalObj.rulesUrl) return;
  _activeBareActViewingRules = !_activeBareActViewingRules;
  _activeBareActEngine = 'gview';
  renderActiveBareActPdfModal();
}

async function renderBareActs() {
  await refreshSavedPdfIds();
  const q = (document.getElementById('actSearchInput').value || '').trim().toLowerCase();
  const allActs = [...MAJOR_BARE_ACTS, ...customActs].filter(a => (actCategoryFilter === 'all' || a.cat === actCategoryFilter) && (!q || `${a.en} ${a.hi} ${a.rulesName || ''}`.toLowerCase().includes(q)));
  const box = document.getElementById('bareActsList');
  if (!allActs.length) { box.innerHTML = '<p class="sub-note">कोई संबंधित अधिनियम नहीं मिला।</p>'; return; }
  box.innerHTML = allActs.map(a => {
    const isSaved = savedPdfIds.has(a.id);
    const hasRules = Boolean(a.rulesUrl);
    const links = getBareActFallbackLinks(a, false);
    return `<div class="item-card ${isSaved ? 'done-today' : ''}">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div class="item-title" style="margin:0;">${escapeHtml(a.en)}</div>
        <span class="pill-tag ${isSaved ? 'saved' : ''}">${isSaved ? 'Offline PDF ✔' : a.cat.toUpperCase()}</span>
      </div>
      <div class="item-meta" style="margin-top:4px; margin-bottom:8px;">${escapeHtml(a.hi)}${hasRules ? `<br><span style="color:var(--primary); font-weight:700; font-size:0.80rem;">📜 नियमावली: ${escapeHtml(a.rulesName)}</span>` : ''}</div>
      <div class="item-actions">
        ${isSaved
          ? `<button class="btn btn-primary btn-sm" onclick="openStoredBlob('bare_acts','${a.id}')">${SVG.book} ऑफलाइन PDF पढ़ें</button>`
          : `<a class="btn btn-primary btn-sm" href="${escapeHtml(links.pdfUrl || links.indiaCodePage)}" target="_blank" rel="noopener noreferrer">${SVG.book} सीधा PDF खोलें</a>`}
        ${!isSaved ? `<button class="btn btn-outline btn-sm" onclick="openBareActPdfViewer('${a.id}', false)">📄 ऐप रीडर / विकल्प</button>` : ''}
        <a class="btn btn-wa btn-sm" href="${escapeHtml(links.ikUrl)}" target="_blank" rel="noopener noreferrer">📖 धाराएँ पढ़ें</a>
        ${hasRules ? `<button class="btn btn-accent btn-sm" onclick="openBareActPdfViewer('${a.id}', true)">📜 नियमावली PDF</button>` : ''}
        <button class="btn btn-soft btn-sm" onclick="triggerSaveBareActPdf('${a.id}')">${isSaved ? 'Replace PDF' : 'Save Offline'}</button>
        ${a.isCustom ? `<button class="btn btn-soft btn-sm" onclick="deleteCustomAct('${a.id}')">${SVG.trash}</button>` : ''}
      </div>
    </div>`;
  }).join('');
}
function triggerSaveBareActPdf(id) { pendingBareActId = id; document.getElementById('bareActPdfInput').click(); }
async function handleBareActPdfUpload(ev) { const file = ev.target.files[0]; if (!file || !pendingBareActId) return; const ok = await dbPut('bare_acts', { id: pendingBareActId, name: file.name, blob: file, savedAt: todayStr(0) }); ev.target.value = ''; if (ok) { showToast('Hindi Bare Act PDF saved offline!'); renderBareActs(); } }
function openCustomActModal() { openModal('customActModal'); }
async function saveCustomAct() {
  const name = document.getElementById('cActName').value.trim(), cat = document.getElementById('cActCat').value, file = document.getElementById('cActPdf').files[0];
  if (!name) { showToast('Enter Act Name.'); return; }
  const id = 'cust_' + Date.now(); customActs.unshift({ id, cat, en: name, hi: 'Custom Bare Act', q: name + ' Hindi PDF', isCustom: true });
  storeSet('asr_v5_custom_acts', customActs); if (file) await dbPut('bare_acts', { id, name: file.name, blob: file, savedAt: todayStr(0) });
  document.getElementById('cActName').value = ''; document.getElementById('cActPdf').value = ''; closeModal('customActModal'); renderBareActs(); autoSyncToCloud(); showToast('Custom Act added!');
}
async function deleteCustomAct(id) {
  if (!confirm('क्या आप इस कस्टम एक्ट को हटाना चाहते हैं?')) return;
  customActs = customActs.filter(a => a.id !== id);
  storeSet('asr_v5_custom_acts', customActs);
  await dbDelete('bare_acts', id);
  renderBareActs();
  autoSyncToCloud();
  showToast('कस्टम एक्ट हटा दिया गया।');
}

// ==================== v51 MAGNA CARTA LEGAL COMPARATOR (IPC<->BNS • CrPC<->BNSS • IEA<->BSA) ====================
const LEGAL_MAGNA_CARTA_CORE = [["ipc_bns", "IPC 2", "BNS 1(3)", "Intra-territorial jurisdiction (भारत के भीतर किए गए अपराधों का दंड)", "same", "भारत के भीतर किए गए प्रत्येक कार्य या लोप के लिए हर व्यक्ति IPC के अधीन दंडनीय होगा।", "भारत के भीतर किए गए प्रत्येक कार्य या लोप के लिए हर व्यक्ति BNS के अधीन दंडनीय होगा।", "धारा संख्या बदली (1(3) BNS); सार तत्व यथावत।"], ["ipc_bns", "IPC 6–52A", "BNS 2(1)–(39)", "Definitions (सामान्य परिभाषाएँ — एक ही धारा 2 में संकलित)", "changed", "IPC में परिभाषाएँ धारा 6 से 52A तक अलग-अलग 47 धाराओं में बिखरी थीं।", "BNS में सभी 39 परिभाषाएँ वर्णानुक्रम (Alphabetical) में एक ही धारा 2 के उपखंडों में एकत्र हैं; \"Child\" (18 वर्ष से कम) व \"Transgender\" की स्पष्ट परिभाषा जुड़ी।", "इलेक्ट्रॉनिक व डिजिटल रिकॉर्ड को \"Document\" (धारा 2(8)) में स्पष्ट शामिल किया गया और \"Child\" (धारा 2(3)) जोड़ा गया।"], ["ipc_bns", "IPC 34", "BNS 3(5)", "Common Intention (सामान्य आशय के अग्रसरण में कई व्यक्तियों द्वारा कार्य)", "same", "जब कोई आपराधिक कार्य सबके सामान्य आशय को अग्रसर करने में कई व्यक्तियों द्वारा किया जाता है, तो प्रत्येक व्यक्ति उसी प्रकार दायी है मानो वह कार्य अकेले उसी ने किया हो।", "धारा 3(5) BNS में सामान्य आशय का सिद्धांत यथावत रखा गया है — प्रत्येक सह-अभियुक्त का समान संयुक्त दायित्व।", "धारा संख्या 34 IPC से बदलकर 3(5) BNS हुई; विधिक तत्व समान।"], ["ipc_bns", "IPC 53", "BNS 4", "Punishments (दंड के प्रकार — सामुदायिक सेवा नया दंड)", "changed", "IPC धारा 53 में 5 प्रकार के दंड थे: मृत्युदंड, आजीवन कारावास, कारावास (कठोर/सादा), संपत्ति समपहरण और जुर्माना।", "BNS धारा 4(f) में छठा नया दंड \"सामुदायिक सेवा (Community Service)\" जोड़ा गया है।", "छोटे अपराधों (जैसे मानहानि, लोक सेवक के कार्य में बाधा, छोटी चोरी, नशे में दुर्व्यवहार) में जेल की जगह सामुदायिक सेवा का नया विकल्प।"], ["ipc_bns", "IPC 76–106", "BNS 14–44", "General Exceptions & Private Defence (साधारण अपवाद व निजी प्रतिरक्षा का अधिकार)", "changed", "तथ्य की भूल, न्यायिक कार्य, दुर्घटना, 7 वर्ष से कम शिशु, चित्तविकृति, मत्तता और शरीर/संपत्ति की निजी प्रतिरक्षा (IPC 96–106)।", "BNS धारा 14 से 44 तक सभी साधारण अपवाद संकलित; धारा 22 BNS में \"unsoundness of mind\" (चित्तविकृति) और धारा 34–44 में निजी प्रतिरक्षा।", "मानसिक रोग/चित्तविकृति की आधुनिक शब्दावली व व्यवस्थित क्रम।"], ["ipc_bns", "IPC 107–109", "BNS 45–49", "Abetment & Punishment (दुष्प्रेरण व उसका दंड)", "changed", "किसी बात को करने के लिए उकसाना, षड्यंत्र में सम्मिलित होना या साशय सहायता देना दुष्प्रेरण है (IPC 107); दंड IPC 109।", "BNS धारा 45–49 में दुष्प्रेरण परिभाषित; धारा 48 में भारत के बाहर से भारत में अपराध के दुष्प्रेरण को भी स्पष्ट दंडनीय बनाया गया।", "धारा 48 BNS के रूप में विदेश से भारत में अपराध के दुष्प्रेरण पर नया प्रावधान जुड़ा।"], ["ipc_bns", "IPC 120A–120B", "BNS 61", "Criminal Conspiracy (आपराधिक षड्यंत्र व दंड)", "same", "दो या अधिक व्यक्तियों द्वारा अवैध कार्य या अवैध साधनों से वैध कार्य करने की सहमति आपराधिक षड्यंत्र है; दंड IPC 120B।", "BNS धारा 61(1) में परिभाषा तथा 61(2) में दंड — मृत्यु/आजीवन/2+ वर्ष के अपराध हेतु दुष्प्रेरण समान दंड, अन्य में 6 माह तक कारावास या जुर्माना।", "दो धाराएँ (120A, 120B) मिलाकर एक धारा 61 BNS में समाहित।"], ["ipc_bns", "IPC 121", "BNS 147", "Waging War against Government of India (भारत सरकार के विरुद्ध युद्ध)", "same", "भारत सरकार के विरुद्ध युद्ध करना, प्रयत्न या दुष्प्रेरण — मृत्युदंड या आजीवन कारावास व जुर्माना।", "BNS धारा 147 में समान प्रावधान — मृत्युदंड या आजीवन कारावास एवं जुर्माना।", "धारा संख्या 121 से 147 BNS हुई।"], ["ipc_bns", "IPC 124A", "Omitted (Ref: BNS 152)", "Sedition Repealed — Replaced by Act Endangering Sovereignty (राजद्रोह समाप्त)", "omitted", "IPC 124A (राजद्रोह): सरकार के प्रति घृणा, अवमानना या असंतोष (Disaffection) भड़काना आजीवन कारावास तक दंडनीय था।", "BNS में राजद्रोह (Sedition) शब्द हटाया गया; नई धारा 152 BNS में भारत की संप्रभुता, एकता व अखंडता को खतरे में डालने वाले अलगाववादी/सशस्त्र कृत्य दंडनीय हैं (7 वर्ष से आजीवन कारावास)।", "औपनिवेशिक राजद्रोह (124A) समाप्त; धारा 152 BNS में स्पष्टीकरण जोड़ा कि वैध आलोचना अपराध नहीं है।"], ["ipc_bns", "New in BNS", "BNS 152", "Act Endangering Sovereignty, Unity & Integrity of India (संप्रभुता व अखंडता को खतरा)", "new", "IPC में इस रूप में पृथक धारा नहीं थी (पूर्व में 124A राजद्रोह लागू होता था)।", "शब्दों, संकेतों, इलेक्ट्रॉनिक संचार या वित्तीय साधनों से अलगाव, सशस्त्र विद्रोह या विध्वंसक गतिविधियों को उकसाना — आजीवन कारावास या 7 वर्ष तक कारावास व जुर्माना।", "नई धारा — इसमें इलेक्ट्रॉनिक माध्यम व वित्तीय सहायता को भी स्पष्ट शामिल किया गया है।"], ["ipc_bns", "IPC 141–143", "BNS 189(1)–(2)", "Unlawful Assembly (विधिविरुद्ध जमाव)", "same", "पाँच या अधिक व्यक्तियों का सामान्य उद्देश्य से गैर-कानूनी जमाव (IPC 141); सदस्य होने पर 6 माह तक कारावास (IPC 143)।", "BNS धारा 189(1) में परिभाषा तथा 189(2) में 6 माह तक कारावास या जुर्माना या दोनों।", "विधिविरुद्ध जमाव से जुड़े सभी प्रावधान एक ही धारा 189 के उपखंडों में समाहित।"], ["ipc_bns", "IPC 147–148", "BNS 191(2)–(3)", "Rioting & Rioting with Deadly Weapon (बलवा व घातक आयुध से बलवा)", "same", "बलवा करने पर 2 वर्ष तक कारावास (IPC 147); घातक हथियार से बलवा करने पर 3 वर्ष तक कारावास (IPC 148)।", "BNS 191(2) में 2 वर्ष तक कारावास/जुर्माना; 191(3) में घातक आयुध से बलवा करने पर 5 वर्ष तक कारावास या जुर्माना (दंड बढ़ा)।", "घातक हथियार से बलवा (191(3) BNS) में अधिकतम सजा 3 वर्ष से बढ़ाकर 5 वर्ष की गई।"], ["ipc_bns", "IPC 149", "BNS 190", "Every Member of Unlawful Assembly Guilty (सामान्य उद्देश्य का संयुक्त दायित्व)", "same", "विधिविरुद्ध जमाव के किसी सदस्य द्वारा सामान्य उद्देश्य के अग्रसरण में किया गया अपराध उस समय के प्रत्येक सदस्य का अपराध माना जाता है।", "BNS धारा 190 में समान संयुक्त दायित्व (Vicarious Liability) का सिद्धांत।", "धारा संख्या 149 IPC से 190 BNS हुई।"], ["ipc_bns", "IPC 153A", "BNS 196", "Promoting Enmity Between Different Groups (समूहों में शत्रुता बढ़ाना)", "changed", "धर्म, मूलवंश, जन्मस्थान, निवास, भाषा आदि के आधार पर शत्रुता बढ़ाना — 3 वर्ष (धार्मिक स्थान में 5 वर्ष)।", "BNS 196 में इलेक्ट्रॉनिक संचार (Social Media/Digital) द्वारा शत्रुता फैलाना भी स्पष्ट रूप से शामिल किया गया है।", "डिजिटल/इलेक्ट्रॉनिक माध्यमों से नफ़रत फैलाने को स्पष्ट रूप से दायरे में लाया गया।"], ["ipc_bns", "IPC 160", "BNS 194(2)", "Affray (सार्वजनिक स्थान पर दंगा करना)", "changed", "दो या अधिक व्यक्तियों द्वारा सार्वजनिक स्थान पर लड़कर लोक शांति भंग करना — 1 माह कारावास या ₹100 जुर्माना।", "BNS 194(2) में 1 माह तक कारावास या ₹1,000 तक जुर्माना या दोनों।", "जुर्माना ₹100 से बढ़ाकर ₹1,000 किया गया।"], ["ipc_bns", "IPC 186", "BNS 221", "Obstructing Public Servant (लोक सेवक के लोक कृत्यों के निर्वहन में बाधा)", "changed", "लोक सेवक के कार्य में स्वेच्छया बाधा डालना — 3 माह तक कारावास या ₹500 जुर्माना।", "BNS 221 में 3 माह तक कारावास या ₹2,500 तक जुर्माना या दोनों।", "जुर्माना ₹500 से बढ़ाकर ₹2,500 किया गया।"], ["ipc_bns", "IPC 188", "BNS 223", "Disobedience to Order Promulgated by Public Servant (लोक सेवक के आदेश की अवज्ञा)", "changed", "विधिक आदेश की अवज्ञा — 1 माह/₹200; यदि मानव जीवन/स्वास्थ्य को खतरा हो तो 6 माह/₹1,000।", "BNS 223 में 6 माह तक सादा कारावास या ₹2,500 जुर्माना; मानव जीवन को संकट होने पर 1 वर्ष तक कारावास या ₹5,000 जुर्माना।", "सजा और जुर्माना दोनों में उल्लेखनीय वृद्धि की गई।"], ["ipc_bns", "IPC 193", "BNS 229", "Punishment for False Evidence / Perjury (मिथ्या साक्ष्य देना)", "changed", "न्यायिक कार्यवाही में जानबूझकर झूठा साक्ष्य देना — 7 वर्ष तक कारावास व जुर्माना; अन्य मामलों में 3 वर्ष।", "BNS 229 में न्यायिक कार्यवाही में 7 वर्ष तक कारावास व ₹10,000 तक जुर्माना; अन्य में 3 वर्ष व ₹5,000 जुर्माना।", "जुर्माने की स्पष्ट ऊपरी सीमा (₹10,000 / ₹5,000) तय की गई।"], ["ipc_bns", "IPC 201", "BNS 238", "Causing Disappearance of Evidence (अपराध के साक्ष्य का विलोपन / झूठी सूचना)", "same", "अपराधी को बचाने हेतु साक्ष्य मिटाना — मृत्युदंडनीय अपराध में 7 वर्ष, आजीवन/10 वर्ष वाले में 3 वर्ष, अन्य में एक-चौथाई दंड।", "BNS धारा 238 में समान श्रेणीबद्ध दंड व्यवस्था यथावत।", "धारा संख्या 201 IPC से 238 BNS हुई।"], ["ipc_bns", "IPC 228A", "BNS 72", "Disclosure of Identity of Victim of Certain Offences (पीड़िता की पहचान उजागर करना)", "same", "बलात्कार आदि अपराधों की पीड़िता का नाम या पहचान प्रकाशित करना — 2 वर्ष तक कारावास व जुर्माना।", "BNS धारा 72 में वही 2 वर्ष तक कारावास व जुर्माना; धारा 73 में अदालत की अनुमति बिना कार्यवाही प्रकाशन पर भी दंड।", "महिला अपराध अध्याय (अध्याय V) में स्थानांतरित।"], ["ipc_bns", "IPC 272–273", "BNS 274–275", "Adulteration & Sale of Noxious Food/Drink (खाद्य अपमिश्रण व हानिकारक विक्रय)", "changed", "खाद्य/पेय पदार्थ में अपमिश्रण या अपायकर भोजन बेचना — 6 माह तक कारावास या ₹1,000 जुर्माना (यूपी संशोधन में आजीवन तक)।", "BNS 274–275 में केंद्रीय स्तर पर 6 माह तक कारावास या ₹5,000 तक जुर्माना (राज्यों के स्थानीय संशोधन लागू रहते हैं)।", "केंद्रीय जुर्माना ₹1,000 से बढ़ाकर ₹5,000 किया गया।"], ["ipc_bns", "IPC 279", "BNS 281", "Rash Driving on Public Way (लोक मार्ग पर उतावलेपन/लापरवाही से वाहन चलाना)", "same", "मानव जीवन को संकट में डालने वाले ढंग से उतावलेपन से वाहन चलाना — 6 माह तक कारावास या ₹1,000 जुर्माना।", "BNS 281 में 6 माह तक कारावास या ₹1,000 तक जुर्माना या दोनों।", "धारा संख्या 279 से 281 BNS हुई; तत्व समान।"], ["ipc_bns", "IPC 294", "BNS 296", "Obscene Acts and Songs (सार्वजनिक स्थान पर अश्लील कार्य व गाने)", "same", "सार्वजनिक स्थान पर दूसरों को क्षोभ कारित करने वाले अश्लील कार्य/गीत — 3 माह तक कारावास या जुर्माना।", "BNS 296 में 3 माह तक कारावास या ₹1,000 तक जुर्माना या दोनों।", "धारा संख्या 294 से 296 BNS; ₹1,000 जुर्माना निर्दिष्ट।"], ["ipc_bns", "IPC 295A", "BNS 299", "Deliberate Acts Outraging Religious Feelings (धार्मिक भावनाओं को आहत करना)", "changed", "विमर्शित व विद्वेषपूर्ण आशय से धार्मिक भावनाएँ आहत करना — 3 वर्ष तक कारावास या जुर्माना।", "BNS 299 में इलेक्ट्रॉनिक माध्यमों (Electronic Means) को स्पष्ट जोड़ा गया — 3 वर्ष तक कारावास या जुर्माना।", "ऑनलाइन/सोशल मीडिया पोस्ट स्पष्ट रूप से शामिल।"], ["ipc_bns", "IPC 299–300", "BNS 100–101", "Culpable Homicide & Murder Definition (आपराधिक मानव वध व हत्या की परिभाषा)", "same", "IPC 299 में आपराधिक मानव वध तथा IPC 300 में हत्या (4 खंड व 5 अपवाद) परिभाषित थी।", "BNS 100 में आपराधिक मानव वध व BNS 101 में हत्या की परिभाषा, 4 खंड व 5 अपवाद यथावत रखे गए हैं।", "धारा संख्या 299–300 से 100–101 BNS हुई।"], ["ipc_bns", "IPC 302", "BNS 103(1)", "Punishment for Murder (हत्या के लिए दंड)", "changed", "जो कोई हत्या करेगा वह मृत्युदंड या आजीवन कारावास से दंडनीय होगा और जुर्माने का भी दायी होगा।", "BNS 103(1) में हत्या हेतु मृत्युदंड या आजीवन कारावास व जुर्माना; साथ ही नया उपखंड 103(2) मॉब लिंचिंग (भीड़ द्वारा हत्या) हेतु जोड़ा गया।", "103(2) BNS में 5 या अधिक व्यक्तियों द्वारा जाति, धर्म, समुदाय, भाषा आदि के आधार पर सामूहिक हत्या (Mob Lynching) पर अलग से मृत्युदंड या आजीवन कारावास का प्रावधान जुड़ा।"], ["ipc_bns", "New in BNS", "BNS 103(2)", "Mob Lynching — Murder by Group of 5 or More (भीड़ द्वारा सामूहिक हत्या)", "new", "IPC में मॉब लिंचिंग के लिए कोई पृथक विशेष धारा नहीं थी।", "5 या अधिक व्यक्तियों के समूह द्वारा नस्ल, जाति, समुदाय, लिंग, जन्मस्थान, भाषा या व्यक्तिगत विश्वास के आधार पर हत्या करने पर प्रत्येक सदस्य को मृत्युदंड या आजीवन कारावास व जुर्माना।", "BNS 2023 में पहली बार मॉब लिंचिंग को स्वतंत्र जघन्य अपराध बनाया गया।"], ["ipc_bns", "IPC 304", "BNS 105", "Culpable Homicide Not Amounting to Murder (गैर-इरादतन हत्या का दंड)", "changed", "प्रथम भाग (आशय सहित): आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना; द्वितीय भाग (ज्ञान सहित): 10 वर्ष तक कारावास।", "BNS 105 के प्रथम भाग में न्यूनतम 5 वर्ष की सजा (5 से 10 वर्ष या आजीवन कारावास) व जुर्माना तय की गई; द्वितीय भाग में 10 वर्ष तक कारावास।", "भाग-1 में न्यूनतम 5 वर्ष कारावास की अनिवार्य सीमा जोड़ी गई।"], ["ipc_bns", "IPC 304A", "BNS 106(1)–(2)", "Causing Death by Negligence & Hit-and-Run (उपेक्षा से मृत्यु व हिट-एंड-रन)", "changed", "उतावलेपन या उपेक्षा से मृत्यु (जो आपराधिक मानव वध न हो) — 2 वर्ष तक कारावास या जुर्माना।", "BNS 106(1): 5 वर्ष तक कारावास व जुर्माना (पंजीकृत चिकित्सक द्वारा चिकित्सीय लापरवाही में 2 वर्ष तक)। BNS 106(2): हिट-एंड-रन कर भाग जाने व पुलिस/मजिस्ट्रेट को सूचना न देने पर 10 वर्ष तक कारावास (नोट: 106(2) का प्रवर्तन केंद्र सरकार की पृथक अधिसूचना के अधीन है)।", "सजा 2 वर्ष से बढ़ाकर 5 वर्ष की गई; डॉक्टरों के लिए अलग उपबंध व हिट-एंड-रन (106(2)) जोड़ा गया।"], ["ipc_bns", "IPC 304B", "BNS 80", "Dowry Death (दहेज मृत्यु)", "same", "विवाह के 7 वर्ष के भीतर असामान्य मृत्यु व दहेज हेतु क्रूरता — न्यूनतम 7 वर्ष से आजीवन कारावास।", "BNS धारा 80 में वही 7 वर्ष की सीमा, परिभाषा तथा न्यूनतम 7 वर्ष से आजीवन कारावास का दंड।", "धारा 304B IPC से 80 BNS हुई; महिला अपराध अध्याय में स्थानांतरित।"], ["ipc_bns", "IPC 306", "BNS 108", "Abetment of Suicide (आत्महत्या का दुष्प्रेरण)", "same", "किसी व्यक्ति को आत्महत्या के लिए दुष्प्रेरित करना — 10 वर्ष तक कारावास व जुर्माना।", "BNS धारा 108 में 10 वर्ष तक कारावास व जुर्माना (नाबालिग/चित्तविकृत हेतु BNS 107 में मृत्युदंड या आजीवन तक)।", "धारा 306 से 108 BNS हुई।"], ["ipc_bns", "IPC 307", "BNS 109(1)", "Attempt to Murder (हत्या का प्रयास)", "same", "हत्या के आशय/ज्ञान से कार्य — 10 वर्ष तक कारावास व जुर्माना; यदि चोट आए तो आजीवन कारावास तक।", "BNS 109(1) में समान 10 वर्ष / चोट आने पर आजीवन कारावास व जुर्माना; 109(2) में आजीवन कैदी द्वारा चोट पहुँचाने पर मृत्युदंड या शेष जीवन कारावास।", "धारा 307 से 109 BNS हुई।"], ["ipc_bns", "IPC 308", "BNS 110", "Attempt to Commit Culpable Homicide (आपराधिक मानव वध का प्रयास)", "same", "3 वर्ष तक कारावास या जुर्माना; यदि चोट आए तो 7 वर्ष तक कारावास या जुर्माना।", "BNS धारा 110 में समान दंड (3 वर्ष / चोट आने पर 7 वर्ष व जुर्माना)।", "धारा 308 से 110 BNS हुई।"], ["ipc_bns", "IPC 309", "Omitted (Ref: BNS 226)", "Attempt to Commit Suicide Decriminalised (आत्महत्या का प्रयास निरस्त)", "omitted", "IPC 309 में आत्महत्या का प्रयास 1 वर्ष तक सादा कारावास से दंडनीय अपराध था।", "सामान्य आत्महत्या का प्रयास BNS से हटाया गया; केवल लोक सेवक को कर्तव्य से रोकने के लिए आत्महत्या का प्रयास BNS धारा 226 में दंडनीय (1 वर्ष या सामुदायिक सेवा)।", "सामान्य आत्महत्या के प्रयास को अपराध मुक्त किया गया; केवल लोक सेवक पर दबाव बनाने हेतु 226 BNS सीमित।"], ["ipc_bns", "New in BNS", "BNS 111", "Organised Crime (संगठित अपराध — सिंडिकेट/गिरोह)", "new", "IPC में संगठित अपराध की कोई केंद्रीय धारा नहीं थी (राज्य कानून जैसे UP Gangsters Act/MCOCA लागू होते थे)।", "अपहरण, लूट, साइबर क्राइम, मानव/मादक तस्करी, अवैध वसूली करने वाले सिंडिकेट का अपराध — मृत्यु होने पर मृत्युदंड/आजीवन, अन्य मामलों में न्यूनतम 5 वर्ष से आजीवन कारावास व ₹5 लाख+ जुर्माना।", "पहली बार केंद्रीय दंड संहिता में संगठित अपराध व सिंडिकेट की संपत्ति जब्ती शामिल।"], ["ipc_bns", "New in BNS", "BNS 112", "Petty Organised Crime (छोटे संगठित अपराध — जेबकतरी/गैंग चोरी)", "new", "IPC में पृथक धारा नहीं थी।", "गिरोह या समूह बनाकर जेबकतरी, झपटमारी, वाहन चोरी, एटीएम/टिकट ठगी या परीक्षा पेपर लीक जैसे संगठित अपराध — 1 से 7 वर्ष तक कारावास व जुर्माना।", "नया अपराध जोड़ा गया; न्यूनतम 1 वर्ष कारावास का प्रावधान।"], ["ipc_bns", "New in BNS", "BNS 113", "Terrorist Act (आतंकवादी कृत्य)", "new", "IPC में नहीं था (केवल UAPA विशेष अधिनियम में था)।", "भारत की एकता, अखंडता, आर्थिक सुरक्षा (नकली मुद्रा सहित) को खतरे में डालने वाला हिंसक/बम/साइबर आतंकवादी कृत्य — मृत्यु होने पर मृत्युदंड/आजीवन; अन्यथा न्यूनतम 5 वर्ष से आजीवन।", "BNS में आतंकवादी कृत्य परिभाषित; SP रैंक अधिकारी तय करेगा कि केस BNS 113 में चले या UAPA में।"], ["ipc_bns", "IPC 319–323", "BNS 114–115(2)", "Voluntarily Causing Hurt (स्वेच्छया उपहति / साधारण मारपीट)", "changed", "शारीरिक पीड़ा, रोग या अंगशैथिल्य कारित करना उपहति है; दंड IPC 323 में 1 वर्ष तक कारावास या ₹1,000 जुर्माना।", "BNS 115(2) में 1 वर्ष तक कारावास या ₹10,000 तक जुर्माना या दोनों।", "जुर्माना ₹1,000 से बढ़ाकर ₹10,000 किया गया।"], ["ipc_bns", "IPC 324", "BNS 118(1)", "Voluntarily Causing Hurt by Dangerous Weapons (घातक हथियार से चोट)", "changed", "धारदार हथियार, अग्नि, विष या खतरनाक साधन से साधारण चोट — 3 वर्ष तक कारावास या जुर्माना।", "BNS 118(1) में 3 वर्ष तक कारावास या ₹20,000 तक जुर्माना या दोनों।", "जुर्माना ₹20,000 तक स्पष्ट निर्दिष्ट।"], ["ipc_bns", "IPC 320 & 325", "BNS 116 & 117(2)", "Grievous Hurt (घोर उपहति — हड्डी टूटना/स्थायी क्षति)", "changed", "8 श्रेणियों की गंभीर चोट (20 दिन तीव्र शारीरिक पीड़ा सहित) घोर उपहति (IPC 320); दंड IPC 325 में 7 वर्ष तक कारावास व जुर्माना।", "BNS 116 में तीव्र शारीरिक पीड़ा की अवधि 20 दिन से घटाकर **15 दिन** की गई; दंड 117(2) में 7 वर्ष तक। धारा 117(3) में स्थायी विकलांगता/ब्रेन-डेड करने पर न्यूनतम 10 वर्ष से आजीवन कारावास!", "अस्पताल/पीड़ा अवधि 20 से 15 दिन हुई और स्थायी विकलांगता पर 117(3) में कठोर सजा जुड़ी।"], ["ipc_bns", "IPC 326", "BNS 118(2)", "Grievous Hurt by Dangerous Weapons (घातक हथियार से गंभीर चोट)", "changed", "आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना।", "BNS 118(2) में आजीवन कारावास या न्यूनतम 1 वर्ष से 10 वर्ष तक कारावास व जुर्माना।", "न्यूनतम 1 वर्ष कारावास की सीमा जोड़ी गई।"], ["ipc_bns", "IPC 326A–326B", "BNS 124(1)–(2)", "Acid Attack & Attempt (तेज़ाब हमला व प्रयास)", "same", "तेज़ाब से गंभीर क्षति: न्यूनतम 10 वर्ष से आजीवन कारावास व चिकित्सा व्यय हेतु जुर्माना (326A); प्रयास पर 5–7 वर्ष (326B)।", "BNS 124(1) व 124(2) में समान कठोर दंड व पीड़िता को प्रत्यक्ष जुर्माना भुगतान।", "धारा 326A–B से 124(1)–(2) BNS हुई।"], ["ipc_bns", "IPC 332–333", "BNS 121(1)–(2)", "Hurt / Grievous Hurt to Deter Public Servant (लोक सेवक से मारपीट)", "changed", "लोक सेवक को कर्तव्य से रोकने हेतु साधारण चोट: 3 वर्ष (IPC 332); गंभीर चोट: 10 वर्ष (IPC 333)।", "BNS 121(1): 5 वर्ष तक कारावास; BNS 121(2): न्यूनतम 1 वर्ष से 10 वर्ष तक कारावास।", "साधारण चोट पर सजा 3 से बढ़ाकर 5 वर्ष और गंभीर चोट में न्यूनतम 1 वर्ष तय।"], ["ipc_bns", "IPC 337–338", "BNS 125(a)–(b)", "Act Endangering Life / Rash Injury (लापरवाही से चोट या गंभीर चोट)", "changed", "IPC 336 (संकट): 3 माह/₹250; IPC 337 (चोट): 6 माह/₹500; IPC 338 (गंभीर चोट): 2 वर्ष/₹1,000।", "BNS 125: संकट 3 माह/₹2,500; 125(a) चोट: 6 माह/₹5,000; 125(b) गंभीर चोट: 3 वर्ष/₹10,000।", "तीनों धाराएँ (336–338) मिलाकर धारा 125 BNS बनी; गंभीर चोट में सजा 2 से 3 वर्ष व जुर्माना बढ़ा।"], ["ipc_bns", "IPC 341–342", "BNS 126(2) & 127(2)", "Wrongful Restraint & Confinement (सदोष अवरोध व परिरोध)", "changed", "रास्ता रोकना (IPC 341): 1 माह/₹500; बंधक बनाना (IPC 342): 1 वर्ष/₹1,000।", "BNS 126(2): 1 माह/₹5,000; BNS 127(2): 1 वर्ष/₹5,000 (3+ दिन पर 3 वर्ष, 10+ दिन पर 5 वर्ष)।", "जुर्माना बढ़ाकर ₹5,000 व अधिक दिन बंधक रखने पर सजा बढ़ाई गई।"], ["ipc_bns", "IPC 353", "BNS 132", "Assault/Criminal Force to Deter Public Servant (लोक सेवक पर हमला/आपराधिक बल)", "same", "लोक सेवक को कर्तव्य निर्वहन से रोकने हेतु हमला या आपराधिक बल — 2 वर्ष तक कारावास या जुर्माना।", "BNS धारा 132 में समान 2 वर्ष तक कारावास या जुर्माना या दोनों।", "धारा 353 से 132 BNS हुई।"], ["ipc_bns", "IPC 354", "BNS 74", "Assault to Outrage Modesty of Woman (महिला की लज्जा भंग करना)", "same", "महिला की लज्जा भंग करने के आशय से हमला/आपराधिक बल — 1 से 5 वर्ष तक कारावास व जुर्माना।", "BNS धारा 74 में समान 1 से 5 वर्ष तक कारावास व जुर्माना।", "धारा 354 से 74 BNS हुई।"], ["ipc_bns", "IPC 354A–354D", "BNS 75–78", "Sexual Harassment, Disrobing, Voyeurism, Stalking (यौन उत्पीड़न, वस्त्रहरण, ताक-झांक, पीछा करना)", "changed", "354A (यौन उत्पीड़न), 354B (वस्त्रहरण 3–7 वर्ष), 354C (ताक-झांक 1–3 वर्ष), 354D (पीछा करना 3 वर्ष)।", "BNS 75, 76, 77 व 78 में क्रमशः वही अपराध व दंड; धारा 76 व 77 को Gender-neutral (\"whoever\") बनाया गया।", "धारा 76 (वस्त्रहरण) व 77 (ताक-झांक) में \"any man\" की जगह \"whoever\" (कोई भी व्यक्ति) किया गया।"], ["ipc_bns", "IPC 363 & 366", "BNS 137(2) & 87", "Kidnapping & Abduction for Marriage (व्यपहरण व विवाह हेतु अपहरण)", "changed", "IPC 361 में आयु सीमा लड़के हेतु 16 व लड़की हेतु 18 वर्ष थी; दंड IPC 363 में 7 वर्ष; विवाह हेतु अपहरण IPC 366 में 10 वर्ष।", "BNS 137 में लड़के व लड़की दोनों के लिए आयु सीमा समान रूप से **18 वर्ष (Child)** कर दी गई; दंड 7 वर्ष; विवाह हेतु अपहरण BNS 87 में 10 वर्ष।", "व्यपहरण में लड़के की आयु सीमा 16 से बढ़ाकर 18 वर्ष (लैंगिक समानता) की गई।"], ["ipc_bns", "IPC 364A", "BNS 140(2)", "Kidnapping for Ransom (फिरौती के लिए अपहरण)", "same", "फिरौती के लिए अपहरण व जीवन को खतरा — मृत्युदंड या आजीवन कारावास व जुर्माना।", "BNS 140(2) में समान मृत्युदंड या आजीवन कारावास व जुर्माना।", "धारा 364A से 140(2) BNS हुई।"], ["ipc_bns", "IPC 375–376", "BNS 63–64", "Rape Definition & Punishment (बलात्कार की परिभाषा व दंड)", "changed", "IPC 375 अपवाद-2 में पत्नी की आयु 15 वर्ष लिखी थी (सुप्रीम कोर्ट ने 18 की); दंड IPC 376 में न्यूनतम 10 वर्ष से आजीवन कारावास।", "BNS 63 अपवाद-2 में पत्नी की आयु वैधानिक रूप से **18 वर्ष** कर दी गई; BNS 64 में न्यूनतम 10 वर्ष से आजीवन कारावास। BNS 70(2) में 18 वर्ष से कम से सामूहिक बलात्कार पर मृत्युदंड या शेष जीवन कारावास।", "पत्नी की आयु 18 वर्ष संहिताबद्ध; 18 वर्ष से कम पीड़िता से सामूहिक बलात्कार पर कठोरतम दंड (70(2) BNS)।"], ["ipc_bns", "New in BNS", "BNS 69", "Sexual Intercourse by Deceitful Means / False Promise to Marry (छलपूर्वक / विवाह का झूठा वादा कर संबंध)", "new", "IPC में इसके लिए अलग धारा नहीं थी; न्यायालय इसे IPC 376 (बलात्कार) व धारा 90 के अंतर्गत देखते थे।", "विवाह करने के बिना आशय झूठा वादा कर, या पदोन्नति/रोज़गार/पहचान छिपाकर छल से यौन संबंध बनाना (जो बलात्कार की कोटि में न आए) — 10 वर्ष तक कारावास व जुर्माना।", "बलात्कार से पृथक एक नई विशेष धारा 69 BNS जोड़ी गई।"], ["ipc_bns", "IPC 377", "Omitted in BNS", "Unnatural Offences (अप्राकृतिक अपराध — निरस्त)", "omitted", "IPC 377 में प्रकृति की व्यवस्था के विरुद्ध स्वेच्छया शारीरिक संबंध दंडनीय था (सुप्रीम कोर्ट ने वयस्क सहमति को Navtej Johar में निरस्त किया था)।", "BNS 2023 में IPC 377 के समकक्ष कोई धारा नहीं रखी गई है (महिलाओं व बच्चों के विरुद्ध यौन अपराध BNS 63 व POCSO में आच्छादित हैं)।", "IPC 377 को पूर्णतः हटा दिया गया।"], ["ipc_bns", "IPC 378–380", "BNS 303 & 305", "Theft & Theft in Dwelling House (चोरी व घर में चोरी)", "changed", "चोरी (IPC 379): 3 वर्ष तक कारावास या जुर्माना; घर में चोरी (IPC 380): 7 वर्ष तक।", "BNS 303(2): प्रथम बार ₹5,000 से कम की चोरी में संपत्ति वापस करने पर **सामुदायिक सेवा**; दूसरी बार दोषसिद्धि पर न्यूनतम 1 से 5 वर्ष कारावास! BNS 305 में घर/वाहन/पूजा स्थल/सरकारी संपत्ति से चोरी पर 7 वर्ष।", "₹5,000 से कम की पहली चोरी में सामुदायिक सेवा तथा दोबारा चोरी पर कठोर न्यूनतम 1 वर्ष सजा।"], ["ipc_bns", "New in BNS", "BNS 304", "Snatching (झपटमारी — चेन/मोबाइल छीनना)", "new", "IPC में झपटमारी के लिए अलग धारा नहीं थी (इसे साधारण चोरी या लूट में दर्ज किया जाता था)।", "किसी व्यक्ति के कब्जे से अचानक, शीघ्रता या बलपूर्वक किसी चल संपत्ति (जैसे मोबाइल/चेन/पर्स) को झपटना — 3 वर्ष तक कारावास व जुर्माना।", "पहली बार \"Snatching\" (झपटमारी) को अलग अपराध के रूप में संहिताबद्ध किया गया।"], ["ipc_bns", "IPC 383–384", "BNS 308(1)–(2)", "Extortion (उद्दापन / रंगदारी वसूली)", "changed", "भय दिखाकर संपत्ति परिदत्त कराना — IPC 384 में 3 वर्ष तक कारावास या जुर्माना।", "BNS 308(2) में सजा बढ़ाकर **7 वर्ष तक कारावास** या जुर्माना या दोनों कर दी गई।", "उद्दापन की अधिकतम सजा 3 वर्ष से बढ़ाकर 7 वर्ष की गई।"], ["ipc_bns", "IPC 390–392", "BNS 309(1)–(4)", "Robbery (लूट)", "same", "चोरी या उद्दापन में तत्काल मृत्यु/चोट/अवरोध का भय — 10 वर्ष तक कठोर कारावास (राजमार्ग पर सूर्यास्त से सूर्योदय के बीच 14 वर्ष)।", "BNS 309(4) में समान 10 वर्ष / राजमार्ग पर रात्रि लूट में 14 वर्ष तक कठोर कारावास व जुर्माना।", "लूट व लूट के प्रयास/चोट की सभी धाराएँ एक ही धारा 309 में संकलित।"], ["ipc_bns", "IPC 391 & 395", "BNS 310(1)–(2)", "Dacoity (डकैती — 5 या अधिक व्यक्तियों द्वारा लूट)", "same", "5 या अधिक व्यक्तियों द्वारा संयुक्त रूप से लूट — आजीवन कारावास या 10 वर्ष तक कठोर कारावास व जुर्माना।", "BNS 310(2) में समान दंड; 310(3) में डकैती के साथ हत्या पर मृत्युदंड या आजीवन कारावास।", "IPC 391, 395, 396, 399, 402 को एक ही धारा 310 BNS में एकत्र किया गया।"], ["ipc_bns", "IPC 405–406", "BNS 316(1)–(2)", "Criminal Breach of Trust (आपराधिक न्यासभंग)", "changed", "सौंपी गई संपत्ति का बेईमानी से दुर्विनियोग — IPC 406 में 3 वर्ष तक कारावास या जुर्माना।", "BNS 316(2) में सजा बढ़ाकर **5 वर्ष तक कारावास** या जुर्माना या दोनों कर दी गई।", "आपराधिक न्यासभंग की सजा 3 वर्ष से बढ़ाकर 5 वर्ष की गई।"], ["ipc_bns", "IPC 409", "BNS 316(5)", "CBT by Public Servant / Banker / Agent (लोक सेवक/बैंकर द्वारा न्यासभंग)", "same", "आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना।", "BNS 316(5) में समान आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना।", "धारा 409 को धारा 316(5) BNS में समाहित किया गया।"], ["ipc_bns", "IPC 411", "BNS 317(2)", "Dishonestly Receiving Stolen Property (चोरी की संपत्ति बेईमानी से प्राप्त करना)", "same", "चुराई हुई संपत्ति जानते हुए प्राप्त या प्रतिधारित करना — 3 वर्ष तक कारावास या जुर्माना।", "BNS 317(2) में समान 3 वर्ष तक कारावास या जुर्माना।", "धारा 410–414 IPC मिलाकर एक धारा 317 BNS बनी।"], ["ipc_bns", "IPC 415–417", "BNS 318(1)–(2)", "Cheating — Simple (छल / धोखाधड़ी)", "changed", "प्रवंचना कर कपटपूर्वक संपत्ति सौंपने को उत्प्रेरित करना — IPC 417 में 1 वर्ष तक कारावास या जुर्माना।", "BNS 318(2) में सजा बढ़ाकर **3 वर्ष तक कारावास** या जुर्माना या दोनों।", "साधारण छल (417 IPC) की सजा 1 वर्ष से बढ़ाकर 3 वर्ष की गई।"], ["ipc_bns", "IPC 420", "BNS 318(4)", "Cheating and Dishonestly Inducing Delivery of Property (छल कर संपत्ति परिदत्त कराना)", "same", "धोखाधड़ी कर किसी व्यक्ति से संपत्ति दिलवाना या मूल्यवान प्रतिभूति बनवाना/नष्ट कराना — 7 वर्ष तक कारावास व जुर्माना।", "BNS 318(4) में समान तत्व एवं 7 वर्ष तक कारावास व जुर्माना।", "सबसे चर्चित धारा IPC 420 अब **BNS 318(4)** हो गई है।"], ["ipc_bns", "IPC 425–427", "BNS 324(1)–(4)", "Mischief (रिष्टि / संपत्ति को नुकसान पहुँचाना)", "changed", "IPC 426 में 3 माह; IPC 427 में ₹50 या अधिक की हानि पर 2 वर्ष तक कारावास।", "BNS 324(2) में 6 माह; 324(4) में ₹20,000 से ₹1 लाख की हानि पर 2 वर्ष; 324(5) में ₹1 लाख से अधिक हानि पर **5 वर्ष तक कारावास**।", "₹50 की पुरानी सीमा हटाकर ₹20,000 व ₹1 लाख के नए आधुनिक स्लैब और 5 वर्ष तक दंड।"], ["ipc_bns", "IPC 441–448", "BNS 329(1)–(4)", "Criminal Trespass & House Trespass (आपराधिक अतिचार व गृह-अतिचार)", "changed", "IPC 447 (अतिचार): 3 माह/₹500; IPC 448 (गृह-अतिचार): 1 वर्ष/₹1,000।", "BNS 329(3): 3 माह या ₹5,000 जुर्माना; BNS 329(4): 1 वर्ष या ₹5,000 जुर्माना।", "जुर्माना बढ़ाकर ₹5,000 किया गया।"], ["ipc_bns", "IPC 452", "BNS 333", "House-Trespass After Preparation for Hurt/Assault (हमले की तैयारी के साथ घर में घुसना)", "same", "चोट, हमला या सदोष अवरोध की तैयारी कर गृह-अतिचार — 7 वर्ष तक कारावास व जुर्माना।", "BNS धारा 333 में समान 7 वर्ष तक कारावास व जुर्माना।", "धारा 452 IPC से 333 BNS हुई।"], ["ipc_bns", "IPC 463–465", "BNS 336(1)–(2)", "Forgery (कूटरचना / जाली दस्तावेज़ बनाना)", "same", "नुकसान पहुँचाने या कपट करने हेतु झूठा दस्तावेज़ या इलेक्ट्रॉनिक अभिलेख बनाना — 2 वर्ष तक कारावास या जुर्माना।", "BNS 336(1)–(2) में समान परिभाषा व 2 वर्ष तक कारावास या जुर्माना।", "धारा 463, 465, 468, 469 को धारा 336 के उपखंडों में संकलित किया गया।"], ["ipc_bns", "IPC 467", "BNS 338", "Forgery of Valuable Security / Will (मूल्यवान प्रतिभूति, वसीयत या बैनामे की कूटरचना)", "same", "वसीयत, बैनामा या मूल्यवान प्रतिभूति की कूटरचना — आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना।", "BNS धारा 338 में समान आजीवन कारावास या 10 वर्ष तक कारावास व जुर्माना।", "धारा 467 से 338 BNS हुई।"], ["ipc_bns", "IPC 468 & 471", "BNS 336(3) & 340(2)", "Forgery for Cheating & Using Forged Document (छल हेतु कूटरचना व जाली दस्तावेज़ उपयोग)", "same", "IPC 468 (छल हेतु कूटरचना): 7 वर्ष तक; IPC 471 (जाली को असली रूप में उपयोग): कूटरचना के समान दंड।", "BNS 336(3) में 7 वर्ष तक कारावास व जुर्माना; BNS 340(2) में जाली दस्तावेज़/इलेक्ट्रॉनिक रिकॉर्ड के उपयोग पर समान दंड।", "धारा 468→336(3) तथा 471→340(2) BNS हुई।"], ["ipc_bns", "IPC 494", "BNS 82(1)", "Bigamy — Marrying Again During Lifetime of Spouse (द्विविवाह)", "same", "पति या पत्नी के जीवित रहते दूसरा अमान्य विवाह करना — 7 वर्ष तक कारावास व जुर्माना।", "BNS 82(1) में समान 7 वर्ष तक कारावास व जुर्माना (पूर्व विवाह छिपाने पर 82(2) में 10 वर्ष)।", "धारा 494–495 को धारा 82 BNS में संकलित किया गया।"], ["ipc_bns", "IPC 497", "Omitted in BNS", "Adultery Repealed (जारकर्म — निरस्त)", "omitted", "IPC 497 में विवाहित महिला से संबंध दंडनीय था (Joseph Shine केस में सुप्रीम कोर्ट ने असंवैधानिक घोषित किया था)।", "BNS 2023 में धारा 497 को पूर्णतः समाप्त कर दिया गया है।", "सुप्रीम कोर्ट के निर्णय के अनुरूप पूर्णतः निरस्त।"], ["ipc_bns", "IPC 498A", "BNS 85 & 86", "Cruelty by Husband or Relatives of Husband (दहेज उत्पीड़न / क्रूरता)", "same", "पति या उसके नातेदारों द्वारा महिला के साथ क्रूरता — 3 वर्ष तक कारावास व जुर्माना।", "BNS 85 में 3 वर्ष तक कारावास व जुर्माना तथा BNS 86 में \"क्रूरता\" की परिभाषा अलग धारा के रूप में रखी गई है।", "धारा 498A को दो स्पष्ट धाराओं (85 दंड + 86 क्रूरता की परिभाषा) में बाँटा गया।"], ["ipc_bns", "IPC 499–500", "BNS 356(1)–(2)", "Defamation (मानहानि)", "changed", "किसी की ख्याति को हानि पहुँचाने वाला लांछन — IPC 500 में 2 वर्ष तक सादा कारावास या जुर्माना।", "BNS 356(2) में 2 वर्ष तक सादा कारावास या जुर्माना या **सामुदायिक सेवा (Community Service)**।", "मानहानि में पहली बार सामुदायिक सेवा का वैकल्पिक दंड जोड़ा गया।"], ["ipc_bns", "IPC 504", "BNS 352", "Intentional Insult to Provoke Breach of Peace (गाली-गलौज / लोक शांति भंग हेतु अपमान)", "same", "लोक शांति भंग करने को प्रकोपित करने के आशय से साशय अपमान — 2 वर्ष तक कारावास या जुर्माना।", "BNS धारा 352 में समान 2 वर्ष तक कारावास या जुर्माना या दोनों।", "धारा 504 IPC अब BNS 352 है।"], ["ipc_bns", "IPC 506", "BNS 351(2)–(3)", "Criminal Intimidation (आपराधिक अभित्रास / जान से मारने की धमकी)", "same", "सामान्य धमकी: 2 वर्ष तक; यदि धमकी मृत्यु, घोर उपहति या अग्नि से संपत्ति नाश की हो तो 7 वर्ष तक।", "BNS 351(2) में 2 वर्ष तक; BNS 351(3) में मृत्यु/घोर उपहति/अग्नि की धमकी पर 7 वर्ष तक कारावास।", "IPC 503 व 506 दोनों को एक ही धारा 351 BNS में समाहित किया गया।"], ["ipc_bns", "IPC 509", "BNS 79", "Word, Gesture or Act Intended to Insult Modesty of Woman (महिला के प्रति अश्लील शब्द/इशारा)", "same", "महिला की लज्जा का अनादर करने हेतु शब्द, ध्वनि, अंगविक्षेप या एकांतता में दखल — 3 वर्ष तक सादा कारावास व जुर्माना।", "BNS धारा 79 में समान 3 वर्ष तक सादा कारावास व जुर्माना।", "धारा 509 से 79 BNS हुई।"], ["ipc_bns", "IPC 511", "BNS 62", "Punishment for Attempting to Commit Offences (अपराध करने के प्रयत्न का दंड)", "same", "जहाँ प्रयत्न के लिए अलग दंड न हो, वहाँ मूल अपराध के अधिकतम कारावास के आधे तक कारावास या जुर्माना।", "BNS धारा 62 में समान सिद्धांत — अधिकतम दंड का आधा तक कारावास या जुर्माना।", "अंतिम धारा 511 की जगह अब अध्याय IV में धारा 62 BNS है।"], ["crpc_bnss", "CrPC 2", "BNSS 2", "Definitions — Audio-Video Electronic Means Added (परिभाषाएँ व इलेक्ट्रॉनिक साधन)", "changed", "CrPC धारा 2 में संज्ञेय, असंज्ञेय, जमानती, जाँच, अन्वेषण आदि परिभाषाएँ थीं; इलेक्ट्रॉनिक माध्यम परिभाषित नहीं था।", "BNSS 2(1)(a) में \"Audio-video electronic means\" तथा 2(1)(i) में \"Electronic communication\" की नई परिभाषाएँ जुड़ीं।", "पूरे ट्रायल, समन, साक्ष्य व बयान में वीडियो कॉन्फ्रेंसिंग व डिजिटल रिकॉर्डिंग को वैधानिक आधार मिला।"], ["crpc_bnss", "CrPC 29", "BNSS 23", "Sentences Which Magistrates May Pass (मजिस्ट्रेट की दंड शक्तियाँ)", "changed", "CJM: 7 वर्ष; JMFC (प्रथम वर्ग): 3 वर्ष व ₹10,000 जुर्माना; द्वितीय वर्ग: 1 वर्ष व ₹5,000 जुर्माना।", "BNSS 23: JMFC अब **₹50,000** तक जुर्माना या **सामुदायिक सेवा** दे सकते हैं; द्वितीय वर्ग **₹10,000** जुर्माना या सामुदायिक सेवा।", "मजिस्ट्रेटों की जुर्माना शक्ति 5 गुना बढ़ाई गई व सामुदायिक सेवा का अधिकार जुड़ा।"], ["crpc_bnss", "CrPC 41 & 41A", "BNSS 35(1)–(7)", "Arrest Without Warrant & Mandatory Notice (बिना वारंट गिरफ्तारी व 35(3) नोटिस)", "changed", "7 वर्ष तक सज़ा वाले अपराधों में गिरफ्तारी के बजाय धारा 41A नोटिस अनिवार्य (Arnesh Kumar नियम)।", "BNSS 35(3) में पूर्व 41A नोटिस यथावत; नया उपखंड 35(7) जुड़ा — 3 वर्ष से कम दंड वाले अपराध में **60 वर्ष से अधिक वृद्ध या अशक्त** व्यक्ति की गिरफ्तारी हेतु DSP रैंक की पूर्व अनुमति अनिवार्य!", "धारा 41A CrPC अब **BNSS 35(3)** है; वृद्ध व अशक्त व्यक्तियों के लिए DSP अनुमति का नया संरक्षण (35(7))।"], ["crpc_bnss", "CrPC 46", "BNSS 43", "Arrest How Made — Handcuffing Provision Added (गिरफ्तारी की रीति व हथकड़ी)", "changed", "CrPC 46 में हथकड़ी का प्रावधान नहीं था (सुप्रीम कोर्ट के दिशा-निर्देश लागू थे)।", "BNSS 43(3) में आदतन/फरार अपराधी या संगठित अपराध, आतंकवाद, हत्या, बलात्कार, एसिड अटैक, आर्थिक अपराध आदि गंभीर मामलों में पुलिस को हथकड़ी लगाने की स्पष्ट शक्ति दी गई।", "गंभीर जघन्य अपराधों में हथकड़ी का वैधानिक प्रावधान 43(3) BNSS में जोड़ा गया।"], ["crpc_bnss", "CrPC 61–69", "BNSS 63–71", "Summons & Electronic Summons (समन व ई-समन)", "changed", "CrPC में समन केवल कागज़ी रूप में दो प्रतियों में पुलिस/न्यायालय अधिकारी द्वारा तामील होता था।", "BNSS 63(ii) व 64(2) में इलेक्ट्रॉनिक रूप (WhatsApp/Email/SMS) से डिजिटल हस्ताक्षरित **e-Summons** भेजना वैध किया गया।", "ई-समन से तारीखों में होने वाली देरी को समाप्त करने का प्रावधान।"], ["crpc_bnss", "CrPC 82–83", "BNSS 84–85", "Proclamation & Attachment of Absconder Property (फरार अभियुक्त की उद्घोषणा व कुर्की)", "changed", "CrPC 82(4) में केवल सीमित धाराओं के अपराधियों को \"Proclaimed Offender\" घोषित किया जाता था।", "BNSS 84(4) में 10 वर्ष या अधिक कारावास/आजीवन/मृत्युदंड वाले किसी भी अपराध में फरार अभियुक्त को Proclaimed Offender घोषित किया जा सकता है; BNSS 86 में विदेश स्थित संपत्ति कुर्की भी जुड़ी।", "घोषित अपराधी का दायरा बढ़ा व विदेश स्थित संपत्ति कुर्की (धारा 86) जुड़ी।"], ["crpc_bnss", "CrPC 100", "BNSS 103 & 105", "Search & Mandatory Audio-Video Recording (तलाशी व अनिवार्य वीडियोग्राफी)", "changed", "CrPC 100 में दो स्वतंत्र गवाहों की उपस्थिति में तलाशी होती थी; वीडियोग्राफी अनिवार्य नहीं थी।", "BNSS 105 के अनुसार तलाशी व जब्ती (Recovery/Seizure) की संपूर्ण प्रक्रिया और जब्ती सूची की **ऑडियो-वीडियो रिकॉर्डिंग (मोबाइल से भी)** अनिवार्य है और उसे बिना देरी मजिस्ट्रेट को भेजना होगा!", "बरामदगी में फर्जी रिकवरी रोकने हेतु धारा 105 BNSS जिरह व जमानत का बड़ा हथियार बनी है।"], ["crpc_bnss", "New in BNSS", "BNSS 107", "Attachment & Forfeiture of Proceeds of Crime (अपराध की आय से अर्जित संपत्ति कुर्की व पीड़ित को वितरण)", "new", "CrPC में अपराध की आय से अर्जित संपत्ति को सीधे पीड़ितों में बाँटने की सामान्य धारा नहीं थी।", "SP की अनुमति से जांच अधिकारी कोर्ट में अर्जी देकर अपराध से अर्जित संपत्ति कुर्क करा सकता है और मजिस्ट्रेट उसे पीड़ितों को मुआवज़े में वितरित करा सकते हैं।", "धोखाधड़ी व आर्थिक अपराधों में पीड़ितों को पैसा वापस दिलाने का नया सशक्त प्रावधान।"], ["crpc_bnss", "CrPC 107 & 116", "BNSS 126 & 135", "Security for Keeping the Peace (शांति भंग की आशंका में पाबंदी — 107/116)", "same", "कार्यपालक मजिस्ट्रेट (SDM) द्वारा शांति बनाए रखने हेतु 1 वर्ष तक का बंधपत्र (Bond) लेना।", "BNSS 126 (पूर्व 107) व BNSS 135 (पूर्व 116) में वही पाबंदी व जाँच प्रक्रिया यथावत।", "तहसील/SDM कोर्ट की 107/116 अब **126/135 BNSS** हो गई है।"], ["crpc_bnss", "CrPC 125", "BNSS 144", "Order for Maintenance of Wives, Children and Parents (भरण-पोषण का आदेश)", "same", "पत्नी, संतान व माता-पिता के भरण-पोषण हेतु फैमिली कोर्ट / मजिस्ट्रेट द्वारा मासिक गुजारा भत्ता आदेश।", "BNSS धारा 144 में समान प्रावधान व अंतरिम भरण-पोषण हेतु 60 दिन का लक्ष्य यथावत।", "धारा 125 CrPC अब **BNSS 144** है।"], ["crpc_bnss", "CrPC 133", "BNSS 152", "Conditional Order for Removal of Public Nuisance (लोक न्यूसेंस / अतिक्रमण हटाना)", "same", "SDM/DM द्वारा सार्वजनिक मार्ग, नदी या स्थान से अवरोध व न्यूसेंस हटाने का सशर्त आदेश।", "BNSS धारा 152 में समान प्रावधान यथावत।", "धारा 133 CrPC अब BNSS 152 है।"], ["crpc_bnss", "CrPC 144", "BNSS 163", "Urgent Order in Cases of Nuisance / Apprehended Danger (निषेधाज्ञा धारा 144)", "same", "DM/SDM द्वारा तत्काल शांति व लोक व्यवस्था हेतु निषेधाज्ञा (2 माह तक, राज्य द्वारा 6 माह तक)।", "BNSS धारा 163 में समान शक्ति व अवधि यथावत।", "चर्चित धारा 144 CrPC अब **BNSS 163** हो गई है।"], ["crpc_bnss", "CrPC 145", "BNSS 164", "Dispute Concerning Land or Water (भूमि व जल कब्ज़ा विवाद — शांति भंग)", "same", "अचल संपत्ति के कब्ज़े को लेकर शांति भंग की आशंका पर SDM द्वारा वास्तविक कब्ज़े का निर्धारण।", "BNSS धारा 164 में समान प्रक्रिया व 165 में कुर्की (पूर्व 146 CrPC)।", "धारा 145–146 CrPC अब BNSS 164–165 हैं।"], ["crpc_bnss", "CrPC 151", "BNSS 170", "Arrest to Prevent Cognizable Offences (संज्ञेय अपराध रोकने हेतु निवारक गिरफ्तारी)", "same", "पुलिस द्वारा संज्ञेय अपराध की योजना रोकने हेतु बिना वारंट 24 घंटे तक निवारक गिरफ्तारी।", "BNSS धारा 170 में समान प्रावधान (साथ ही BNSS 172 में पुलिस के वैध निर्देशों का पालन अनिवार्य)।", "धारा 151 CrPC अब BNSS 170 है।"], ["crpc_bnss", "CrPC 154", "BNSS 173", "FIR, Zero FIR, e-FIR & Preliminary Enquiry (प्रथम सूचना रिपोर्ट)", "changed", "थाना क्षेत्र में संज्ञेय अपराध की सूचना पर FIR दर्ज करना; Zero FIR व e-FIR संहिता में सीधे नहीं लिखे थे।", "BNSS 173(1) में क्षेत्राधिकार से परे कहीं भी **Zero FIR** व इलेक्ट्रॉनिक रूप से **e-FIR** (3 दिन में हस्ताक्षर अनिवार्य) संहिताबद्ध। धारा 173(3) में 3 से 7 वर्ष सज़ा वाले अपराधों में DSP की अनुमति से 14 दिन में प्रारंभिक जाँच (Preliminary Enquiry) का प्रावधान। धारा 173(4) में SP को आवेदन के बाद मजिस्ट्रेट के समक्ष आवेदन।", "Zero FIR, e-FIR, 14-दिवसीय प्रारंभिक जाँच और SP के बाद मजिस्ट्रेट के पास जाने (173(4)) का स्पष्ट वैधानिक ढाँचा।"], ["crpc_bnss", "CrPC 156(3)", "BNSS 175(3)", "Magistrate Power to Order Police Investigation / FIR (मजिस्ट्रेट द्वारा FIR का आदेश)", "changed", "मजिस्ट्रेट संज्ञेय अपराध में पुलिस को विवेचना व FIR दर्ज करने का आदेश दे सकते थे (Priyanka Srivastava शपथ-पत्र नियम)।", "BNSS 175(3) में **173(4) आवेदन व शपथ-पत्र अनिवार्य** किया गया तथा मजिस्ट्रेट आवश्यक जाँच व पुलिस अधिकारी की रिपोर्ट/प्रस्तुति पर विचार करने के बाद आदेश देंगे; 175(4) में लोक सेवक के विरुद्ध वरिष्ठ अधिकारी की रिपोर्ट व सुनवाई अनिवार्य।", "मजिस्ट्रेट अब आदेश से पूर्व पुलिस से स्पष्टीकरण/रिपोर्ट पर विचार कर सकते हैं; लोक सेवक के विरुद्ध विशेष सुरक्षा (175(4))।"], ["crpc_bnss", "CrPC 157", "BNSS 176", "Procedure for Investigation & Mandatory Forensics (विवेचना व 7+ वर्ष अपराध में फॉरेंसिक अनिवार्य)", "changed", "विवेचना की सामान्य प्रक्रिया; फॉरेंसिक विशेषज्ञ का घटनास्थल पर जाना अनिवार्य नहीं था।", "BNSS 176(3) के अनुसार **7 वर्ष या अधिक सज़ा** वाले हर अपराध में फॉरेंसिक विशेषज्ञ का घटनास्थल पर जाकर साक्ष्य जुटाना व उसकी वीडियोग्राफी कराना अनिवार्य है!", "गंभीर अपराधों में फॉरेंसिक साक्ष्य व वीडियोग्राफी अनिवार्य (धारा 176(3))।"], ["crpc_bnss", "CrPC 161", "BNSS 180", "Examination of Witnesses by Police (पुलिस द्वारा गवाहों के बयान)", "changed", "विवेचक द्वारा गवाहों के मौखिक बयान लेखबद्ध करना (ऑडियो-वीडियो विकल्प सीमित)।", "BNSS 180(3) में पुलिस बयान **ऑडियो-वीडियो इलेक्ट्रॉनिक माध्यम** से भी दर्ज किए जा सकते हैं।", "धारा 161 CrPC अब BNSS 180 है।"], ["crpc_bnss", "CrPC 164", "BNSS 183", "Recording of Confessions & Statements by Magistrate (मजिस्ट्रेट के समक्ष 164 बयान)", "changed", "मजिस्ट्रेट द्वारा संस्वीकृति या गवाह का बयान दर्ज करना।", "BNSS 183(6)(a) में **10 वर्ष या अधिक सज़ा / आजीवन / मृत्युदंड** वाले सभी मामलों में गवाह का बयान मजिस्ट्रेट द्वारा दर्ज कराना अनिवार्य; महिला अपराध पीड़िता का बयान यथासंभव महिला मजिस्ट्रेट द्वारा।", "गंभीर अपराधों में मजिस्ट्रेट बयान (183 BNSS) का दायरा काफी बढ़ाया गया।"], ["crpc_bnss", "CrPC 167", "BNSS 187", "Remand & Default Statutory Bail — 60/90 Days (रिमांड व डिफ़ॉल्ट जमानत)", "changed", "अधिकतम 15 दिन पुलिस कस्टडी केवल पहले 15 दिनों के भीतर ही मिल सकती थी; 60/90 दिन में चार्जशीट न आने पर डिफ़ॉल्ट बेल।", "BNSS 187(2)–(3) में **15 दिन की पुलिस कस्टडी** अब कुल 60/90 दिन की अवधि के शुरुआती 40 या 60 दिनों के भीतर टुकड़ों में भी ली जा सकती है! 60/90 दिन की डिफ़ॉल्ट बेल अधिकार यथावत।", "पुलिस रिमांड अब पहले 15 दिन तक सीमित नहीं — 40/60 दिन के भीतर कुल 15 दिन तक टुकड़ों में संभव।"], ["crpc_bnss", "CrPC 173", "BNSS 193", "Police Report / Chargesheet & Victim Progress Update (चार्जशीट व 90-दिन सूचना)", "changed", "विवेचना पूर्ण होने पर अंतिम रिपोर्ट / चार्जशीट दाखिल करना; पीड़ित को प्रगति बताने की समय-सीमा नहीं थी।", "BNSS 193(3)(ii) में पुलिस को **90 दिनों के भीतर** पीड़ित/सूचनादाता को विवेचना की प्रगति (इलेक्ट्रॉनिक रूप से भी) बतानी होगी; चार्जशीट इलेक्ट्रॉनिक रूप में दाखिल होगी; 193(9) में ट्रायल के दौरान अग्रिम विवेचना 90 दिन में पूरी करनी होगी।", "पीड़ित को 90 दिन में अपडेट, डिजिटल चार्जशीट व अग्रिम विवेचना की समय-सीमा जुड़ी।"], ["crpc_bnss", "CrPC 190", "BNSS 210", "Cognizance of Offences by Magistrates (मजिस्ट्रेट द्वारा संज्ञान लेना)", "same", "परिवाद, पुलिस रिपोर्ट (चार्जशीट) या स्वयं की जानकारी पर मजिस्ट्रेट द्वारा संज्ञान लेना।", "BNSS 210 में समान प्रावधान (इलेक्ट्रॉनिक माध्यम से प्राप्त पुलिस रिपोर्ट पर भी संज्ञान)।", "धारा 190 CrPC अब BNSS 210 है।"], ["crpc_bnss", "CrPC 200", "BNSS 223", "Examination of Complainant — Pre-Cognizance Notice to Accused (परिवाद व संज्ञान से पूर्व अभियुक्त को सुनवाई)", "changed", "परिवाद पर परिवादी व गवाहों के बयान लेकर मजिस्ट्रेट सीधे संज्ञान ले लेते थे; संज्ञान से पहले अभियुक्त को नहीं सुना जाता था।", "BNSS 223(1) के प्रथम परंतुक के अनुसार **अभियुक्त को सुनवाई का अवसर दिए बिना** परिवाद पर कोई संज्ञान नहीं लिया जाएगा!", "बड़ा ऐतिहासिक बदलाव: परिवाद केस में अब संज्ञान से पहले अभियुक्त को नोटिस व सुनवाई का अधिकार अनिवार्य।"], ["crpc_bnss", "CrPC 209", "BNSS 232", "Commitment of Case to Court of Session (सत्र न्यायालय को मामला सुपुर्द करना)", "changed", "सत्र न्यायालय द्वारा विचारणीय मामले को मजिस्ट्रेट द्वारा सुपुर्द करना (समय-सीमा नहीं थी)।", "BNSS 232 में सुपुर्दगी की प्रक्रिया संज्ञान के **90 दिनों के भीतर** (अधिकतम 180 दिन) पूर्ण करनी होगी।", "कमिटल (सुपुर्दगी) के लिए 90 दिन की समय-सीमा तय।"], ["crpc_bnss", "CrPC 227 & 239", "BNSS 250 & 262", "Discharge of Accused (अभियुक्त को उन्मोचित / डिस्चार्ज करना)", "changed", "पर्याप्त आधार न होने पर सत्र कोर्ट (227) या मजिस्ट्रेट (239) द्वारा डिस्चार्ज; आवेदन की समय-सीमा नहीं थी।", "BNSS 250(1) व 262(1) में अभियुक्त को आरोप विरचना से पूर्व **60 दिनों के भीतर** डिस्चार्ज आवेदन दाखिल करने की स्पष्ट अवधि दी गई है।", "डिस्चार्ज आवेदन के लिए 60 दिन की समय-सीमा संहिताबद्ध।"], ["crpc_bnss", "CrPC 228 & 240", "BNSS 251 & 263", "Framing of Charge (आरोप विरचना)", "changed", "प्रथम दृष्टया मामला बनने पर आरोप तय करना (कोई समय-सीमा नहीं थी)।", "BNSS 251(1)(b) व 263(1) में पहली सुनवाई से **60 दिनों के भीतर** आरोप विरचना करनी होगी; ऑडियो-वीडियो से आरोप पढ़कर सुनाए जा सकते हैं।", "60 दिन में आरोप विरचना अनिवार्य।"], ["crpc_bnss", "CrPC 265A–265L", "BNSS 289–300", "Plea Bargaining (अभिवाक् सौदेबाज़ी)", "changed", "7 वर्ष तक सज़ा वाले मामलों में प्ली बार्गेनिंग (अवधि सीमा नहीं थी)।", "BNSS 290 में आरोप विरचना के **30 दिनों के भीतर** आवेदन करना होगा; पहली बार के अपराधी को न्यूनतम सजा का एक-चौथाई तक राहत संभव।", "30 दिन की आवेदन अवधि व प्रथम अपराधी को अधिक उदार सजा छूट।"], ["crpc_bnss", "CrPC 311", "BNSS 348", "Power to Summon Material Witness / Recall (आवश्यक गवाह को बुलाना या पुनः बुलाना)", "same", "न्यायसंगत विनिश्चय हेतु ट्रायल के किसी भी प्रक्रम पर किसी भी गवाह को तलब या पुनः परीक्षित करने की शक्ति।", "BNSS धारा 348 में समान विवेकाधीन शक्ति यथावत।", "धारा 311 CrPC अब **BNSS 348** है।"], ["crpc_bnss", "CrPC 313", "BNSS 351", "Power to Examine the Accused (अभियुक्त का बयान — 313)", "same", "अभियोजन साक्ष्य के बाद अभियुक्त के विरुद्ध आई परिस्थितियों पर उसका व्यक्तिगत स्पष्टीकरण।", "BNSS धारा 351 में समान प्रावधान यथावत।", "धारा 313 CrPC अब **BNSS 351** है।"], ["crpc_bnss", "CrPC 317", "BNSS 355", "Exemption from Personal Attendance (हाजिरी माफी — 317)", "same", "अभियुक्त की व्यक्तिगत उपस्थिति से छूट देकर अधिवक्ता के माध्यम से कार्यवाही चलाना।", "BNSS 355 में समान प्रावधान; इलेक्ट्रॉनिक ऑडियो-वीडियो से भी उपस्थिति की अनुमति।", "धारा 317 CrPC अब **BNSS 355** है।"], ["crpc_bnss", "New in BNSS", "BNSS 356", "Trial in Absentia of Proclaimed Offender (फरार घोषित अपराधी की अनुपस्थिति में ट्रायल)", "new", "CrPC में अभियुक्त की अनुपस्थिति में पूर्ण ट्रायल व दोषसिद्धि का प्रावधान नहीं था (केवल धारा 299 में साक्ष्य अभिलेखित होता था)।", "घोषित अपराधी (Proclaimed Offender) के फरार रहने पर 90 दिन बाद न्यायालय उसकी अनुपस्थिति में भी पूरा ट्रायल चलाकर निर्णय व दंड सुना सकता है।", "फरार अपराधियों के विरुद्ध ट्रायल रोकने की चाल खत्म करने हेतु नई ऐतिहासिक धारा।"], ["crpc_bnss", "CrPC 319", "BNSS 358", "Power to Proceed Against Other Persons Appearing Guilty (अतिरिक्त अभियुक्त को तलब करना)", "same", "साक्ष्य के दौरान किसी अन्य व्यक्ति की संलिप्तता दिखने पर उसे भी सह-अभियुक्त के रूप में समन करना।", "BNSS धारा 358 में समान प्रावधान यथावत।", "धारा 319 CrPC अब **BNSS 358** है।"], ["crpc_bnss", "CrPC 320", "BNSS 359", "Compounding of Offences (अपराधों का शमन / समझौता)", "same", "शमनीय अपराधों में न्यायालय की अनुमति के बिना या अनुमति से समझौता कर दोषमुक्ति।", "BNSS धारा 359 में BNS धाराओं के अनुरूप अद्यतन समझौता तालिका।", "धारा 320 CrPC अब **BNSS 359** है।"], ["crpc_bnss", "CrPC 321", "BNSS 360", "Withdrawal from Prosecution (अभियोजन से वापसी)", "changed", "लोक अभियोजक द्वारा न्यायालय की सहमति से मुकदमा वापस लेना (पीड़ित को सुनना अनिवार्य नहीं था)।", "BNSS 360 के परंतुक के अनुसार **पीड़ित को सुनवाई का अवसर दिए बिना** अभियोजन वापस लेने की अनुमति नहीं दी जाएगी!", "मुकदमा वापसी से पूर्व पीड़ित का पक्ष सुनना अनिवार्य किया गया।"], ["crpc_bnss", "CrPC 353", "BNSS 392", "Judgment — Mandatory 45 Days Timeline (निर्णय सुनाने की 45-दिवसीय समय-सीमा)", "changed", "बहस समाप्त होने के बाद निर्णय सुनाने की कोई कठोर समय-सीमा CrPC में नहीं थी।", "BNSS 392(1) के अनुसार विचारण समाप्त होने के **30 दिनों (अधिकतम 45 दिनों)** के भीतर निर्णय सुनाना तथा 7 दिन में पोर्टल पर अपलोड करना अनिवार्य है।", "निर्णय में देरी रोकने हेतु 45 दिन की समय-सीमा व ऑनलाइन अपलोड अनिवार्य।"], ["crpc_bnss", "CrPC 357 & 357A", "BNSS 395 & 396", "Order to Pay Compensation & Victim Compensation Scheme (पीड़ित प्रतिकर)", "same", "जुर्माने से पीड़ित को प्रतिकर एवं राज्य पीड़ित प्रतिकर योजना।", "BNSS 395–396 में समान प्रतिकर प्रावधान यथावत।", "धारा 357–357A CrPC अब BNSS 395–396 हैं।"], ["crpc_bnss", "CrPC 372–378", "BNSS 413–419", "Appeals — Victim Appeal & Appeal Against Acquittal (अपील के प्रावधान)", "same", "पीड़ित की अपील (372), दोषसिद्धि के विरुद्ध अपील (374), दोषमुक्ति के विरुद्ध अपील (378)।", "BNSS 413 (पीड़ित अपील), 415 (दोषसिद्धि अपील), 419 (दोषमुक्ति अपील) में समान व्यवस्था।", "अपील अध्याय में धारा संख्या बदली, अधिकार यथावत।"], ["crpc_bnss", "CrPC 397–401", "BNSS 438–442", "Revision Powers of Sessions Court & High Court (पुनरीक्षण शक्तियाँ)", "same", "अधीनस्थ न्यायालय के आदेश की वैधता व औचित्य की जाँच हेतु पुनरीक्षण (Revision)।", "BNSS 438 (सत्र/उच्च न्यायालय), 440 (सत्र जज), 442 (हाईकोर्ट) में समान प्रावधान।", "धारा 397–401 CrPC अब BNSS 438–442 हैं।"], ["crpc_bnss", "CrPC 436 & 436A", "BNSS 478 & 479", "Bail in Bailable Cases & Undertrial Maximum Detention (जमानती अपराध व विचाराधीन कैदी रिहाई)", "changed", "CrPC 436A में अधिकतम सजा की आधी अवधि जेल में बिताने पर जमानत।", "BNSS 479(1) के परंतुक में **प्रथम बार के अपराधी (First-Time Offender)** के लिए अधिकतम सजा की केवल **एक-तिहाई (1/3)** अवधि जेल में बिताने पर ही अनिवार्य जमानत! (मृत्यु/आजीवन को छोड़कर)।", "प्रथम अपराधी के लिए 1/2 से घटाकर 1/3 अवधि पर रिहाई का बड़ा लाभ; जेल अधीक्षक को आवेदन देना अनिवार्य।"], ["crpc_bnss", "CrPC 437", "BNSS 480", "Bail in Non-Bailable Offences by Magistrate (अजमानती अपराध में मजिस्ट्रेट द्वारा जमानत)", "same", "मजिस्ट्रेट द्वारा अजमानती अपराध में जमानत; महिला, बालक, रोगी या अशक्त को विशेष उदारता।", "BNSS 480 में समान प्रावधान (अठारह वर्ष से कम बालक, महिला या रोगी/अशक्त हेतु विशेष परंतुक)।", "धारा 437 CrPC अब **BNSS 480** है।"], ["crpc_bnss", "CrPC 438", "BNSS 482", "Anticipatory Bail (अग्रिम जमानत — गिरफ्तारी की आशंका में)", "changed", "गैर-जमानती अपराध में गिरफ्तारी की आशंका पर सत्र न्यायालय या हाईकोर्ट से अग्रिम जमानत (कुछ राज्यों में शर्तें भिन्न थीं)।", "BNSS 482 में अग्रिम जमानत की सरलीकृत एकरूप व्यवस्था (हालांकि सामूहिक बलात्कार/नाबालिग बलात्कार BNS 65, 70(2) में वर्जित)।", "धारा 438 CrPC अब **BNSS 482** हो गई है (ध्यान दें: CrPC 482 क्वैशिंग थी, BNSS 482 अग्रिम जमानत है!)।"], ["crpc_bnss", "CrPC 439", "BNSS 483", "Special Powers of Sessions Court / High Court Regarding Bail (सत्र व हाईकोर्ट से नियमित जमानत)", "same", "हिरासत में बंद अभियुक्त को सत्र न्यायालय या उच्च न्यायालय द्वारा नियमित जमानत।", "BNSS 483 में समान शक्तियाँ यथावत।", "धारा 439 CrPC अब **BNSS 483** है।"], ["crpc_bnss", "CrPC 451 & 457", "BNSS 497 & 503", "Superdari — Custody & Release of Seized Vehicle/Property (वाहन/संपत्ति सुपुर्दगी व रिलीज़)", "changed", "कोर्ट द्वारा जब्त वाहन/माल की अंतरिम सुपुर्दगी (451) व पुलिस जब्ती पर रिलीज़ (457); समय-सीमा नहीं थी।", "BNSS 497 में मजिस्ट्रेट को 14 दिनों के भीतर संपत्ति का विवरण व फोटो/वीडियो कराकर 30 दिनों के भीतर निस्तारण/सुपुर्दगी आदेश का स्पष्ट प्रावधान।", "थाने में सड़ने वाले वाहनों की त्वरित रिलीज़ व डिजिटल फोटो-वीडियो साक्ष्य नियम जुड़ा।"], ["crpc_bnss", "CrPC 468", "BNSS 514", "Bar to Taking Cognizance After Lapse of Limitation (परिसीमा काल के बाद संज्ञान वर्जित)", "changed", "केवल जुर्माना: 6 माह; 1 वर्ष तक कारावास: 1 वर्ष; 1–3 वर्ष कारावास: 3 वर्ष।", "BNSS 514 में समान अवधि; स्पष्टीकरण जुड़ा कि परिसीमा की गणना **परिवाद दाखिल करने या FIR दर्ज होने की तिथि** से होगी (संज्ञान की तिथि से नहीं)।", "Sarah Mathew सिद्धांत को स्पष्टीकरण के रूप में वैधानिक रूप दिया गया।"], ["crpc_bnss", "CrPC 482", "BNSS 528", "Saving of Inherent Powers of High Court (हाईकोर्ट की अंतर्निहित शक्तियाँ / FIR व कार्यवाही क्वैशिंग)", "same", "उच्च न्यायालय की किसी आदेश को प्रभावी करने, प्रक्रिया का दुरुपयोग रोकने या न्याय सुनिश्चित करने की अंतर्निहित शक्ति।", "BNSS धारा 528 में उच्च न्यायालय की अंतर्निहित शक्तियाँ शब्दशः यथावत।", "चर्चित धारा 482 CrPC अब **BNSS 528** हो गई है।"], ["iea_bsa", "IEA 3", "BSA 2", "Definitions — Electronic Records as Document (परिभाषाएँ व इलेक्ट्रॉनिक अभिलेख)", "changed", "IEA 3 में \"Document\" में कागज़ी/मुद्रित लेख थे; इलेक्ट्रॉनिक रिकॉर्ड को अलग श्रेणी में जोड़ा गया था।", "BSA 2(1)(d) में \"Document\" की परिभाषा के भीतर ही **इलेक्ट्रॉनिक व डिजिटल रिकॉर्ड (ईमेल, सर्वर लॉग, मोबाइल संदेश, लोकेशन, वॉइस मेल)** को स्पष्ट रूप से दस्तावेज़ माना गया है।", "डिजिटल साक्ष्य को अब कागज़ी दस्तावेज़ के बराबर का प्रत्यक्ष वैधानिक दर्जा मिला।"], ["iea_bsa", "IEA 6", "BSA 4", "Res Gestae — Relevancy of Facts Forming Part of Same Transaction (एक ही संव्यवहार के भाग तथ्य)", "same", "जो तथ्य विवाद्यक तथ्य से इस प्रकार जुड़े हों कि एक ही संव्यवहार के भाग हों, वे सुसंगत हैं।", "BSA धारा 4 में Res Gestae का नियम यथावत।", "धारा 6 IEA से 4 BSA हुई।"], ["iea_bsa", "IEA 8", "BSA 6", "Motive, Preparation & Previous/Subsequent Conduct (हेतु, तैयारी व पूर्व/पश्चात्वर्ती आचरण)", "same", "किसी विवाद्यक तथ्य का हेतु, तैयारी तथा पक्षकार/पीड़ित का पूर्व या बाद का आचरण सुसंगत है।", "BSA धारा 6 में समान प्रावधान यथावत।", "धारा 8 IEA से 6 BSA हुई।"], ["iea_bsa", "IEA 9", "BSA 7", "Facts Necessary to Explain / Test Identification Parade (TIP व पहचान के तथ्य)", "same", "पहचान परेड (TIP), समय-स्थान निर्धारित करने वाले व घटना को स्पष्ट करने वाले तथ्य सुसंगत हैं।", "BSA धारा 7 में समान प्रावधान यथावत।", "धारा 9 IEA से 7 BSA हुई।"], ["iea_bsa", "IEA 10", "BSA 8", "Things Said or Done by Conspirator (षड्यंत्रकारी द्वारा सामान्य परिकल्पना के बारे में कही/की गई बातें)", "same", "षड्यंत्र के अस्तित्व का युक्तियुक्त आधार होने पर किसी एक षड्यंत्रकारी का कथन/कार्य सबके विरुद्ध सुसंगत।", "BSA धारा 8 में समान प्रावधान यथावत।", "धारा 10 IEA से 8 BSA हुई।"], ["iea_bsa", "IEA 11", "BSA 9", "Plea of Alibi — Facts Inconsistent with Fact in Issue (अन्यत्र उपस्थिति का अभिवाक्)", "same", "जो तथ्य विवाद्यक तथ्य से असंगत हों या उसकी संभावना को अत्यधिक कम/अधिक बनाएँ (जैसे घटना समय कहीं और होना)।", "BSA धारा 9 में अन्यत्र उपस्थिति (Alibi) का नियम यथावत।", "धारा 11 IEA से 9 BSA हुई।"], ["iea_bsa", "IEA 17–21", "BSA 15–19", "Admissions (स्वीकृतियाँ व उनका प्रमाण)", "same", "मौखिक, दस्तावेज़ी या इलेक्ट्रॉनिक कथन जो किसी विवाद्यक तथ्य के बारे में अनुमान इंगित करे; स्वीकृति करने वाले के विरुद्ध साबित की जा सकती है।", "BSA 15–19 में समान नियम यथावत।", "धारा 17–21 IEA से 15–19 BSA हुई।"], ["iea_bsa", "IEA 24", "BSA 22", "Confession Caused by Inducement, Threat or Promise (उत्प्रेरणा, धमकी या वचन द्वारा संस्वीकृति विसंगत)", "changed", "प्राधिकारवान व्यक्ति की धमकी, उत्प्रेरणा या वचन से प्राप्त संस्वीकृति आपराधिक कार्यवाही में विसंगत।", "BSA धारा 22 में \"Coercion\" (प्रपीड़न) शब्द भी स्पष्ट जोड़ा गया है — प्रपीड़न से ली गई संस्वीकृति भी अग्राह्य होगी।", "धमकी/उत्प्रेरणा के साथ \"प्रपीड़न (Coercion)\" भी स्पष्ट शामिल।"], ["iea_bsa", "IEA 25, 26 & 27", "BSA 23(1)–(2)", "Confession to Police & Discovery Statement (पुलिस के समक्ष संस्वीकृति व बरामदगी)", "same", "पुलिस अधिकारी के समक्ष (25) या पुलिस अभिरक्षा में (26) संस्वीकृति साबित नहीं होगी; परंतुक 27 में उतनी जानकारी जिससे नया तथ्य/बरामदगी प्रकट हुई, साबित की जा सकती है।", "BSA धारा 23(1) में पुलिस के समक्ष व 23(2) में अभिरक्षा में संस्वीकृति वर्जित, तथा उसी के परंतुक में बरामदगी (Discovery) का नियम समाहित।", "तीनों धाराएँ (25, 26, 27 IEA) एक ही धारा **BSA 23** में समेटी गईं।"], ["iea_bsa", "IEA 30", "BSA 24", "Confession of Co-Accused in Joint Trial (सह-अभियुक्त की संस्वीकृति)", "changed", "एक ही अपराध के संयुक्त विचारण में एक अभियुक्त की संस्वीकृति दूसरे के विरुद्ध विचार में ली जा सकती थी।", "BSA 24 में नया स्पष्टीकरण-2 जुड़ा — यदि एक अभियुक्त फरार (Absconding) है या अनुपस्थित है, तब भी BNSS 356 के अधीन ट्रायल को संयुक्त विचारण माना जाएगा।", "फरार सह-अभियुक्त के संबंध में नया स्पष्टीकरण जोड़ा गया।"], ["iea_bsa", "IEA 32", "BSA 26", "Dying Declaration & Statements of Dead/Untraceable Persons (मृत्युकालिक कथन)", "same", "मृत या न मिलने वाले व्यक्ति के मृत्यु के कारण (32(1)), कारोबार के अनुक्रम आदि से जुड़े कथन सुसंगत।", "BSA धारा 26(a) में मृत्युकालिक कथन व अन्य खंड 26(b)–(h) यथावत।", "धारा 32 IEA अब **BSA 26** है।"], ["iea_bsa", "IEA 33", "BSA 27", "Relevancy of Certain Evidence in Subsequent Proceeding (पूर्ववर्ती कार्यवाही के साक्ष्य की सुसंगति)", "same", "जब गवाह मर गया हो या मिल न सके और विरोधी पक्ष को जिरह का अधिकार व अवसर मिला हो, तो पिछला बयान सुसंगत।", "BSA धारा 27 में समान शर्तें यथावत।", "धारा 33 IEA से 27 BSA हुई।"], ["iea_bsa", "IEA 45 & 45A", "BSA 39(1)–(2)", "Opinion of Experts & Examiner of Electronic Evidence (विशेषज्ञ व इलेक्ट्रॉनिक परीक्षक की राय)", "changed", "विदेशी विधि, विज्ञान, कला, हस्तलेख व अंगुली-चिह्न पर विशेषज्ञ की राय (45) व इलेक्ट्रॉनिक साक्ष्य परीक्षक (45A)।", "BSA 39(1) में विशेषज्ञ का दायरा व्यापक कर \"any other field\" (किसी भी अन्य क्षेत्र) जोड़ा गया; 39(2) में इलेक्ट्रॉनिक साक्ष्य परीक्षक।", "किसी भी विशेषज्ञता वाले नए क्षेत्र (जैसे फॉरेंसिक/साइबर) को 39(1) में शामिल किया गया।"], ["iea_bsa", "IEA 59–60", "BSA 54–55", "Oral Evidence Must Be Direct (मौखिक साक्ष्य प्रत्यक्ष होना चाहिए — Hearsay वर्जित)", "same", "दस्तावेज़ की अंतर्वस्तु को छोड़कर सभी तथ्य मौखिक साक्ष्य से साबित हो सकते हैं; मौखिक साक्ष्य प्रत्यक्ष (देखा/सुना/अनुभूत) होना चाहिए।", "BSA 54–55 में प्रत्यक्ष मौखिक साक्ष्य का नियम यथावत।", "धारा 59–60 IEA से 54–55 BSA हुई।"], ["iea_bsa", "IEA 62", "BSA 57", "Primary Evidence — 4 New Explanations for Electronic Records (प्राथमिक साक्ष्य)", "changed", "स्वयं मूल दस्तावेज़ का न्यायालय के निरीक्षण हेतु पेश किया जाना प्राथमिक साक्ष्य था।", "BSA 57 में इलेक्ट्रॉनिक/डिजिटल रिकॉर्ड के लिए **4 नए स्पष्टीकरण (Explanations 4–7)** जोड़े गए — अनेक फाइलों में निर्मित/संग्रहीत रिकॉर्ड, सही अभिरक्षा से पेश डिजिटल रिकॉर्ड, ऑटोमैटिक वीडियो ब्रॉडकास्ट व मल्टी-स्टोरेज रिकॉर्ड सभी **प्राथमिक साक्ष्य** होंगे!", "डिजिटल/वीडियो साक्ष्य को प्राथमिक साक्ष्य का दर्जा देने वाला सबसे महत्वपूर्ण परिवर्तन।"], ["iea_bsa", "IEA 63", "BSA 58", "Secondary Evidence (द्वितीयक साक्ष्य)", "changed", "प्रमाणित प्रतियाँ, यांत्रिक प्रतियाँ, मिलान की गई प्रतियाँ, प्रतिलेख और मौखिक वृत्तांत (5 श्रेणियाँ)।", "BSA 58 में **3 नई श्रेणियाँ** जुड़ीं: (vi) मौखिक स्वीकृतियाँ, (vii) लिखित स्वीकृतियाँ, और (viii) मूल दस्तावेज़ों की जाँच करने वाले कुशल व्यक्ति का साक्ष्य।", "द्वितीयक साक्ष्य का दायरा 5 से बढ़ाकर 8 श्रेणियों का किया गया।"], ["iea_bsa", "IEA 65A–65B", "BSA 62–63", "Admissibility of Electronic Records & Sec. 63(4) Hash Certificate (इलेक्ट्रॉनिक साक्ष्य व प्रमाण-पत्र)", "changed", "IEA 65B(4) में केवल डिवाइस के प्रभारी व्यक्ति का प्रमाण-पत्र मांगा जाता था; हैश वैल्यू व निर्धारित प्रपत्र नहीं था।", "BSA 63(4) में इलेक्ट्रॉनिक रिकॉर्ड (CDR, CCTV, WhatsApp, ऑडियो) के साथ **निर्धारित अनुसूची (Schedule) प्रपत्र में प्रमाण-पत्र** अनिवार्य है, जिसमें **डिवाइस विवरण, हैश वैल्यू (Hash Value — SHA256 आदि)** तथा **प्रभारी व्यक्ति व विशेषज्ञ (Expert) दोनों के हस्ताक्षर** का भाग A व भाग B शामिल है!", "जिरह का अचूक हथियार: बिना अनुसूची प्रपत्र व हैश वैल्यू वाले 63(4) BSA सर्टिफिकेट के इलेक्ट्रॉनिक साक्ष्य अग्राह्य (Arjun Panditrao Khotkar सिद्धांत संहिताबद्ध)।"], ["iea_bsa", "IEA 68", "BSA 67", "Proof of Execution of Attested Document / Will (अनुप्रमाणित दस्तावेज़ / वसीयत का साबित किया जाना)", "same", "विधि द्वारा अनुप्रमाणन अपेक्षित दस्तावेज़ (जैसे वसीयत/दानपत्र) को कम से कम एक जीवित अनुप्रमाणक साक्षी (Attesting Witness) से साबित करना अनिवार्य।", "BSA धारा 67 में समान नियम यथावत।", "धारा 68 IEA अब BSA 67 है।"], ["iea_bsa", "IEA 74–75", "BSA 74(1)–(2)", "Public Documents & Private Documents (लोक दस्तावेज़ व प्राइवेट दस्तावेज़)", "same", "संप्रभु प्राधिकारी, न्यायालय व लोक अधिकारियों के अभिलेख लोक दस्तावेज़ (74) तथा अन्य सभी प्राइवेट दस्तावेज़ (75)।", "BSA 74(1) में लोक दस्तावेज़ और 74(2) में प्राइवेट दस्तावेज़ — दोनों एक ही धारा 74 में।", "दोनों धाराएँ 74 BSA में समाहित।"], ["iea_bsa", "IEA 101–106", "BSA 104–109", "Burden of Proof (सबूत का भार — अभियोजन व विशेष ज्ञान का भार)", "same", "जो पक्ष न्यायालय से निर्णय चाहता है उस पर सबूत का भार (101); विशेष ज्ञान के तथ्य को साबित करने का भार उसी व्यक्ति पर (106)।", "BSA 104 से 109 तक सबूत के भार के सभी नियम यथावत (106 IEA अब 109 BSA है)।", "धारा 101–106 IEA अब BSA 104–109 हैं।"], ["iea_bsa", "IEA 113A & 113B", "BSA 117 & 118", "Presumption as to Abetment of Suicide & Dowry Death (आत्महत्या दुष्प्रेरण व दहेज मृत्यु उपधारणा)", "same", "विवाह के 7 वर्ष के भीतर क्रूरता पर आत्महत्या दुष्प्रेरण की उपधारणा (113A) व दहेज मृत्यु की अनिवार्य उपधारणा (113B)।", "BSA 117 (पूर्व 113A) व BSA 118 (पूर्व 113B) में समान उपधारणाएँ यथावत।", "धारा 113A–113B IEA अब BSA 117–118 हैं।"], ["iea_bsa", "IEA 114 & 114A", "BSA 119 & 120", "Presumption of Existence of Certain Facts & Absence of Consent in Rape (उपधारणाएँ)", "same", "स्वाभाविक घटनाक्रम की उपधारणा (114) व गंभीर बलात्कार मामलों में पीड़िता के कथन पर सहमति के अभाव की उपधारणा (114A)।", "BSA 119 व BSA 120 में समान प्रावधान यथावत।", "धारा 114–114A IEA अब BSA 119–120 हैं।"], ["iea_bsa", "IEA 115", "BSA 121", "Estoppel (विबंध का सिद्धांत)", "same", "जब एक व्यक्ति ने घोषणा या कार्य से दूसरे को विश्वास दिलाकर कार्य कराया हो, तो वह बाद में उस तथ्य से मुकर नहीं सकता।", "BSA धारा 121 में विबंध का सिद्धांत यथावत।", "धारा 115 IEA अब BSA 121 है।"], ["iea_bsa", "IEA 118 & 126", "BSA 124 & 132", "Who May Testify & Advocate-Client Privilege (साक्षी की सक्षमता व अधिवक्ता-मुवक्किल विशेषाधिकार)", "same", "प्रश्नों को समझने व युक्तिसंगत उत्तर देने वाला प्रत्येक व्यक्ति सक्षम साक्षी (118); अधिवक्ता मुवक्किल की सहमति बिना व्यावसायिक संसूचना प्रकट नहीं कर सकता (126)।", "BSA 124 (सक्षमता) व BSA 132 (अधिवक्ता-मुवक्किल विशेषाधिकार) यथावत।", "अधिवक्ता का गोपनीयता विशेषाधिकार (126 IEA) अब **BSA 132** है।"], ["iea_bsa", "IEA 133", "BSA 138", "Accomplice Witness (सह-अपराधी गवाह)", "same", "सह-अपराधी सक्षम साक्षी है और केवल असंपुष्ट परिसाक्ष्य पर दोषसिद्धि अवैध नहीं है (यद्यपि व्यवहार में BSA 119(b) संपुष्टि अपेक्षित है)।", "BSA धारा 138 में समान प्रावधान यथावत।", "धारा 133 IEA से 138 BSA हुई।"], ["iea_bsa", "IEA 137–138", "BSA 142–143", "Examination-in-Chief, Cross-Examination & Re-Examination (मुख्य परीक्षा, जिरह व पुनः परीक्षा)", "same", "गवाह की पहले मुख्य परीक्षा, फिर प्रतिपक्षी द्वारा जिरह (Cross-Examination), फिर बुलाने वाले पक्ष द्वारा पुनः परीक्षा।", "BSA 142–143 में परीक्षण की परिभाषा व क्रम यथावत।", "धारा 137–138 IEA अब **BSA 142–143** हैं।"], ["iea_bsa", "IEA 141–143", "BSA 146", "Leading Questions in Cross-Examination (सूचक प्रश्न — जिरह का मूल अस्त्र)", "same", "उत्तर सुझाने वाले सूचक प्रश्न मुख्य परीक्षा में वर्जित (142), परंतु **जिरह (Cross-Examination) में सदैव अनुमत** (143)।", "BSA 146(1)–(4) में तीनों धाराओं (141, 142, 143) को एक ही धारा 146 में समाहित किया गया है।", "जिरह के सूचक प्रश्न अब **BSA 146(4)** के अंतर्गत आते हैं।"], ["iea_bsa", "IEA 145", "BSA 148", "Cross-Examination as to Previous Statements in Writing (पिछले बयानों से विरोधाभास — Confrontation)", "same", "गवाह के पूर्व लिखित बयान (जैसे 161/180 बयान, FIR, शपथ-पत्र) से जिरह कर विरोधाभास साबित करना — खंडन करने से पहले गवाह का ध्यान उस अंश की ओर आकर्षित करना अनिवार्य।", "BSA धारा 148 में पूर्व कथनों से जिरह व विरोधाभास का नियम यथावत।", "जिरह की सबसे महत्वपूर्ण धारा 145 IEA अब **BSA 148** है।"], ["iea_bsa", "IEA 146", "BSA 149", "Questions Lawful in Cross-Examination (जिरह में विधिपूर्ण प्रश्न — सत्यवादिता की जाँच)", "same", "जिरह में गवाह की सत्यवादिता परखने, उसकी स्थिति जानने और चरित्र पर आक्षेप कर विश्वसनीयता हिलाने वाले प्रश्न विधिपूर्ण हैं (बलात्कार पीड़िता के पूर्व चरित्र पर प्रश्न वर्जित)।", "BSA धारा 149 में समान प्रावधान व पीड़िता सुरक्षा परंतुक यथावत।", "धारा 146 IEA अब BSA 149 है।"], ["iea_bsa", "IEA 154", "BSA 157", "Hostile Witness — Question by Party to Own Witness (पक्षद्रोही साक्षी)", "same", "न्यायालय के विवेक से जो पक्ष गवाह बुलाए वह भी अपने गवाह से जिरह जैसे प्रश्न पूछ सकता है (पक्षद्रोही गवाह)।", "BSA धारा 157 में समान प्रावधान यथावत।", "धारा 154 IEA अब **BSA 157** है।"], ["iea_bsa", "IEA 155", "BSA 158", "Impeaching Credit of Witness (साक्षी की विश्वसनीयता पर अधिक्षेप करना)", "same", "अविश्वसनीयता, रिश्वत या पूर्व असंगत कथनों के प्रमाण द्वारा गवाह की विश्वसनीयता समाप्त करना।", "BSA धारा 158 में समान प्रावधान यथावत।", "धारा 155 IEA अब BSA 158 है।"], ["iea_bsa", "IEA 157", "BSA 160", "Former Statements of Witness to Corroborate (संपुष्टि हेतु पूर्व कथन)", "same", "घटना के समय या तुरंत बाद दिए गए पूर्व कथन से गवाह की गवाही की संपुष्टि करना।", "BSA धारा 160 में समान प्रावधान यथावत।", "धारा 157 IEA से 160 BSA हुई।"], ["iea_bsa", "IEA 159", "BSA 162", "Refreshing Memory (स्मृति ताज़ा करना — केस डायरी/मेडिकल रिपोर्ट से)", "same", "गवाह (जैसे डॉक्टर या विवेचक) घटना समय या तुरंत बाद लिखे लेख से गवाही के दौरान स्मृति ताज़ा कर सकता है।", "BSA धारा 162 में समान प्रावधान यथावत।", "धारा 159 IEA से 162 BSA हुई।"], ["iea_bsa", "IEA 165", "BSA 168", "Judge Power to Put Questions or Order Production (न्यायाधीश की प्रश्न पूछने की शक्ति)", "same", "सुसंगत तथ्य खोजने या उचित प्रमाण पाने हेतु न्यायाधीश किसी भी समय किसी भी गवाह/पक्ष से कोई भी प्रश्न पूछ सकते हैं।", "BSA धारा 168 में समान शक्ति यथावत।", "धारा 165 IEA अब **BSA 168** है।"]];

let _mcLawFilter = 'all';
let _mcChangeFilter = 'all';
let _mcExpandedIds = new Set();

function buildUnifiedMagnaCartaList() {
  if (window._cachedMagnaCartaList) return window._cachedMagnaCartaList;
  const list = [];
  const seenKey = new Set();

  // 1. Add all rich Magna Carta entries with complete statutory definitions & changes
  LEGAL_MAGNA_CARTA_CORE.forEach((e, idx) => {
    const [law, oldSec, newSec, title, status, oldDef, newDef, changeNote] = e;
    const k = `${oldSec}|${newSec}`.toLowerCase();
    seenKey.add(k);
    list.push({ id: 'mc_' + idx, law, oldSec, newSec, title, status, oldDef, newDef, changeNote });
  });

  // 2. Auto-merge EVERY remaining entry from SECTION_CONVERTER so NOT A SINGLE section is missed!
  (SECTION_CONVERTER || []).forEach((r, idx) => {
    const oldSec = String(r[0] || '').trim(), newSec = String(r[1] || '').trim(), title = String(r[2] || '').trim();
    const k = `${oldSec}|${newSec}`.toLowerCase();
    if (seenKey.has(k)) return;
    // Also skip if exact oldSec number already represented in core
    const oldNorm = oldSec.replace(/\s+/g, ' ').toLowerCase();
    if (list.some(x => x.oldSec.toLowerCase() === oldNorm || x.newSec.toLowerCase() === newSec.toLowerCase())) return;
    const law = /^CrPC/i.test(oldSec) ? 'crpc_bnss' : (/^IEA/i.test(oldSec) ? 'iea_bsa' : 'ipc_bns');
    const actOldName = law === 'crpc_bnss' ? 'दंड प्रक्रिया संहिता, 1973 (CrPC)' : (law === 'iea_bsa' ? 'भारतीय साक्ष्य अधिनियम, 1872 (IEA)' : 'भारतीय दंड संहिता, 1860 (IPC)');
    const actNewName = law === 'crpc_bnss' ? 'भारतीय नागरिक सुरक्षा संहिता, 2023 (BNSS)' : (law === 'iea_bsa' ? 'भारतीय साक्ष्य अधिनियम, 2023 (BSA)' : 'भारतीय न्याय संहिता, 2023 (BNS)');
    list.push({
      id: 'sc_' + idx,
      law,
      oldSec,
      newSec,
      title,
      status: 'same',
      oldDef: `${actOldName} की धारा ${oldSec} — ${title} के संबंध में विधिक प्रावधान एवं दंड/प्रक्रिया।`,
      newDef: `${actNewName} की धारा ${newSec} — ${title} के संबंध में अद्यतन विधिक प्रावधान (1 जुलाई 2024 से प्रभावी)।`,
      changeNote: `पुराने कानून की धारा ${oldSec} को नई संहिता 2023 में धारा ${newSec} के रूप में पुनर्संख्यांकित किया गया है।`
    });
  });

  window._cachedMagnaCartaList = list;
  return list;
}

function setMagnaCartaLaw(law, btn) {
  hapticTap(7);
  _mcLawFilter = law || 'all';
  document.querySelectorAll('#mcLawTabs .mc-law-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-law') === _mcLawFilter));
  renderSectionTable();
}

function setMagnaCartaChangeFilter(st, btn) {
  hapticTap(7);
  _mcChangeFilter = st || 'all';
  document.querySelectorAll('#mcChangeChips .chip').forEach(c => c.classList.remove('active-filter'));
  if (btn) btn.classList.add('active-filter');
  renderSectionTable();
}

function clearMagnaCartaSearch() {
  const inp = document.getElementById('secSearchInput');
  if (inp) { inp.value = ''; inp.focus(); }
  renderSectionTable();
}

function toggleMagnaCartaRow(itemId) {
  hapticTap(6);
  if (_mcExpandedIds.has(itemId)) _mcExpandedIds.delete(itemId);
  else _mcExpandedIds.add(itemId);
  renderSectionTable();
}

function copyMagnaCartaItem(itemId) {
  const item = buildUnifiedMagnaCartaList().find(x => x.id === itemId);
  if (!item) return;
  const txt = `${item.oldSec} ⇄ ${item.newSec}\n${item.title}\n\nपुरानी संहिता (${item.oldSec}):\n${item.oldDef}\n\nनई संहिता 2023 (${item.newSec}):\n${item.newDef}\n\nप्रमुख बदलाव:\n${item.changeNote}`;
  navigator.clipboard?.writeText(txt).then(() => showToast('✔ धारा व परिभाषा कॉपी हो गई!'));
}

function shareMagnaCartaWA(itemId) {
  const item = buildUnifiedMagnaCartaList().find(x => x.id === itemId);
  if (!item) return;
  const txt = `*⚖️ संहिता तुलना — ${item.oldSec} ⇄ ${item.newSec}*\n*${item.title}*\n\n*पुरानी धारा (${item.oldSec}):*\n${item.oldDef}\n\n*नई धारा 2023 (${item.newSec}):*\n${item.newDef}\n\n*🔍 प्रमुख बदलाव:*\n${item.changeNote}\n\n— _${getActiveFirmEn()}_`;
  window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
}

function openMagnaCartaBareAct(law, isNew) {
  const idMap = {
    ipc_bns: isNew ? 'bns_2023' : 'ipc_1860',
    crpc_bnss: isNew ? 'bnss_2023' : 'crpc_1973',
    iea_bsa: isNew ? 'bsa_2023' : 'iea_1872'
  };
  openBareActPdfViewer(idMap[law] || 'bns_2023', false);
}

function renderSectionTable() {
  const box = document.getElementById('secRefTable');
  if (!box) return;
  const rawQ = (document.getElementById('secSearchInput')?.value || '').trim();
  const qClean = cleanSearchTokenStr(convertDevanagariDigits(rawQ));
  const qToks = qClean ? qClean.split(' ').filter(Boolean) : [];
  const all = buildUnifiedMagnaCartaList();

  const scored = [];
  for (const item of all) {
    if (_mcLawFilter !== 'all' && item.law !== _mcLawFilter) continue;
    if (_mcChangeFilter !== 'all' && item.status !== _mcChangeFilter) continue;

    if (!qToks.length) {
      scored.push({ item, sc: 10 });
      continue;
    }
    const hay = cleanSearchTokenStr(`${item.oldSec} ${item.newSec} ${item.title} ${item.oldDef} ${item.newDef} ${item.changeNote}`);
    const phonH = getPhoneticWords(hay);
    if (!qToks.every(tk => textMatchesQueryToken(hay, phonH, tk))) continue;

    // Exact section number match jumps right to #1!
    let sc = 20;
    const oldNums = (item.oldSec.match(/\d+[a-z]?/gi) || []).map(x => x.toLowerCase());
    const newNums = (item.newSec.match(/\d+[a-z]?/gi) || []).map(x => x.toLowerCase());
    if (oldNums.includes(qClean) || newNums.includes(qClean)) sc += 250;
    else if (item.oldSec.toLowerCase().includes(qClean) || item.newSec.toLowerCase().includes(qClean)) sc += 140;
    else if (item.title.toLowerCase().includes(qClean)) sc += 80;
    scored.push({ item, sc });
  }

  scored.sort((a, b) => b.sc - a.sc);
  const cntEl = document.getElementById('mcResultCount');
  if (cntEl) cntEl.textContent = `कुल मिली धाराएँ: ${scored.length} / ${all.length}`;

  if (!scored.length) {
    box.innerHTML = `<div class="item-card" style="text-align:center; padding:18px;">
      <b>"${escapeHtml(rawQ)}" से संबंधित कोई धारा नहीं मिली।</b><br>
      <small style="color:var(--muted);">उदाहरण: 302, 103, 420, 318, 438, 482, 173, 187, 65B, 63, हत्या, जमानत, FIR लिखें या ऊपर लॉ टैब "सभी" चुनें।</small>
    </div>`;
    return;
  }

  const tagMap = {
    changed: ['प्रमुख बदलाव', 'mc-tag-changed'],
    new: ['नई धारा 2023', 'mc-tag-new'],
    omitted: ['निरस्त / हटाई गई', 'mc-tag-omitted'],
    same: ['धारा रूपांतरण', 'mc-tag-same']
  };
  const lawLblOld = { ipc_bns: 'पुरानी IPC', crpc_bnss: 'पुरानी CrPC', iea_bsa: 'पुरानी IEA' };
  const lawLblNew = { ipc_bns: 'नई BNS 2023', crpc_bnss: 'नई BNSS 2023', iea_bsa: 'नई BSA 2023' };

  // Auto-expand top match if user searched a specific section number & got <= 3 matches!
  const autoOpenSingle = Boolean(qClean && scored.length <= 2);

  box.innerHTML = scored.map(({ item }) => {
    const isOpen = autoOpenSingle || _mcExpandedIds.has(item.id);
    const [tLbl, tCls] = tagMap[item.status] || tagMap.same;
    const oldL = lawLblOld[item.law] || 'पुरानी धारा';
    const newL = lawLblNew[item.law] || 'नई धारा';
    return `<div class="mc-item ${isOpen ? 'is-open' : ''}">
      <div class="mc-row-head" onclick="toggleMagnaCartaRow('${item.id}')">
        <div class="mc-pair-grid">
          <div class="mc-sec-box mc-sec-old">
            <span class="mc-sec-lbl">${oldL}</span>
            <span class="mc-sec-num">${highlightMatchHtml(item.oldSec, rawQ)}</span>
          </div>
          <div class="mc-arrow">⇄</div>
          <div class="mc-sec-box mc-sec-new">
            <span class="mc-sec-lbl">${newL}</span>
            <span class="mc-sec-num">${highlightMatchHtml(item.newSec, rawQ)}</span>
          </div>
        </div>
        <div class="mc-title-line">
          <span class="mc-title-txt">${highlightMatchHtml(item.title, rawQ)}</span>
          <div style="display:flex; align-items:center; gap:5px;">
            <span class="mc-tag ${tCls}">${tLbl}</span>
            <span style="font-size:0.75rem; color:var(--primary); font-weight:800;">${isOpen ? '▲ बंद' : '▼ परिभाषा'}</span>
          </div>
        </div>
      </div>
      ${isOpen ? `<div class="mc-drawer">
        <div class="mc-def-grid">
          <div class="mc-def-card mc-def-old">
            <b style="color:#334155; display:block; margin-bottom:4px;">📜 ${escapeHtml(item.oldSec)} (${oldL} — वैधानिक परिभाषा व प्रावधान)</b>
            <div>${highlightMatchHtml(item.oldDef, rawQ)}</div>
          </div>
          <div class="mc-def-card mc-def-new">
            <b style="color:#1E3A8A; display:block; margin-bottom:4px;">⚖️ ${escapeHtml(item.newSec)} (${newL} — वैधानिक परिभाषा व प्रावधान)</b>
            <div>${highlightMatchHtml(item.newDef, rawQ)}</div>
          </div>
        </div>
        <div class="mc-change-box">
          <b>🔍 क्या बदलाव हुआ (Statutory Change Analysis):</b> ${highlightMatchHtml(item.changeNote, rawQ)}
        </div>
        <div class="row" style="gap:6px;">
          <button type="button" class="btn btn-soft btn-sm" onclick="copyMagnaCartaItem('${item.id}')">📋 कॉपी करें</button>
          <button type="button" class="btn btn-wa btn-sm" onclick="shareMagnaCartaWA('${item.id}')">📲 WhatsApp शेयर</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="openMagnaCartaBareAct('${item.law}', true)">📖 नया एक्ट PDF</button>
        </div>
      </div>` : ''}
    </div>`;
  }).join('');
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
function buildGeminiContentsPayload(userPrompt, extraParts, turnsHistory = []) {
  const contents = [];
  for (const h of (turnsHistory || []).slice(-12)) {
    const txt = String(h.text || '').trim();
    if (!txt) continue;
    contents.push({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: txt.slice(0, 2000) }] });
  }
  contents.push({ role: 'user', parts: [...(extraParts || []), { text: userPrompt }] });
  return contents;
}

async function callGoogleNonStream(modelId, systemText, userPrompt, extraParts, turnsHistory = []) {
  const key = cleanKey(settings.apiKey);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(key)}`;
  const bodyObj = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: buildGeminiContentsPayload(userPrompt, extraParts, turnsHistory),
    generationConfig: { temperature: 0.32, topP: 0.92, maxOutputTokens: 4096 }
  };
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bodyObj)
  }, 45000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  const j = await res.json();
  const parts = j?.candidates?.[0]?.content?.parts || [];
  const txt = parts.filter(p => p && p.text && !p.thought).map(p => p.text).join('').trim();
  return { ok: Boolean(txt), status: 200, text: txt, errMsg: txt ? '' : 'Empty response' };
}

async function streamGoogleModel(modelId, systemText, userPrompt, extraParts, onChunk, turnsHistory = []) {
  const key = cleanKey(settings.apiKey);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;
  const bodyObj = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: buildGeminiContentsPayload(userPrompt, extraParts, turnsHistory),
    generationConfig: { temperature: 0.32, topP: 0.92, maxOutputTokens: 4096 }
  };
  const res = await fetchWithTimeout(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bodyObj) }, 45000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  if (!res.body || !res.body.getReader) {
    const fb = await callGoogleNonStream(modelId, systemText, userPrompt, extraParts, turnsHistory);
    if (fb.ok && onChunk) onChunk(fb.text);
    return fb;
  }
  const reader = res.body.getReader(), decoder = new TextDecoder('utf-8'); let full = '', buf = '';
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    buf += decoder.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
    for (const ln of lines) {
      if (!ln.startsWith('data:')) continue;
      const payload = ln.slice(5).trim(); if (!payload || payload === '[DONE]') continue;
      try {
        const parts = JSON.parse(payload)?.candidates?.[0]?.content?.parts || [];
        for (const p of parts) { if (p.text && !p.thought) { full += p.text; if (onChunk) onChunk(full); } }
      } catch (e) {}
    }
  }
  if (!full.trim()) {
    const fb = await callGoogleNonStream(modelId, systemText, userPrompt, extraParts, turnsHistory);
    if (fb.ok && onChunk) onChunk(fb.text);
    return fb;
  }
  return { ok: true, status: 200, text: full.trim() };
}

async function discoverLiveGroqModels(gKey) {
  const res = await fetchWithTimeout('https://api.groq.com/openai/v1/models', { headers: { 'Authorization': `Bearer ${gKey}` } }, 12000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} throw new Error(`Groq Key Error (${res.status}): ${em}`); }
  const ids = ((await res.json()).data || []).map(m => m.id).filter(id => !/whisper|guard|tts|playai|audio|vision|prompt-guard|safeguard/i.test(id));
  return [...new Set([...ids.filter(i => i.includes('llama-3.3-70b-versatile')), ...ids.filter(i => /deepseek|qwen|llama-4|gpt-oss/i.test(i)), ...ids.filter(i => i.includes('llama-3.1-8b-instant')), ...ids])];
}

async function streamGroqCloud(systemText, userPrompt, onChunk, turnsHistory = []) {
  const gKey = cleanKey(settings.groqKey); if (!gKey) return { ok: false, status: 0, errMsg: 'No Groq key.' };
  let modelId = settings.groqModel;
  if (!modelId || modelId === 'auto') {
    const live = (settings.groqDiscovered && settings.groqDiscovered.length) ? settings.groqDiscovered : await discoverLiveGroqModels(gKey);
    if (!live.length) return { ok: false, status: 404, errMsg: 'No active chat models on Groq key.' };
    settings.groqDiscovered = live; settings.groqModel = live[0]; modelId = live[0]; storeSet('sarthi_v3_settings', settings); populateGroqDropdown(live);
  }
  const safeSys = systemText.length > 13000 ? (systemText.slice(0, 12500) + '\n...[compact]') : systemText;
  const msgs = [{ role: 'system', content: safeSys }];
  for (const h of (turnsHistory || []).slice(-8)) {
    if (h && h.text) msgs.push({ role: h.role === 'model' ? 'assistant' : 'user', content: String(h.text).slice(0, 1400) });
  }
  msgs.push({ role: 'user', content: userPrompt });
  const res = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${gKey}` },
    body: JSON.stringify({ model: modelId, stream: true, temperature: 0.28, max_tokens: 3072, messages: msgs })
  }, 30000);
  if (!res.ok) { let em = ''; try { const j = await res.json(); em = j?.error?.message || ''; } catch (e) {} return { ok: false, status: res.status, errMsg: em }; }
  const reader = res.body.getReader(), decoder = new TextDecoder('utf-8'); let full = '', buf = '';
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    buf += decoder.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
    for (const ln of lines) { if (!ln.startsWith('data:')) continue; const p = ln.slice(5).trim(); if (!p || p === '[DONE]') continue; try { const d = JSON.parse(p)?.choices?.[0]?.delta?.content; if (d) { full += d; if (onChunk) onChunk(full); } } catch (e) {} }
  }
  return { ok: Boolean(full.trim()), status: 200, text: full.trim() };
}

async function callCloudFast(systemText, userPrompt, extraParts = [], onChunk = null, turnsHistory = []) {
  const mode = settings.provider || 'auto';
  const isProDepth = (settings.aiDepth || 'pro') === 'pro';
  const hasMedia = extraParts && extraParts.length > 0;
  let errs = [];
  if (mode === 'groq' && !hasMedia) {
    const gr = await streamGroqCloud(systemText, userPrompt, onChunk, turnsHistory);
    if (gr.ok) return gr.text;
    throw new Error(`Groq Error (${gr.status}): ${gr.errMsg}`);
  }
  if (cleanKey(settings.apiKey) && mode !== 'groq') {
    const activeG = getActiveGoogleModel();
    const discovered = (settings.discoveredModels || []);
    const primaryChain = isProDepth
      ? ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-flash-latest', 'gemini-2.0-flash', 'gemini-2.5-flash-lite']
      : ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
    const chain = [...new Set([
      ...(activeG && !/3\.8|exp/i.test(activeG) && activeG !== 'gemini-2.5-pro' ? [activeG] : []),
      ...primaryChain,
      ...discovered.filter(m => /flash|pro/i.test(m) && !/embedding|tts|image|audio/i.test(m)).slice(0, 4)
    ])];
    for (const mId of chain) {
      try {
        const r = await streamGoogleModel(mId, systemText, userPrompt, extraParts, onChunk, turnsHistory);
        if (r.ok) return r.text;
        errs.push(`${mId} (${r.status}${r.errMsg ? ': ' + r.errMsg.slice(0, 65) : ''})`);
        if (r.status === 401 || r.status === 403) break;
      } catch (e) { errs.push(`${mId} (${e.message})`); }
    }
  }
  if (cleanKey(settings.groqKey) && !hasMedia) {
    try { const gr = await streamGroqCloud(systemText, userPrompt, onChunk, turnsHistory); if (gr.ok) return gr.text; errs.push(`Groq (${gr.status}${gr.errMsg ? ': ' + gr.errMsg.slice(0, 60) : ''})`); } catch (e) { errs.push(`Groq (${e.message})`); }
  }
  if (cleanKey(settings.orKey) && !hasMedia) {
    const orMsgs = [{ role: 'system', content: systemText.slice(0, 15000) }];
    for (const h of (turnsHistory || []).slice(-8)) {
      if (h && h.text) orMsgs.push({ role: h.role === 'model' ? 'assistant' : 'user', content: String(h.text).slice(0, 1400) });
    }
    orMsgs.push({ role: 'user', content: userPrompt });
    const orModels = ['openrouter/free', 'meta-llama/llama-3.3-70b-instruct:free', 'deepseek/deepseek-r1-0528:free', 'google/gemma-3-27b-it:free'];
    for (const orModel of orModels) {
      try {
        const orRes = await fetchWithTimeout('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${cleanKey(settings.orKey)}`, 'HTTP-Referer': location.origin, 'X-Title': 'ASR Smart Junior' },
          body: JSON.stringify({ model: orModel, temperature: 0.28, max_tokens: 3072, messages: orMsgs })
        }, 35000);
        if (orRes.ok) {
          const j = await orRes.json();
          const txt = j?.choices?.[0]?.message?.content || '';
          if (txt.trim()) { if (onChunk) onChunk(txt.trim()); return txt.trim(); }
        } else errs.push(`OpenRouter ${orModel.split('/')[1] || orModel} (${orRes.status})`);
      } catch (e) { errs.push(`OpenRouter (${e.message})`); }
    }
  }
  throw new Error(`Cloud AI जवाब नहीं दे पाया (${errs.join(' | ') || 'कोई AI Key सेव नहीं'})। ऊपर "🔑 API Keys" दबाकर अपनी Google Gemini / Groq Key जाँचें।`);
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
      const r = await streamGoogleModel(mId, 'Reply OK', 'Ping', [], null, []);
      if (r.ok) { settings.model = mId; storeSet('sarthi_v3_settings', settings); document.getElementById('modelSelect').value = mId; toggleCustomModel(); logs.push(`<b style="color:var(--ok);">${mId} → Connected & Saved!</b>`); diag.innerHTML = logs.join('<br>'); showToast(`Connected: ${mId}`); return; }
      else { logs.push(`• ${mId} → HTTP ${r.status}`); diag.innerHTML = logs.join('<br>'); }
    }
    logs.push('Google व्यस्त है — Groq Auto-Connect आज़माएँ।'); diag.innerHTML = logs.join('<br>');
  } catch (e) { diag.innerHTML = escapeHtml(e.message); }
}
async function testGoogleSelected() { saveSettings(); const diag = document.getElementById('diagBox'); diag.style.display = 'block'; const mId = getActiveGoogleModel(); diag.innerHTML = `Checking <b>${escapeHtml(mId)}</b>...`; try { const r = await streamGoogleModel(mId, 'Reply OK', 'Ping', [], null, []); diag.innerHTML = r.ok ? `<b style="color:var(--ok);">${escapeHtml(mId)} Connected & Fast!</b>` : `HTTP ${r.status}: ${escapeHtml(r.errMsg)}`; } catch (e) { diag.innerHTML = escapeHtml(e.message); } }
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
function populateModelDropdown(list) { const sel = document.getElementById('modelSelect'), cur = settings.model || 'gemini-flash-latest', merged = [...new Set(['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-flash-latest', ...(list || [])])]; sel.innerHTML = merged.map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('') + `<option value="custom">Custom Model ID</option>`; sel.value = merged.includes(cur) ? cur : 'custom'; toggleCustomModel(); }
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

function extractEntityNameTokens(raw) {
  const stopWords = new Set([
    'के','का','की','को','में','मे','पर','से','तक','ने','और','या','भी','ही','तो','यह','वह','इस','उस','इन','उन','अपना','अपने','हमारा','मेरा',
    'कितनी','कितने','कितना','कौन','कब','कहाँ','क्यों','कैसे','क्या','लगी','लगा','लगे','हुई','हुआ','हुए','आया','आए','आई','मिला','मिले','मिली','दी','दिया','दिए',
    'है','हैं','था','थे','थी','होगा','होगी','रहा','रही','रहे','गया','गई','गए','कर','करो','करें','दो','दे','बताओ','बताइए','दिखाओ','दिखाइए','लिखो','निकालो',
    'डेट','डेट्स','तारीख','तारीखें','तारीखों','पेशी','पेशियां','पेशियाँ','पैसा','पैसे','रुपये','रुपए','फीस','खर्चा','हिसाब','बकाया','जमा','प्राप्त','कुल','सभी','सारे','सारी',
    'मुकदमे','मुकदमा','मुकदमों','केस','केसों','फाइल','फाइलें','कोर्ट','न्यायालय','थाना','धारा','स्टेज','स्टेटस','विवरण','रिपोर्ट','इतिहास','रिकॉर्ड','सूची','लिस्ट',
    'पिछली','पुरानी','अगली','आज','कल','परसों','महीने','साल','दिन','अब','अभी','तक','वाला','वाले','वाली','जी','साहब','भाई',
    'the','a','an','of','in','on','for','to','from','with','by','and','or','is','are','was','were','has','have','had','how','many','much','what','which','when','where','who',
    'case','cases','date','dates','hearing','hearings','money','amount','fee','fees','paid','received','due','balance','total','all','list','show','tell','give','report','status','detail','details','history','client','party','court','next','last','past','previous',
    'ke','ka','ki','ko','me','mein','par','se','kitni','kitne','kitna','kaun','kab','kya','lagi','laga','lage','aaya','aaye','paise','paisa','rupaye','tarikh','tareekh','mukadme','mukadma','mukadmo','hisab','batao','dikhao','kul','sabhi','saare','hai','hain','tha','the'
  ]);
  const cleaned = cleanSearchTokenStr(raw);
  const rawToks = cleaned.split(' ').filter(w => w && w.length >= 2 && !/^\d+$/.test(w));
  const kept = [];
  for (const w of rawToks) {
    if (stopWords.has(w)) continue;
    const lat = devanagariToLatin(w).replace(/[^a-z0-9]/g, '');
    if (lat && stopWords.has(lat)) continue;
    if (w.length >= 2) kept.push(w);
  }
  return [...new Set(kept)];
}

function findBestCaseInQuery(raw) {
  const lowRaw = cleanSearchTokenStr(raw);
  const queryWords = extractEntityNameTokens(raw);
  let bestCase = null, bestScore = 0;
  for (const c of tasks.filter(x => x.type === 'court')) {
    let sc = 0;
    const ct = cleanSearchTokenStr(c.title), cn = cleanSearchTokenStr(c.caseNo), cp = cleanSearchTokenStr(c.person), co = cleanSearchTokenStr(c.coParties || '');
    const allTxt = `${ct} ${cn} ${cp} ${co}`;
    const phonWords = getPhoneticWords(allTxt);
    if (ct && ct.length >= 3 && lowRaw.includes(ct)) sc += 120;
    if (cn && cn.length >= 2 && lowRaw.includes(cn)) sc += 100;
    if (cp && cp.length >= 3 && lowRaw.includes(cp)) sc += 70;
    for (const qw of queryWords) { if (textMatchesQueryToken(allTxt, phonWords, qw)) sc += 36; }
    ct.split(' ').filter(w => w.length >= 3 && w !== 'state' && w !== 'vs').forEach(w => { if (lowRaw.includes(w)) sc += 22; });
    if (sc > bestScore) { bestScore = sc; bestCase = c; }
  }
  return bestScore >= 22 ? bestCase : null;
}

function findAllMatchingCasesAndRecordsForPerson(raw) {
  const entityTokens = extractEntityNameTokens(raw);
  if (!entityTokens.length) return { entityTokens: [], matchedCases: [], standaloneFees: [], standaloneExps: [], standaloneCb: [] };
  const matchEntity = (textStr) => {
    const cleanH = cleanSearchTokenStr(textStr);
    if (!cleanH) return false;
    const phonH = getPhoneticWords(cleanH);
    if (entityTokens.every(tk => textMatchesQueryToken(cleanH, phonH, tk))) return true;
    if (entityTokens.length > 1) {
      const strong = entityTokens.filter(tk => devanagariToLatin(tk).replace(/[^a-z0-9]/g, '').length >= 3);
      if (strong.length && strong.every(tk => textMatchesQueryToken(cleanH, phonH, tk))) return true;
    }
    return false;
  };
  const scoreEntityMatch = (textStr) => {
    const cleanH = cleanSearchTokenStr(textStr);
    if (!cleanH) return 0;
    const phonH = getPhoneticWords(cleanH);
    let hits = 0;
    for (const tk of entityTokens) { if (textMatchesQueryToken(cleanH, phonH, tk)) hits++; }
    return hits;
  };
  let matchedCases = tasks.filter(t => t.type === 'court').filter(t => {
    const coNames = Array.isArray(t.coPartyContacts) ? t.coPartyContacts.map(x => `${x.name || ''} ${x.phone || ''}`).join(' ') : '';
    return matchEntity(`${t.title || ''} ${t.person || ''} ${t.coParties || ''} ${coNames} ${t.caseNo || ''} ${t.crimeNo || ''}`);
  });
  if (!matchedCases.length && entityTokens.length > 1) {
    const scored = tasks.filter(t => t.type === 'court').map(t => {
      const coNames = Array.isArray(t.coPartyContacts) ? t.coPartyContacts.map(x => `${x.name || ''} ${x.phone || ''}`).join(' ') : '';
      return { t, hits: scoreEntityMatch(`${t.title || ''} ${t.person || ''} ${t.coParties || ''} ${coNames}`) };
    }).filter(x => x.hits >= 1);
    if (scored.length) {
      const maxH = Math.max(...scored.map(x => x.hits));
      matchedCases = scored.filter(x => x.hits === maxH).map(x => x.t);
    }
  }
  const matchedCaseIds = new Set(matchedCases.map(c => Number(c.id)));
  const matchedTitlesNorm = new Set(matchedCases.map(c => normalizeMatchStr(c.title)).filter(Boolean));
  const isLinked = (o) => {
    if (!o) return false;
    if (o.caseId && matchedCaseIds.has(Number(o.caseId))) return true;
    const oc = normalizeMatchStr(o.caseTitle || o.client || o.title);
    return Boolean(oc && matchedTitlesNorm.has(oc));
  };
  const standaloneFees = (feeLedger || []).filter(f => !isLinked(f) && (matchEntity(`${f.client || ''} ${f.miscDetail || ''}`) || scoreEntityMatch(`${f.client || ''} ${f.miscDetail || ''}`) >= 1));
  const standaloneExps = (expenseLedger || []).filter(e => !isLinked(e) && (matchEntity(`${e.client || ''} ${e.miscDetail || ''}`) || scoreEntityMatch(`${e.client || ''} ${e.miscDetail || ''}`) >= 1));
  const standaloneCb = (cashbook || []).filter(c => !isLinked(c) && (matchEntity(`${c.title || ''} ${c.note || ''}`) || scoreEntityMatch(`${c.title || ''}`) >= 1));
  return { entityTokens, matchedCases, standaloneFees, standaloneExps, standaloneCb };
}

function getAllUniqueDatesForCase(c) {
  const byIso = new Map();
  const addDt = (iso, label, isCurrent = false) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
    if (!byIso.has(iso)) byIso.set(iso, { date: iso, notes: [], isCurrent });
    const rec = byIso.get(iso);
    if (isCurrent) rec.isCurrent = true;
    if (label && !rec.notes.includes(label)) rec.notes.push(label);
  };
  if (Array.isArray(c.history)) {
    for (const h of c.history) {
      if (!h || !h.date) continue;
      addDt(h.date, [h.stage || '', h.todayWork || h.orderSummary || ''].filter(Boolean).join(' — ') || 'पेशी / तारीख', false);
    }
  }
  if (c.date) addDt(c.date, `${c.stage || 'नियत पेशी'} (वर्तमान/अगली तारीख)`, true);
  if (c.disposalDate) addDt(c.disposalDate, `⚖️ निस्तारित (${c.disposalType || 'Disposed'})`, false);
  return [...byIso.values()].sort((a, b) => a.date.localeCompare(b.date));
}

function buildPersonMultiCaseDossierResponse(raw) {
  const { entityTokens, matchedCases, standaloneFees, standaloneExps, standaloneCb } = findAllMatchingCasesAndRecordsForPerson(raw);
  if (!matchedCases.length && !standaloneFees.length && !standaloneExps.length && !standaloneCb.length) return null;
  const labelName = entityTokens.join(' ');
  const activeCount = matchedCases.filter(c => c.status !== 'disposed' && !c.disposed).length;
  const dispCount = matchedCases.length - activeCount;
  let grandDatesCount = 0, grandFeeAgreed = 0, grandFeePaid = 0, grandFeeDue = 0, grandExpRec = 0, grandCbIn = 0, grandCbOut = 0;
  const caseHtmlBlocks = [], plainLines = [];

  for (let idx = 0; idx < matchedCases.length; idx++) {
    const c = matchedCases[idx];
    const allDates = getAllUniqueDatesForCase(c);
    const fh = getCaseFinancialHistory(c);
    grandDatesCount += allDates.length; grandFeeAgreed += fh.feeTotal; grandFeePaid += fh.feeRec;
    grandFeeDue += fh.feeDue; grandExpRec += fh.expRecTotal; grandCbIn += fh.cbInTotal; grandCbOut += fh.cbOutTotal;

    const datesListHtml = allDates.length
      ? allDates.map((d, di) => `<div style="font-size:0.79rem; padding:2px 0;">${di + 1}. <b>${niceDate(d.date)}</b> (${niceHindiFullDate(d.date)}) — ${escapeHtml(d.notes.join(' | '))}</div>`).join('')
      : `<div style="font-size:0.79rem; color:var(--muted);">कोई तारीख दर्ज नहीं</div>`;
    const payLogs = [
      ...fh.feeLogs.map(x => `• ${niceDate(x.date)}: <b style="color:var(--ok);">₹${x.amt.toLocaleString('en-IN')}</b> (फीस • ${escapeHtml(x.mode || 'Cash')}${x.note ? ' • ' + escapeHtml(x.note) : ''})`),
      ...fh.expLogs.map(x => `• ${niceDate(x.date)}: <b style="color:var(--primary);">₹${x.amt.toLocaleString('en-IN')}</b> (${escapeHtml(x.head)})`),
      ...fh.cbInLogs.map(x => `• ${niceDate(x.date)}: <b style="color:var(--ok);">₹${x.amt.toLocaleString('en-IN')}</b> (${escapeHtml(x.title)})`)
    ];
    const stTag = (c.status === 'disposed' || c.disposed)
      ? `<span class="pill-tag" style="background:#FEE2E2; color:#991B1B;">निस्तारित (${escapeHtml(c.disposalType || 'Disposed')})</span>`
      : `<span class="pill-tag saved">सक्रिय</span>`;

    caseHtmlBlocks.push(`
      <div style="margin-top:9px; padding:10px 11px; border-radius:14px; background:var(--surface-soft); border:1.5px solid var(--border-strong);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px; flex-wrap:wrap;">
          <b style="color:var(--primary); font-size:0.92rem;">${idx + 1}. ${escapeHtml(c.title)}</b>${stTag}
        </div>
        <div style="font-size:0.79rem; color:var(--muted); margin-top:3px;">
          न्यायालय: <b>${escapeHtml(c.court || '-')}</b> | केस नं.: <b>${escapeHtml(c.caseNo || '-')}</b> | धारा: <b>${escapeHtml(c.section || '-')}</b><br>
          पक्षकार: <b>${escapeHtml(c.person || '-')}</b> | वर्तमान स्टेज: <b>${escapeHtml(c.stage || '-')}</b>
        </div>
        <div style="margin-top:7px; padding:7px 9px; border-radius:10px; background:var(--surface); border:1px solid var(--border);">
          <b style="font-size:0.81rem; color:var(--text-strong);">📅 कुल तारीखें (Dates): ${allDates.length}</b>${datesListHtml}
        </div>
        <div style="margin-top:7px; padding:7px 9px; border-radius:10px; background:var(--ok-bg); border-left:3px solid var(--ok); font-size:0.80rem;">
          <b>💰 इस केस का पैसा:</b> कुल प्राप्त <b style="color:var(--ok);">₹${fh.grandReceived.toLocaleString('en-IN')}</b>
          (तय फीस ₹${fh.feeTotal.toLocaleString('en-IN')} | जमा ₹${fh.feeRec.toLocaleString('en-IN')} | बकाया <b style="color:${fh.feeDue > 0 ? 'var(--danger)' : 'var(--ok)'};">₹${fh.feeDue.toLocaleString('en-IN')}</b>${fh.expRecTotal > 0 ? ` | एक्सपेंस प्राप्त ₹${fh.expRecTotal.toLocaleString('en-IN')}` : ''})
          ${payLogs.length ? `<div style="margin-top:4px; line-height:1.48;">${payLogs.join('<br>')}</div>` : `<div style="margin-top:3px; color:var(--muted);">इस केस में अभी कोई भुगतान प्रविष्टि दर्ज नहीं है।</div>`}
        </div>
        <div class="ai-mini-actions" style="margin-top:7px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="closeChatSheet(); focusSingleCaseInDiary(${c.id})">📂 फाइल खोलें</button>
          <button type="button" class="btn btn-soft btn-sm" onclick="closeChatSheet(); openCaseFinancialLedgerModal(${c.id})">📒 केस हिसाब</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="closeChatSheet(); openPeshiParchiModal(${c.id})">⚖️ पेशी पर्ची</button>
        </div>
      </div>`);
    plainLines.push(`${idx + 1}. ${c.title} | Dates: ${allDates.length} (${allDates.map(d => d.date).join(', ')}) | Received: ₹${fh.grandReceived}, Due: ₹${fh.feeDue}`);
  }

  let extraMoneyHtml = '';
  if (standaloneFees.length || standaloneExps.length || standaloneCb.length) {
    const lines = [];
    for (const f of standaloneFees) {
      const rec = Number(f.receivedFee || 0), tot = Number(f.totalFee || 0), due = Math.max(0, tot - rec);
      grandFeeAgreed += tot; grandFeePaid += rec; grandFeeDue += due;
      lines.push(`• <b>अलग फीस खाता (${escapeHtml(f.miscDetail || f.client)}):</b> तय ₹${tot.toLocaleString('en-IN')} | जमा <b style="color:var(--ok);">₹${rec.toLocaleString('en-IN')}</b> | बकाया ₹${due.toLocaleString('en-IN')} (${niceDate(f.date)})`);
    }
    for (const e of standaloneExps) {
      const amt = Number(e.amount || 0);
      if (e.status === 'paid') grandExpRec += amt;
      lines.push(`• <b>एक्सपेंस (${escapeHtml(e.client)} — ${escapeHtml(e.head || 'Expense')}):</b> ₹${amt.toLocaleString('en-IN')} [${e.status === 'paid' ? 'प्राप्त' : 'बकाया'}] (${niceDate(e.date)})`);
    }
    for (const c of standaloneCb) {
      const amt = Number(c.amount || 0);
      if (c.type === 'in') grandCbIn += amt; else grandCbOut += amt;
      lines.push(`• <b>कैशबुक (${escapeHtml(c.title)}):</b> ${c.type === 'in' ? '+' : '-'}₹${amt.toLocaleString('en-IN')} (${niceDate(c.date)})`);
    }
    extraMoneyHtml = `<div style="margin-top:8px; padding:8px 10px; border-radius:12px; background:var(--surface-soft); border:1px dashed var(--border-strong); font-size:0.80rem;"><b>अतिरिक्त खाता प्रविष्टियाँ:</b><br>${lines.join('<br>')}</div>`;
  }

  const grandTotalReceived = grandFeePaid + grandExpRec + grandCbIn;
  const headerHtml = `
    <div style="padding:10px 12px; border-radius:13px; background:linear-gradient(135deg,#EFF6FF,#F8FAFC); border:1.5px solid #93C5FD; margin-bottom:6px;">
      <b style="font-size:0.96rem; color:#1E3A8A;">📊 "${escapeHtml(labelName)}" — संपूर्ण केस, तारीखें व वित्तीय रिपोर्ट</b><br>
      <div style="margin-top:5px; font-size:0.83rem; line-height:1.6; color:#0F172A;">
        • <b>कुल मुकदमे:</b> <b>${matchedCases.length}</b> (सक्रिय: ${activeCount}${dispCount ? `, निस्तारित: ${dispCount}` : ''})<br>
        • <b>कुल लगी तारीखें (All Dates):</b> <b>${grandDatesCount}</b><br>
        • <b>कुल प्राप्त पैसा:</b> <b style="color:#15803D;">₹${grandTotalReceived.toLocaleString('en-IN')}</b> (फीस जमा ₹${grandFeePaid.toLocaleString('en-IN')} + एक्सपेंस ₹${grandExpRec.toLocaleString('en-IN')}${grandCbIn ? ` + अन्य ₹${grandCbIn.toLocaleString('en-IN')}` : ''})<br>
        • <b>कुल तय फीस:</b> ₹${grandFeeAgreed.toLocaleString('en-IN')} | <b>कुल बकाया फीस:</b> <b style="color:${grandFeeDue > 0 ? '#B91C1C' : '#15803D'};">₹${grandFeeDue.toLocaleString('en-IN')}</b>
      </div>
    </div>`;
  return {
    handled: true,
    reply: `${labelName}: कुल मुकदमे ${matchedCases.length}, कुल तारीखें ${grandDatesCount}, कुल प्राप्त ₹${grandTotalReceived}, बकाया ₹${grandFeeDue}\n` + plainLines.join('\n'),
    html: headerHtml + caseHtmlBlocks.join('') + extraMoneyHtml
  };
}

async function tryLocalCommand(text) {
  const _v41Res = await tryV41SuperLocalCommand(text);
  if (_v41Res && _v41Res.handled) return _v41Res;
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

  // 11. TOTAL / ALL ACTIVE CASES SUMMARY (ONLY when NO specific person/party is named!)
  const _namedEntitiesInQ = extractEntityNameTokens(raw);
  if (_namedEntitiesInQ.length === 0 && /(कुल कितने केस|कुल मुकदमे|सभी केस|all cases|how many cases|kitne case|कितने मुकदमे)/i.test(low)) {
    const act = tasks.filter(t => t.type === 'court' && t.status === 'pending');
    const disp = tasks.filter(t => t.status === 'disposed' || t.disposed);
    const done = tasks.filter(t => t.status === 'done');
    const todayCnt = act.filter(t => t.date === todayStr(0)).length;
    const hdr = `<b>📊 चैंबर केस सारांश:</b><br>• कुल सक्रिय कोर्ट केस: <b>${act.length}</b><br>• आज की पेशियाँ: <b>${todayCnt}</b><br>• निस्तारित (Disposed): <b>${disp.length}</b> • पूर्ण: <b>${done.length}</b>`;
    const sample = act.slice(0, 8).map(c => buildAiInteractiveCaseCardHtml(c)).join('');
    return { handled: true, reply: `सक्रिय केस: ${act.length}, आज: ${todayCnt}, निस्तारित: ${disp.length}`, html: hdr + sample };
  }

  // 12. CHAMBER CASH & EXPENSE RECEIVED SUMMARY (ONLY when NO specific person/party is named!)
  if (_namedEntitiesInQ.length === 0 && isMoneyQ && !isMutationVerb && !/\d{3,}/.test(raw)) {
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
    box.innerHTML = `<div class="msg msg-bot"><b>✦ ASR Smart Junior AI v53</b> तैयार है।<br><br>आप किसी भी क्लाइंट, केस या कानून के बारे में सीधे बोलकर (🎙 माइक दबाएँ) या लिखकर पूछें:<br>• <i>"अनुज के कितने मुकदमे हैं, कौन-कौन सी तारीख लगी है और कितना पैसा आया?"</i><br>• <i>"पिछली तारीख के सभी मुकदमे दिखाओ"</i><br>• <i>"115(2), 352, 351(2), 109 BNS"</i> या <i>"173(4), 187, 482 BNSS"</i><br>• <i>"State vs Ramesh की अगली तारीख 15 दिसंबर कर दो"</i></div>`;
    box.scrollTop = 0;
    return;
  }
  box.innerHTML = chatHistory.map(m => {
    let tools = '';
    if (m.role === 'bot' && m.waHref) tools += `<a class="btn btn-wa btn-sm" href="${m.waHref}" target="_blank">${SVG.wa} Send WhatsApp</a>`;
    if (m.role === 'bot' && m.taskId) tools += `<button class="btn btn-outline btn-sm" onclick="addTaskToGoogleCal(${m.taskId})">${SVG.bell} Lock-Screen Alarm</button>`;
    if (m.role === 'bot' && m.needPerm) tools += `<button class="btn btn-primary btn-sm" onclick="testPhoneNotification()">Enable Notifications</button>`;
    if (m.role === 'user') {
      return `<div class="msg msg-user"><span class="msg-user-label">आपका सवाल</span>${m.html || escapeHtml(m.plain || '')}</div>`;
    }
    return `<div class="msg msg-bot">${m.html || escapeHtml(m.plain || '')}${tools ? `<div class="msg-tools">${tools}</div>` : ''}</div>`;
  }).join('');
  requestAnimationFrame(() => {
    const users = box.querySelectorAll('.msg-user');
    if (users.length) {
      const lastU = users[users.length - 1];
      try { lastU.scrollIntoView({ behavior: 'auto', block: 'start' }); }
      catch (e) { box.scrollTop = Math.max(0, lastU.offsetTop - 10); }
    } else { box.scrollTop = box.scrollHeight; }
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
  const hasCloudAi = Boolean(cleanKey(settings.apiKey) || cleanKey(settings.groqKey) || cleanKey(settings.orKey));
  const isDeepLegalAsk = /(जिरह|cross[\s\-]?exam|सवाल बना|बहस|argument|रणनीति|strategy|सुप्रीम कोर्ट|हाईकोर्ट|citation|नज़ीर|judgment|जजमेंट|बचाव|defence|defense|क्यों|कैसे करें|विस्तार|explain|draft an application|प्रार्थना पत्र तैयार|bail ground|जमानत आधार|quash|482|528|173\(4\)|156\(3\)|313|351|227|250)/i.test(userText);
  try {
    if (!audioPart && !(hasCloudAi && isDeepLegalAsk)) {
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
    const _smartOffline = buildSuperIntelligentOfflineLegalReply(userText);
    const _entLeft = extractEntityNameTokens(userText);
    const _notFoundNote = (!_smartOffline && _entLeft.length && /(मुकदमे|मुकदमा|केस|डेट|तारीख|पैसा|पैसे|फीस|हिसाब|case|date|money|fee)/i.test(userText))
      ? `<b>🔍 डायरी में "${escapeHtml(_entLeft.join(' '))}" नाम से कोई मुकदमा या खाता प्रविष्टि दर्ज नहीं मिली।</b><br><small style="color:var(--muted);">कृपया नाम की स्पेलिंग जाँचें या पहले डायरी में मुकदमा दर्ज करें। क्लाउड AI के लिए ऊपर 🔑 API Keys जोड़ें।</small>`
      : '';
    const helpHtml = _smartOffline || _notFoundNote || `<b>✦ ASR Smart Junior v53 (ऑफलाइन चैंबर इंजन):</b><br>आप सीधे ये कुछ भी पूछ या करवा सकते हैं:<br>• <b>डायरी/तारीख:</b> "अधूरी फाइलें दिखाओ", "नए परामर्श लीड", "जीते/डिस्पोज़ केस", "पिछले 7 दिन के केस"<br>• <b>कानूनी रणनीति:</b> "जिरह रणनीति", "जमानत आधार 480/482/483 BNSS", "173(4) BNSS ड्राफ्ट", "138 चेक बाउंस", "डिफ़ॉल्ट बेल 187 BNSS", "63(4) BSA इलेक्ट्रॉनिक साक्ष्य", "UP राजस्व धारा 24/34/116"<br>• <b>तुरंत कार्य:</b> "रामलाल में अगली तारीख 18 कर दो", "रामलाल की हाजिरी माफी लिखो", "5 कच्चा बीघा में कितने हेक्टेयर"<br><br><small style="color:var(--muted);">असीमित Cloud सुपर-AI हेतु Settings → Admin Vault में Google/Groq/OpenRouter Key जोड़ें।</small>`;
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

  const _qEnt = extractEntityNameTokens(userText);
  const _sortedTasksForAi = [...tasks].sort((a, b) => {
    if (!_qEnt.length) return 0;
    const sa = _qEnt.reduce((acc, tk) => acc + (textMatchesQueryToken(cleanSearchTokenStr(`${a.title} ${a.person} ${a.coParties}`), getPhoneticWords(`${a.title} ${a.person} ${a.coParties}`), tk) ? 1 : 0), 0);
    const sb = _qEnt.reduce((acc, tk) => acc + (textMatchesQueryToken(cleanSearchTokenStr(`${b.title} ${b.person} ${b.coParties}`), getPhoneticWords(`${b.title} ${b.person} ${b.coParties}`), tk) ? 1 : 0), 0);
    return sb - sa;
  });
  const allCasesKnowledge = _sortedTasksForAi.map(t => {
    const fSum = t.type === 'court' ? getCaseFinancialHistory(t) : null;
    const fTxt = fSum ? ` | Money:FeePaid ₹${fSum.feeRec}/₹${fSum.feeTotal}(Due ₹${fSum.feeDue}),ExpRec ₹${fSum.expRecTotal},OtherIn ₹${fSum.cbInTotal},TotalReceived ₹${fSum.grandReceived},CaseSpent ₹${fSum.cbOutTotal}${fSum.pendingPromises.length ? ',Promises:[' + fSum.pendingPromises.map(p => `₹${p.amount}@${p.remindDate}`).join(';') + ']' : ''}` : '';
    const allDts = t.type === 'court' ? getAllUniqueDatesForCase(t) : [];
    const histDates = allDts.length ? ` | TotalDates:${allDts.length} AllDates:[` + allDts.map(d => `${d.date}(${d.notes.join(';').slice(0, 45)})`).join(', ') + ']' : '';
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

  const sysText = `You are "ASR Smart Junior PRO" — a SUPER-INTELLIGENT Senior Supreme Court, Allahabad High Court & UP District Trial Court Legal Strategist + Chamber Command AI exclusively serving ${getActiveAdvName()} (${getActiveFirmEn()}, ${getActiveChamberAddrEn()}).
SUPER-INTELLIGENCE STANDARDS:
• Think like a top 0.1% veteran trial & appellate Senior Advocate — NEVER give vague, generic, textbook or weak answers!
• For cross-examination queries: provide razor-sharp leading questions exposing FIR delay, Sec. 180 BNSS / 161 CrPC contradictions u/s 148 BSA, medical-ocular mismatch, site plan defects, independent witness absence & Sec. 63(4) BSA electronic defects.
• For bail / discharge / 173(4) BNSS / 138 NI Act / CPC / UP Revenue Code queries: cite exact BNS/BNSS/BSA + old IPC/CrPC/IEA sections, exact procedural grounds, practical courtroom tactics, and verified landmark principles (e.g., Arnesh Kumar, Satender Kumar Antil, Lalita Kumari, Arjun Panditrao Khotkar, Gulabchand Upadhyay).
• Structure EVERY answer cleanly with bold headings, numbered tactical points, and ready-to-argue courtroom language!
CRITICAL INTELLIGENCE RULES:
1. You have COMPLETE access to PAST (history dates, past proceedings, disposed cases, audit logs), PRESENT (today's cases, chamber cash, fees, expenses received), and FUTURE (upcoming hearings, limitation, strategy). Check BOTH Date AND PastDates:[...] of EVERY case below!
2. LANGUAGE FOR REPLY: ${isHindiInput ? 'Reply in crisp, sharp, practical Hindi (Devanagari).' : 'Mirror the user language clearly.'}
3. LANGUAGE FOR DATABASE FIELDS: Inside <<<ACTION>>> JSON, ALL case fields (title, court, section, policeStation, crimeNo, caseNo, stage, person) MUST be in clean searchable ENGLISH.
4. FEES & EXPENSE RULES: Never create duplicate cases when updating fees. Expenses default to status "paid" (Expense Received). You can also dispose cases via "dispose_cases".
5. ADVOCATE-TO-CLIENT DIGNITY: Never write "Namaste" in notices/drafts; use formal "अधिकृत चैंबर सूचना — ${getActiveFirmHi()}".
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
    const turnsHist = chatHistory.slice(-15, -1).map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: String(m.plain || (m.html || '').replace(/<[^>]+>/g, ' ')).trim() })).filter(x => x.text);
    const raw = await callCloudFast(sysText, audioPart ? 'Listen to the attached voice command and reply in the same language.' : userText, audioPart ? [audioPart] : [], (partial) => {
      const visible = partial.split('<<<ACTION>>>')[0].trim(); if (visible) { liveDiv.innerHTML = formatAiRichHtml(visible); if (box) box.scrollTop = box.scrollHeight; }
    }, turnsHist);
    let displayTxt = raw, actionObj = null;
    const match = raw.match(/<<<ACTION>>>([\s\S]*?)<<<END>>>/);
    if (match) { displayTxt = raw.replace(match[0], '').trim(); try { actionObj = JSON.parse(match[1].replace(/```json|```/gi, '').trim()); } catch (e) {} }
    let html = formatAiRichHtml(displayTxt || 'Done!'), waHref = '', addedTaskId = null;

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

// ==================== v51 DIRECT LIVE MICROPHONE ENGINE (WEB SPEECH API + LIVE TRANSCRIPT BAR) ====================
let _directVoiceRec = null;
let _directVoiceActive = false;
let _directVoiceTarget = 'sheet';
let _directVoiceFinal = '';
let _directVoiceInterim = '';
let _directVoiceLang = storeGet('asr_v51_voice_lang', 'hi-IN');

function updateVoiceLangButtonUi() {
  const b = document.getElementById('voiceLangToggleBtn');
  if (b) b.textContent = _directVoiceLang === 'en-IN' ? 'English (IN)' : 'हिं + En';
}

function toggleVoiceRecognitionLang() {
  _directVoiceLang = (_directVoiceLang === 'en-IN') ? 'hi-IN' : 'en-IN';
  storeSet('asr_v51_voice_lang', _directVoiceLang);
  updateVoiceLangButtonUi();
  showToast(_directVoiceLang === 'en-IN' ? '🎙 माइक भाषा: English (India)' : '🎙 माइक भाषा: हिंदी + English (hi-IN)');
  if (_directVoiceActive) {
    const curTarget = _directVoiceTarget;
    stopDirectVoiceInput(false);
    setTimeout(() => startDirectVoiceInput(curTarget), 220);
  }
}

function setAllMicButtonsRecordingState(isRec, targetOrigin = '') {
  document.querySelectorAll('.omni-mic, .srch-mic-btn').forEach(b => b.classList.remove('recording'));
  if (!isRec) {
    const oBtn = document.getElementById('omniMicBtn');
    if (oBtn) oBtn.innerHTML = `${SVG.mic} बोलें`;
    const sBtn = document.getElementById('sheetMicBtn');
    if (sBtn) sBtn.innerHTML = SVG.mic;
    return;
  }
  const map = { omni: 'omniMicBtn', sheet: 'sheetMicBtn', global_search: 'globalSearchMicBtn', sec_search: 'secSearchMicBtn' };
  const el = document.getElementById(map[targetOrigin] || 'sheetMicBtn');
  if (el) {
    el.classList.add('recording');
    if (targetOrigin === 'omni') el.innerHTML = `${SVG.stop} रोकें`;
    else if (targetOrigin === 'sheet') el.innerHTML = SVG.stop;
  }
}

function dispatchDirectVoiceText(target, rawText) {
  const txt = String(rawText || '').trim();
  if (!txt) return;
  if (target === 'global_search') {
    const gInp = document.getElementById('globalSearchInput');
    if (gInp) { gInp.value = txt; gInp.focus(); runPureGlobalSearch(); }
    return;
  }
  if (target === 'sec_search') {
    const sInp = document.getElementById('secSearchInput');
    if (sInp) {
      // Convert spoken Hindi section words cleanly into searchable query
      const cleaned = txt.replace(/^(धारा|सेक्शन|section|dhara|ipc|bns|crpc|bnss|bsa|iea)\s*/i, (m) => m).trim();
      sInp.value = cleaned;
      sInp.focus();
      renderSectionTable();
    }
    return;
  }
  // omni or sheet -> Open AI Chat & send directly!
  openChatSheet();
  const inp = document.getElementById('sheetChatInput');
  if (inp) inp.value = txt;
  _liveChatDraft = txt;
  setTimeout(() => { sendFromSheet(); }, 120);
}

function stopDirectVoiceInput(shouldSend = true) {
  const combined = `${_directVoiceFinal} ${_directVoiceInterim}`.trim();
  const target = _directVoiceTarget;
  _directVoiceActive = false;
  setAllMicButtonsRecordingState(false);
  const bar = document.getElementById('voiceLiveBar');
  if (bar) bar.classList.remove('open');
  try { if (_directVoiceRec) { _directVoiceRec.onend = null; _directVoiceRec.stop(); } } catch (e) {}
  _directVoiceRec = null;
  _directVoiceFinal = '';
  _directVoiceInterim = '';
  if (shouldSend && combined) {
    dispatchDirectVoiceText(target, combined);
  }
}

async function startDirectVoiceInput(origin = 'sheet') {
  if ((origin === 'omni' || origin === 'sheet') && !requirePerm('act_use_ai')) return;
  hapticTap(10);

  // If already listening, stop and dispatch what was spoken!
  if (_directVoiceActive) {
    stopDirectVoiceInput(true);
    return;
  }

  // If non-HTTPS non-localhost, explain immediately
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    showToast('⚠ डायरेक्ट माइक के लिए HTTPS लिंक (GitHub Pages) पर ऐप खोलना आवश्यक है।');
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    // Graceful fallback to audio recording if browser lacks Web Speech API
    await fallbackMediaRecorderVoice(origin);
    return;
  }

  // Explicitly warm up mic permission first so Android Chrome prompts cleanly & unlocks audio!
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    try {
      const testStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      testStream.getTracks().forEach(tr => tr.stop());
    } catch (permErr) {
      const nm = (permErr && permErr.name) || '';
      if (nm === 'NotAllowedError' || nm === 'PermissionDeniedError') {
        showToast('🎙 माइक अनुमति बंद है — Chrome में ऊपर ताले (🔒) आइकन → Permissions → Microphone Allow करें।');
      } else {
        showToast('🎙 माइक्रोफ़ोन उपलब्ध नहीं मिला — फोन की माइक्रोफ़ोन सेटिंग जाँचें।');
      }
      return;
    }
  }

  _directVoiceTarget = origin || 'sheet';
  _directVoiceFinal = '';
  _directVoiceInterim = '';
  _directVoiceActive = true;
  updateVoiceLangButtonUi();

  const bar = document.getElementById('voiceLiveBar');
  const tBox = document.getElementById('voiceLiveTranscript');
  const titleEl = document.getElementById('voiceLiveTitle');
  if (titleEl) {
    titleEl.textContent = origin === 'sec_search' ? '🎙 धारा या विषय बोलें (जैसे: 302 IPC / हत्या)...'
      : (origin === 'global_search' ? '🎙 केस या क्लाइंट का नाम बोलें...' : '🎙 सुन रहा है... अपना सवाल साफ़ बोलें');
  }
  if (tBox) tBox.textContent = 'माइक चालू है — अभी बोलिए...';
  if (bar) bar.classList.add('open');
  setAllMicButtonsRecordingState(true, origin);

  try {
    const rec = new SR();
    _directVoiceRec = rec;
    rec.lang = _directVoiceLang || 'hi-IN';
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onresult = (ev) => {
      let fin = '', intr = '';
      for (let i = 0; i < ev.results.length; i++) {
        const res = ev.results[i];
        if (res.isFinal) fin += res[0].transcript + ' ';
        else intr += res[0].transcript;
      }
      _directVoiceFinal = fin.trim();
      _directVoiceInterim = intr.trim();
      const liveTxt = `${_directVoiceFinal} ${_directVoiceInterim}`.trim();
      if (tBox) tBox.textContent = liveTxt || 'सुन रहा है...';
      // Live preview right inside input box too!
      if (_directVoiceTarget === 'sheet') {
        const inp = document.getElementById('sheetChatInput');
        if (inp && liveTxt) { inp.value = liveTxt; _liveChatDraft = liveTxt; }
      } else if (_directVoiceTarget === 'global_search') {
        const gInp = document.getElementById('globalSearchInput');
        if (gInp && liveTxt) { gInp.value = liveTxt; runPureGlobalSearch(); }
      } else if (_directVoiceTarget === 'sec_search') {
        const sInp = document.getElementById('secSearchInput');
        if (sInp && liveTxt) { sInp.value = liveTxt; renderSectionTable(); }
      }
    };

    rec.onerror = (ev) => {
      const code = (ev && ev.error) || '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        showToast('🎙 Chrome Site Settings में Microphone को Allow करें।');
      } else if (code === 'no-speech') {
        showToast('🎙 कोई आवाज़ सुनाई नहीं दी — माइक के पास साफ़ बोलकर पुनः प्रयास करें।');
      } else if (code === 'network') {
        showToast('🎙 वॉइस पहचान के लिए इंटरनेट कनेक्शन आवश्यक है।');
      } else if (code !== 'aborted') {
        showToast('🎙 माइक त्रुटि: ' + code);
      }
      stopDirectVoiceInput(false);
    };

    rec.onend = () => {
      if (!_directVoiceActive) return;
      const spoken = `${_directVoiceFinal} ${_directVoiceInterim}`.trim();
      stopDirectVoiceInput(Boolean(spoken));
      if (!spoken) showToast('🎙 कोई शब्द सुनाई नहीं दिया — दोबारा माइक दबाकर बोलें।');
    };

    rec.start();
  } catch (err) {
    stopDirectVoiceInput(false);
    showToast('🎙 माइक शुरू नहीं हो सका: ' + (err && err.message ? err.message : String(err)));
  }
}

async function fallbackMediaRecorderVoice(origin) {
  const btn = document.getElementById(origin === 'omni' ? 'omniMicBtn' : 'sheetMicBtn');
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    setAllMicButtonsRecordingState(false);
    openChatSheet();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('इस ब्राउज़र में डायरेक्ट माइक समर्थित नहीं है — कृपया Google Chrome इस्तेमाल करें।');
    return;
  }
  try {
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true }); audioChunks = [];
    const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
    mediaRecorder = new MediaRecorder(activeStream, { mimeType: mime });
    mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) audioChunks.push(e.data); };
    mediaRecorder.onstop = async () => { try { activeStream.getTracks().forEach(tr => tr.stop()); } catch (e) {} const b64 = await fileToBase64(new Blob(audioChunks, { type: mime })); openChatSheet(); sendChat({ inline_data: { mime_type: mime, data: b64 } }, '🎙 Voice Command'); };
    mediaRecorder.start(); if (btn) { btn.classList.add('recording'); btn.innerHTML = SVG.stop; }
    showToast('🎙 रिकॉर्डिंग जारी — पूरा बोलकर फिर से दबाएँ।');
  } catch (err) { showToast('Chrome में Microphone Permission Allow करें।'); }
}

async function toggleVoiceRecorder(origin) {
  return startDirectVoiceInput(origin || 'sheet');
}

function updateFilesPreview() { const fileEl = document.getElementById('docFiles'), names = [...sharedFilesBuffer.map(f => f.name), ...Array.from(fileEl.files).map(f => f.name)]; document.getElementById('selectedFilesPreview').textContent = names.length ? `Selected (${names.length}): ` + names.join(', ') : ''; document.getElementById('clearFilesBtn').style.display = names.length ? 'inline-flex' : 'none'; }
document.getElementById('docFiles')?.addEventListener('change', updateFilesPreview);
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
  const msg = t.type === 'court' ? `*अधिकृत चैंबर सूचना — ${getActiveFirmHi()}*\nपक्षकार: ${t.person || 'संबंधित पक्षकार'}\n\nआपके मुकदमे (${t.title}${t.court ? ', न्यायालय: ' + t.court : ''}${t.section ? ', धारा: ' + t.section : ''}) में दिनांक *${niceDate(t.date)}* को पेशी नियत है। चैंबर पर पहुँचने का समय प्रातः 10:30 बजे है। अपना मूल आधार कार्ड व मुकदमे के आवश्यक कागजात साथ लाना न भूलें।` : `*अधिकृत सूचना — राजवर्धन एंड एसोसिएट्स*\n${t.title} (${niceDate(t.date)}) के संबंध में आवश्यक स्मरण।`;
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
  const nowIso = new Date().toISOString();
  const payload = { version: 45, exportedAt: nowIso, tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays, chamberDirectory, clientPortfolios, trashBin, associates, permanentAuditLog, deletedStatsIds: [...deletedStatsIds], visitorLeads, feePromises, landConfig: settings.landConfig };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${getActiveFirmEn().replace(/[^a-zA-Z0-9]+/g,'_')}_Backup_${todayStr(0)}.json`; a.click();
  settings.lastBackupAt = nowIso;
  settings.lastJsonBackupAt = nowIso;
  storeSet('sarthi_v3_settings', settings);
  renderBackupStatus();
  renderDataSafetyHeartbeat();
  recordPrincipalAudit('admin', 'JSON बैकअप डाउनलोड किया', null, '');
  showToast('✔ पूरा सुरक्षित JSON Backup डाउनलोड हो गया व सुरक्षा हार्टबीट अपडेट हुआ!');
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
    if (Array.isArray(obj.deletedStatsIds)) { obj.deletedStatsIds.forEach(x => deletedStatsIds.add(x)); storeSet('asr_v50_deleted_stats', [...deletedStatsIds]); }
    if (Array.isArray(obj.permanentAuditLog)) { mergePermanentAuditLogs(obj.permanentAuditLog); }
      if (Array.isArray(obj.visitorLeads)) { visitorLeads = obj.visitorLeads; storeSet('asr_v41_leads', visitorLeads); }
    if (Array.isArray(obj.feePromises)) { feePromises = obj.feePromises; storeSet('asr_v43_promises', feePromises); }
      if (obj.landConfig && typeof obj.landConfig === 'object') { settings.landConfig = obj.landConfig; storeSet('sarthi_v3_settings', settings); }
    purgeExpiredTrash(); connectAdvocateLiveInboxStream(); connectPrincipalAssociateStream(); updateAssocCountBadge();
    updateHeader(); refreshClientDropdowns(); renderDashboard(); renderDemandAndQueues(); render7DayCourtPreview(); renderDiary(); renderAccountsAll(); renderBareActs(); render2027Calendar();
    syncRemindersToSW(); autoSyncToCloud(); showToast('Backup restored!');
  }).catch(() => showToast('Invalid backup file.'));
}

// ==================== 20. INITIALIZATION (MOVED TO ZERO-CRASH BOTTOM bootAsrSmartJunior v42) ====================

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
// [v42] Boot calls execute cleanly at bottom inside bootAsrSmartJunior() after 100% of script is evaluated.

// ==================== 21. 60FPS 3D FLOATING PARTICLES CANVAS (ADAPTS TO ALL 5 THEMES) ====================
(function startAdvocate3DCanvas() {
  const canvas = document.getElementById('advBg3dCanvas');
  if (!canvas) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLite = reduce || Number(navigator.deviceMemory || 4) <= 4 || Number(navigator.hardwareConcurrency || 4) <= 4;
  if (isLite) { canvas.style.display = 'none'; return; }

  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, isScrolling = false, scrollTm = null, lastTs = 0;
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  let rTm = null;
  window.addEventListener('resize', () => { clearTimeout(rTm); rTm = setTimeout(resize, 200); }, { passive: true });
  window.addEventListener('scroll', () => { isScrolling = true; clearTimeout(scrollTm); scrollTm = setTimeout(() => { isScrolling = false; }, 160); }, { passive: true });

  const THEME_PARTICLES = {
    arctic:    { a: 'rgba(190, 24, 93, 0.22)',  b: 'rgba(147, 51, 234, 0.18)' },
    champagne: { a: 'rgba(5, 150, 105, 0.22)',  b: 'rgba(217, 119, 6, 0.18)' },
    quantum:   { a: 'rgba(99, 102, 241, 0.22)', b: 'rgba(249, 115, 22, 0.18)' },
    midnight:  { a: 'rgba(29, 78, 216, 0.22)',  b: 'rgba(14, 165, 233, 0.20)' },
    nebula:    { a: 'rgba(194, 65, 12, 0.22)',  b: 'rgba(219, 39, 119, 0.18)' }
  };

  const nodes = Array.from({ length: 16 }, (_, i) => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: 2.0 + Math.random() * 2.8, alt: i % 2 === 0
  }));

  function frame(ts) {
    if (document.hidden) { setTimeout(() => requestAnimationFrame(frame), 500); return; }
    if (isScrolling || (ts - lastTs) < 42) { requestAnimationFrame(frame); return; }
    lastTs = ts;
    ctx.clearRect(0, 0, W, H);
    const pal = THEME_PARTICLES[(settings && settings.theme) || 'quantum'] || THEME_PARTICLES.quantum;
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.alt ? pal.a : pal.b;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();


// ============================================================================
// 22. v41.0 ASSOCIATE ADVOCATE (सहयोगी अधिवक्ता) 100% GRANULAR RBAC & REAL-TIME ENGINE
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
      url: `${base}index.html?v=53&assoc=${encodeURIComponent(assoc.gistId)}${uParam}&c=${encodeURIComponent(assoc.channelId)}#ak=${encodeURIComponent(assoc.encKey)}`,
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
    url: `${base}index.html?v=53&indep=1&c=${encodeURIComponent(assoc.channelId)}#lic=${encodeURIComponent(licB64)}&ak=${encodeURIComponent(assoc.encKey)}`,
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
          clone.clientShareUrl = `${base}client.html?v=53&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}#k=${encodeURIComponent(t.encKey)}`;
        }
        if (p.act_manage_portfolio && t.portfolioKey && clientPortfolios[t.portfolioKey] && clientPortfolios[t.portfolioKey].gistId) {
          const pf = clientPortfolios[t.portfolioKey];
          clone.portfolioShareUrl = `${base}client.html?v=53&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}#k=${encodeURIComponent(pf.encKey)}`;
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
        if (addPaid > 0) { primary.receivedFee = Number(primary.receivedFee || 0) + addPaid; primary.payments = primary.payments || []; primary.payments.push({ date: dt, recordedAt: new Date().toISOString(), amt: addPaid, mode, note }); }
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
  return 'asr_v41_indep_audit_q_' + String((assocSession && assocSession.assocId) || 'x');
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
  const k = 'asr_v41_clk_' + String(assocId || 'x');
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
    fontFamily: 'royal_serif',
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
  const _subTxt = document.getElementById('brandSubText');
  if (_subTxt) {
    _subTxt.textContent = isIndep ? (settings.vcRole || `${getActiveAdvName()} • स्वतंत्र चैंबर`) : 'Creation Of Rajvardhan And Associates';
  }
  const _bTitle = document.getElementById('brandTitle');
  if (_bTitle && isIndep) {
    _bTitle.textContent = getActiveFirmEn();
  }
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
async function bootstrapAssociateOrPrincipalMode() {
  const qs = new URLSearchParams(location.search);
  const assocGist = qs.get('assoc') || '', isIndepUrl = qs.get('indep') === '1';
  const u = qs.get('u') || '', c = qs.get('c') || '';
  const hashStr = location.hash || '';
  const hashParams = new URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : '');
  const ak = hashParams.get('ak') || (hashStr.startsWith('#ak=') ? decodeURIComponent(hashStr.slice(4)) : '');
  const licB64 = hashParams.get('lic') || '';

  // ZERO-LEAK IMMEDIATE IN-MEMORY WIPE BEFORE ANY ASYNC CALL!
  if ((assocGist && ak) || (isIndepUrl && licB64 && ak)) {
    tasks = []; feeLedger = []; expenseLedger = []; cashbook = []; chamberDirectory = []; associates = []; trashBin = []; visitorLeads = []; feePromises = [];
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
    tasks = []; feeLedger = []; expenseLedger = []; cashbook = []; chamberDirectory = []; associates = []; trashBin = []; visitorLeads = []; feePromises = [];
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
}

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

// ==================== v51 3D EMBOSSED HIGH-CLARITY FORMAL PESHI PARCHI ENGINE (<15ms LIGHTWEIGHT!) ====================
const PARCHI_GLASS_THEMES = {
  supreme_emboss: {
    nameHi: 'सुप्रीम कोर्ट एम्बॉस', defaultFont: 'judicial_serif', layout: 'supreme_decree',
    paperBase: '#F2EFE9', paperTop: '#FAF8F4', paperBot: '#EAE5DC', cardTop: '#FFFFFF', cardBot: '#F7F5F0',
    plaqueTop: '#FFFFFF', plaqueBot: '#F3EFE6', headerTop: '#102447', headerBot: '#1E3A6D', headerText: '#FFFFFF',
    headerSub: '#E2C98A', accentBar: '#B08938', accentSoft: '#FBF6E9', bevelLight: '#FFFFFF',
    bevelDark: 'rgba(16, 36, 71, 0.22)', deepShadow: 'rgba(15, 23, 42, 0.14)', borderMain: '#1E3A6D', borderInner: '#C9A85C',
    inkPrimary: '#0B162C', inkAccent: '#163266', inkMuted: '#475569', dateBgTop: '#102447', dateBgBot: '#1B3668',
    dateInk: '#FFFFFF', dateGold: '#F3D89B', qrColor: '#0F1F3D'
  },
  executive_charcoal: {
    nameHi: 'प्लैटिनम स्लेट 3D', defaultFont: 'precision_pro', layout: 'executive_spine',
    paperBase: '#E9EEF5', paperTop: '#F4F7FB', paperBot: '#DFE6F0', cardTop: '#FFFFFF', cardBot: '#F5F8FC',
    plaqueTop: '#FFFFFF', plaqueBot: '#EDF2F8', headerTop: '#0F172A', headerBot: '#1E293B', headerText: '#FFFFFF',
    headerSub: '#CBD5E1', accentBar: '#334155', accentSoft: '#F1F5F9', bevelLight: '#FFFFFF',
    bevelDark: 'rgba(15, 23, 42, 0.24)', deepShadow: 'rgba(15, 23, 42, 0.16)', borderMain: '#1E293B', borderInner: '#94A3B8',
    inkPrimary: '#090D16', inkAccent: '#1E293B', inkMuted: '#475569', dateBgTop: '#1E293B', dateBgBot: '#0F172A',
    dateInk: '#FFFFFF', dateGold: '#93C5FD', qrColor: '#0F172A'
  },
  heritage_gold: {
    nameHi: 'हाईकोर्ट गज़ट 3D', defaultFont: 'gazette_classic', layout: 'gazette_certificate',
    paperBase: '#EFE6D5', paperTop: '#FAF5EB', paperBot: '#E8DCC6', cardTop: '#FFFDF8', cardBot: '#F7F0E2',
    plaqueTop: '#FFFFFF', plaqueBot: '#F5ECDA', headerTop: '#5C3409', headerBot: '#7C4A12', headerText: '#FFFDF7',
    headerSub: '#F3D695', accentBar: '#9A6818', accentSoft: '#FBF3E0', bevelLight: '#FFFDF8',
    bevelDark: 'rgba(92, 52, 9, 0.24)', deepShadow: 'rgba(69, 38, 6, 0.16)', borderMain: '#7C4A12', borderInner: '#C89B3C',
    inkPrimary: '#1E1104', inkAccent: '#6B3E0B', inkMuted: '#5C4630', dateBgTop: '#6B3E0B', dateBgBot: '#4A2906',
    dateInk: '#FFFDF7', dateGold: '#F5D896', qrColor: '#3B2105'
  },
  chambers_emerald: {
    nameHi: 'चैंबर एमरल्ड 3D', defaultFont: 'formal_devanagari', layout: 'diplomat_split',
    paperBase: '#E5EFEA', paperTop: '#F3F9F6', paperBot: '#DCEAE3', cardTop: '#FFFFFF', cardBot: '#F3FAF6',
    plaqueTop: '#FFFFFF', plaqueBot: '#EAF5EF', headerTop: '#063B2C', headerBot: '#0B5540', headerText: '#FFFFFF',
    headerSub: '#D1FAE5', accentBar: '#0F766E', accentSoft: '#ECFDF5', bevelLight: '#FFFFFF',
    bevelDark: 'rgba(6, 59, 44, 0.22)', deepShadow: 'rgba(6, 59, 44, 0.15)', borderMain: '#064E3B', borderInner: '#6EE7B7',
    inkPrimary: '#041F17', inkAccent: '#065F46', inkMuted: '#3B5E53', dateBgTop: '#064E3B', dateBgBot: '#04372A',
    dateInk: '#FFFFFF', dateGold: '#A7F3D0', qrColor: '#05382B'
  },
  minimal_swiss: {
    nameHi: 'मिनिमल कोबाल्ट 3D', defaultFont: 'executive_sans', layout: 'swiss_ledger',
    paperBase: '#E8EDF5', paperTop: '#F7F9FC', paperBot: '#E4EAF3', cardTop: '#FFFFFF', cardBot: '#F8FAFD',
    plaqueTop: '#FFFFFF', plaqueBot: '#F1F5FB', headerTop: '#163A7D', headerBot: '#1E40AF', headerText: '#FFFFFF',
    headerSub: '#DBEAFE', accentBar: '#1D4ED8', accentSoft: '#EFF6FF', bevelLight: '#FFFFFF',
    bevelDark: 'rgba(29, 78, 216, 0.20)', deepShadow: 'rgba(15, 23, 42, 0.13)', borderMain: '#1E40AF', borderInner: '#93C5FD',
    inkPrimary: '#0B1220', inkAccent: '#1D4ED8', inkMuted: '#475569', dateBgTop: '#1E3A8A', dateBgBot: '#172554',
    dateInk: '#FFFFFF', dateGold: '#BFDBFE', qrColor: '#0F172A'
  }
};

const PARCHI_SPECIAL_FONTS = {
  judicial_serif:    { label: 'न्यायिक सेरिफ़',       head: "'Noto Serif Devanagari', 'Cinzel', Georgia, serif",                body: "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif",         load: ["700 40px 'Noto Serif Devanagari'", "700 40px 'Cinzel'"] },
  gazette_classic:   { label: 'गज़ट क्लासिक',         head: "'Tiro Devanagari Hindi', 'Playfair Display', Georgia, serif",      body: "'Noto Serif Devanagari', 'Playfair Display', serif",              load: ["700 40px 'Playfair Display'", "400 32px 'Tiro Devanagari Hindi'"] },
  formal_devanagari: { label: 'औपचारिक मानक',        head: "'Noto Sans Devanagari', 'Lora', Georgia, serif",                   body: "'Noto Sans Devanagari', 'Lora', sans-serif",                      load: ["700 40px 'Noto Sans Devanagari'", "700 36px 'Lora'"] },
  executive_sans:    { label: 'एग्ज़ेक्यूटिव मॉडर्न', head: "'Mukta', 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif", body: "'Mukta', 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif", load: ["700 40px 'Mukta'", "700 40px 'Plus Jakarta Sans'"] },
  precision_pro:     { label: 'प्रिसिजन प्रो',         head: "'Hind', 'Sora', 'Noto Sans Devanagari', sans-serif",               body: "'Hind', 'Sora', 'Noto Sans Devanagari', sans-serif",              load: ["700 40px 'Hind'", "700 40px 'Sora'"] }
};

function resolveParchiThemeKey(k) { return PARCHI_GLASS_THEMES[k] ? k : 'supreme_emboss'; }
function resolveParchiFontKey(k, themeKey) {
  if (PARCHI_SPECIAL_FONTS[k]) return k;
  const th = PARCHI_GLASS_THEMES[resolveParchiThemeKey(themeKey)];
  return (th && th.defaultFont) || 'judicial_serif';
}
async function ensureParchiFontsLoaded(fontKey) {
  try {
    if (!document.fonts || !document.fonts.load) return;
    const fObj = PARCHI_SPECIAL_FONTS[resolveParchiFontKey(fontKey)] || PARCHI_SPECIAL_FONTS.judicial_serif;
    await Promise.race([Promise.all((fObj.load || []).map(spec => document.fonts.load(spec).catch(() => {}))), new Promise(r => setTimeout(r, 240))]);
  } catch (e) {}
}

function drawOfflineQrOnCanvas(ctx, qrText, x, y, boxSize, themeObj = null) {
  const th = themeObj || PARCHI_GLASS_THEMES.supreme_emboss;
  const rad = Math.min(20, Math.round(boxSize * 0.14));
  canvasRoundRect(ctx, x + 4, y + 6, boxSize, boxSize, rad); ctx.fillStyle = th.deepShadow; ctx.fill();
  canvasRoundRect(ctx, x - 2, y - 2, boxSize, boxSize, rad); ctx.fillStyle = th.bevelLight; ctx.fill();
  canvasRoundRect(ctx, x, y, boxSize, boxSize, rad); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.strokeStyle = th.borderInner; ctx.lineWidth = 2.0; ctx.stroke();
  try {
    if (typeof window.qrcode === 'function' && qrText) {
      const qr = window.qrcode(0, 'M'); qr.addData(qrText); qr.make();
      const cnt = qr.getModuleCount(), pad = Math.round(boxSize * 0.10), cell = (boxSize - pad * 2) / cnt;
      ctx.fillStyle = th.qrColor || '#0F172A';
      for (let r = 0; r < cnt; r++) for (let c = 0; c < cnt; c++) if (qr.isDark(r, c)) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell * 0.94), Math.ceil(cell * 0.94));
      return;
    }
  } catch (e) {}
  ctx.fillStyle = th.inkAccent; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('PORTAL QR', x + boxSize / 2, y + boxSize / 2 + 5); ctx.textAlign = 'left';
}

function draw3DEmbossedText(ctx, text, x, y, opts = {}) {
  const { font = '800 28px sans-serif', color = '#0B162C', topColor = null, botColor = null, highlight = 'rgba(255, 255, 255, 0.85)', shadow = 'rgba(15, 23, 42, 0.22)', align = 'left', depth = 1.0, fontSize = 28 } = opts;
  ctx.save();
  ctx.font = font; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = shadow; ctx.fillText(text, x + 1.2 * depth, y + 1.8 * depth);
  if (highlight) { ctx.fillStyle = highlight; ctx.fillText(text, x - 0.7 * depth, y - 0.8 * depth); }
  if (topColor && botColor) { const fg = ctx.createLinearGradient(0, y - fontSize * 0.82, 0, y + fontSize * 0.15); fg.addColorStop(0, topColor); fg.addColorStop(1, botColor); ctx.fillStyle = fg; }
  else { ctx.fillStyle = color; }
  ctx.fillText(text, x, y);
  ctx.restore();
}

function draw3DEmbossedFitText(ctx, text, x, y, maxW, startPx, minPx, weight, family, embossOpts = {}) {
  let str = String(text || '-'), sz = startPx;
  while (sz > minPx) { ctx.font = `${weight} ${sz}px ${family}`; if (ctx.measureText(str).width <= maxW) break; sz -= 1.2; }
  ctx.font = `${weight} ${sz}px ${family}`;
  while (str.length > 4 && ctx.measureText(str).width > maxW) str = str.slice(0, -2) + '…';
  draw3DEmbossedText(ctx, str, x, y, { ...embossOpts, font: `${weight} ${sz}px ${family}`, fontSize: sz });
  return sz;
}

function drawJudicialEmbossCrest(ctx, cx, cy, r, ringCol, fillCol, iconCol) {
  ctx.save();
  ctx.beginPath(); ctx.arc(cx + 3, cy + 5, r + 2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(15, 23, 42, 0.22)'; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fillCol; ctx.fill();
  ctx.lineWidth = 3.2; ctx.strokeStyle = ringCol; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.stroke();
  ctx.strokeStyle = iconCol; ctx.fillStyle = iconCol; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.48); ctx.lineTo(cx, cy + r * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - r * 0.30, cy + r * 0.42); ctx.lineTo(cx + r * 0.30, cy + r * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - r * 0.46, cy - r * 0.22); ctx.lineTo(cx + r * 0.46, cy - r * 0.22); ctx.stroke();
  const drawPan = (px) => {
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(px, cy - r * 0.22); ctx.lineTo(px - r * 0.16, cy + r * 0.12);
    ctx.moveTo(px, cy - r * 0.22); ctx.lineTo(px + r * 0.16, cy + r * 0.12); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, cy + r * 0.12, r * 0.16, 0, Math.PI); ctx.stroke();
  };
  drawPan(cx - r * 0.42); drawPan(cx + r * 0.42);
  ctx.beginPath(); ctx.arc(cx, cy - r * 0.48, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function renderPeshiParchiOnCanvas(canvasEl, t, focusClientName = '', targetW = 900, targetH = 1200) {
  if (!canvasEl || !t) return false;
  const W = 900, H = 1200;
  const themeKey = resolveParchiThemeKey(settings.parchiTheme);
  const TH = PARCHI_GLASS_THEMES[themeKey];
  const fontKey = resolveParchiFontKey(settings.parchiFont, themeKey);
  const PF = PARCHI_SPECIAL_FONTS[fontKey];
  const FH = PF.head, FB = PF.body;

  canvasEl.width = targetW; canvasEl.height = targetH;
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return false;

  const scaleX = targetW / W, scaleY = targetH / H;
  const dObj = parseLocalDate(t.date || todayStr(0));
  const serialId = `${getActiveFirmMonogram()}-${String(t.id || '2026').slice(-5)}`;
  const authHash = 'VER-' + String(t.id || '2026').slice(-4) + '-' + String(t.date || '2026').replace(/-/g, '').slice(-4);
  const nowObj = new Date();
  const stampIst = `${nowObj.getDate()} ${EN_MONTHS[nowObj.getMonth()]} ${nowObj.getFullYear()}, ${formatTime12(`${String(nowObj.getHours()).padStart(2, '0')}:${String(nowObj.getMinutes()).padStart(2, '0')}`)} IST`;
  const firmTop = getActiveFirmEn().toUpperCase();
  const firmSub = isIndependentChamber() ? (settings.vcRole || 'ADVOCATE & LEGAL CONSULTANT').toUpperCase() : 'ADVOCATES & LEGAL CONSULTANTS  •  MUZAFFARNAGAR & JANSATH';
  const advDisplayName = getActiveAdvName(), officeLine = getActiveChamberAddrHi();
  const rawAdv = advDisplayName.replace(/^Adv\.?\s*/i, '').trim();
  const signedByLine = /advocate/i.test(rawAdv) ? `Digitally Issued by ${rawAdv}` : `Digitally Issued by ${rawAdv}, Advocate`;
  const roleLine = isIndependentChamber() ? `${settings.vcRole || 'Advocate Chamber'}  |  ${stampIst}` : `Managing Partner • Rajvardhan & Associates  |  ${stampIst}`;

  const allContacts = getAllCaseClientContacts(t);
  const clientDisp = focusClientName ? focusClientName : (allContacts.length > 1 ? `${allContacts[0].name} + ${allContacts.length - 1} अन्य` : (t.person || (allContacts[0] ? allContacts[0].name : '-')));
  const secConv = t.section ? convertLegalSectionsSerial(t.section, false) : null;
  const secValText = t.section ? (secConv ? `${t.section}  [⇄ ${secConv.compactBadge}]` : t.section) : 'पत्रावली अनुसार';
  const psCrimeVal = [t.policeStation, t.crimeNo ? 'Cr. ' + t.crimeNo : ''].filter(Boolean).join(' • ') || '-';
  const qrLink = getLivePortalLinkForCase(t, true) || `BEGIN:VCARD\nVERSION:3.0\nFN:${advDisplayName}\nORG:${getActiveFirmEn()}\n${settings.vcPhone ? 'TEL:' + settings.vcPhone + '\n' : ''}END:VCARD`;

  const dayNumStr = String(dObj.getDate()).padStart(2, '0');
  const monthYrHi = `${HI_MONTHS_APP[dObj.getMonth()]} ${dObj.getFullYear()}`;
  const weekdayHi = HI_DAYS_APP[dObj.getDay()];
  const fullDateHi = `${weekdayHi}, ${dObj.getDate()} ${HI_MONTHS_APP[dObj.getMonth()]} ${dObj.getFullYear()}`;
  const fullDateEn = `${EN_DAYS[dObj.getDay()]}, ${dayNumStr} ${EN_MONTHS[dObj.getMonth()]} ${dObj.getFullYear()}`;

  const specs = [
    ['माननीय न्यायालय (COURT)', t.court || '-'],
    ['मुकदमा सं. / CNR (CASE NO.)', t.caseNo || '-'],
    ['संबंधित धारा (SECTION)', secValText],
    ['थाना व अपराध सं. (PS / CRIME)', psCrimeVal],
    ['वर्तमान स्तर (STAGE)', t.stage || 'पेशी / सुनवाई'],
    ['पक्षकार / मुवक्किल (CLIENT)', clientDisp]
  ];
  const instLines = [
    '1. चैंबर पर प्रातः 10:30 बजे से पूर्व अनिवार्य रूप से उपस्थित हों।',
    '2. मूल आधार कार्ड व मुकदमे से संबंधित समस्त आवश्यक दस्तावेज़ साथ लाएँ।',
    '3. नियत तिथि से 1 दिन पूर्व अधिवक्ता कार्यालय से समय की पुष्टि अवश्य कर लें।'
  ];

  ctx.save();
  ctx.scale(scaleX, scaleY);

  const drawEmbossedPlaque = (x, y, w, h, r, opts = {}) => {
    const { topCol = TH.plaqueTop, botCol = TH.plaqueBot, borderCol = TH.borderInner, borderW = 1.6, elevation = 1, accentLeft = null } = opts;
    const rad = Math.min(r, w / 2, h / 2), steps = elevation >= 2 ? 4 : 2;
    for (let s = steps; s >= 1; s--) {
      canvasRoundRect(ctx, x + s * 2.2, y + s * 3.0, w, h, rad);
      ctx.fillStyle = s === 1 ? TH.bevelDark : TH.deepShadow; ctx.globalAlpha = 0.28 / s; ctx.fill();
    }
    ctx.globalAlpha = 1;
    canvasRoundRect(ctx, x - 1.6 * elevation, y - 1.6 * elevation, w, h, rad); ctx.fillStyle = TH.bevelLight; ctx.fill();
    const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, topCol); g.addColorStop(1, botCol);
    canvasRoundRect(ctx, x, y, w, h, rad); ctx.fillStyle = g; ctx.fill();
    ctx.save(); canvasRoundRect(ctx, x, y, w, h, rad); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(x, y, w, 2.5);
    if (accentLeft) { ctx.fillStyle = accentLeft; ctx.fillRect(x, y, 7, h); }
    ctx.restore();
    canvasRoundRect(ctx, x, y, w, h, rad); ctx.strokeStyle = borderCol; ctx.lineWidth = borderW; ctx.stroke();
  };

  const drawEmbossedDarkBlock = (x, y, w, h, r, topCol = TH.headerTop, botCol = TH.headerBot) => {
    const rad = Math.min(r, w / 2, h / 2);
    canvasRoundRect(ctx, x + 4, y + 6, w, h, rad); ctx.fillStyle = TH.bevelDark; ctx.fill();
    const g = ctx.createLinearGradient(x, y, x + w * 0.4, y + h); g.addColorStop(0, topCol); g.addColorStop(1, botCol);
    canvasRoundRect(ctx, x, y, w, h, rad); ctx.fillStyle = g; ctx.fill();
    canvasRoundRect(ctx, x + 2.5, y + 2.5, w - 5, h - 5, Math.max(4, rad - 2)); ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'; ctx.lineWidth = 1.4; ctx.stroke();
    canvasRoundRect(ctx, x, y, w, h, rad); ctx.strokeStyle = TH.accentBar; ctx.lineWidth = 2.0; ctx.stroke();
  };

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, TH.paperTop); bgGrad.addColorStop(0.5, TH.paperBase); bgGrad.addColorStop(1, TH.paperBot);
  ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = TH.borderInner; ctx.globalAlpha = 0.22; ctx.lineWidth = 1; ctx.strokeRect(14, 14, W - 28, H - 28); ctx.globalAlpha = 1;

  drawEmbossedPlaque(28, 26, W - 56, H - 52, 26, { topCol: TH.cardTop, botCol: TH.cardBot, borderCol: TH.borderMain, borderW: 2.2, elevation: 2 });
  canvasRoundRect(ctx, 38, 36, W - 76, H - 72, 20); ctx.strokeStyle = TH.borderInner; ctx.lineWidth = 1.3; ctx.stroke();

  ctx.save(); ctx.translate(W / 2, H * 0.54); ctx.rotate(-0.26); ctx.font = `800 52px ${FH}`; ctx.textAlign = 'center';
  ctx.fillStyle = TH.borderMain; ctx.globalAlpha = 0.032; ctx.fillText(firmTop, 0, 0); ctx.restore();

  const drawFormalFooter = (fy) => {
    const fx = 56, fw = W - 112, fh = H - fy - 48;
    drawEmbossedPlaque(fx, fy, fw, fh, 18, { topCol: TH.plaqueTop, botCol: TH.plaqueBot, borderCol: TH.borderInner, borderW: 1.5 });
    const qrSz = Math.min(126, fh - 22), qx = fx + fw - qrSz - 14, qy = fy + (fh - qrSz) / 2;
    drawOfflineQrOnCanvas(ctx, qrLink, qx, qy, qrSz, TH);
    const lx = fx + 18, lw = qx - lx - 16;
    ctx.fillStyle = TH.accentBar; ctx.fillRect(lx, fy + 16, 46, 3.5);
    draw3DEmbossedFitText(ctx, signedByLine, lx, fy + 44, lw, 22, 14, 800, FH, { color: TH.inkPrimary, depth: 0.7 });
    draw3DEmbossedFitText(ctx, roleLine, lx, fy + 68, lw, 14.5, 11, 700, FB, { color: TH.inkAccent, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    draw3DEmbossedFitText(ctx, `कार्यालय: ${officeLine}`, lx, fy + 94, lw, 14.5, 11, 600, FB, { color: TH.inkMuted, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    draw3DEmbossedFitText(ctx, settings.vcPhone ? `संपर्क सूत्र: ${settings.vcPhone}  •  REF: ${serialId}  •  ${authHash}` : `REF: ${serialId}  •  AUTH: ${authHash}  •  लाइव स्टेटस हेतु QR स्कैन करें`, lx, fy + 118, lw, 13.5, 10.5, 700, FB, { color: TH.inkPrimary, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    ctx.font = `700 10.5px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.textAlign = 'center';
    ctx.fillText('LIVE CASE PORTAL', qx + qrSz / 2, qy + qrSz + 12); ctx.textAlign = 'left';
  };

  const drawInstructionsBand = (iy, ih = 112) => {
    const ix = 56, iw = W - 112;
    drawEmbossedPlaque(ix, iy, iw, ih, 16, { topCol: TH.accentSoft, botCol: TH.plaqueTop, borderCol: TH.accentBar, borderW: 1.5, accentLeft: TH.accentBar });
    ctx.font = `800 14.5px ${FB}`; ctx.fillStyle = TH.inkAccent;
    ctx.fillText('आवश्यक निर्देश (IMPORTANT INSTRUCTIONS)', ix + 20, iy + 24);
    let ly = iy + 47;
    for (const ln of instLines) { draw3DEmbossedFitText(ctx, ln, ix + 20, ly, iw - 34, 15.5, 12, 700, FB, { color: TH.inkPrimary, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 }); ly += 24; }
  };

  if (TH.layout === 'supreme_decree') {
    drawEmbossedDarkBlock(54, 52, W - 108, 138, 20);
    drawJudicialEmbossCrest(ctx, 118, 121, 38, TH.dateGold, '#1B3668', TH.dateGold);
    draw3DEmbossedFitText(ctx, firmTop, 174, 102, W - 260, 31, 20, 800, FH, { color: TH.headerText, highlight: null, shadow: 'rgba(0,0,0,0.45)', depth: 1.1 });
    draw3DEmbossedFitText(ctx, firmSub, 174, 130, W - 260, 14, 10.5, 700, FB, { color: TH.headerSub, highlight: null, shadow: 'rgba(0,0,0,0.35)', depth: 0.6 });
    draw3DEmbossedFitText(ctx, `आधिकारिक पेशी सूचना (HEARING NOTICE)  •  ${serialId}`, 174, 162, W - 260, 15.5, 12, 800, FB, { color: '#FFFFFF', highlight: null, shadow: 'rgba(0,0,0,0.35)', depth: 0.6 });

    drawEmbossedPlaque(56, 208, W - 112, 92, 18, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderMain, borderW: 1.8, elevation: 2, accentLeft: TH.borderMain });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText('मुकदमा शीर्षक (CASE TITLE)', 80, 232);
    draw3DEmbossedFitText(ctx, t.title || 'मुकदमा विवरण', 80, 276, W - 160, 34, 20, 800, FH, { color: TH.inkPrimary, depth: 0.9 });

    drawEmbossedDarkBlock(56, 316, W - 112, 118, 20, TH.dateBgTop, TH.dateBgBot);
    drawEmbossedPlaque(74, 330, 112, 90, 14, { topCol: '#FFFFFF', botCol: '#F3EFE6', borderCol: TH.dateGold, borderW: 2.0 });
    draw3DEmbossedText(ctx, dayNumStr, 130, 388, { font: `900 48px ${FH}`, color: TH.borderMain, align: 'center', depth: 1.0, fontSize: 48 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.textAlign = 'center'; ctx.fillText(weekdayHi, 130, 409); ctx.textAlign = 'left';

    ctx.font = `800 14px ${FB}`; ctx.fillStyle = TH.dateGold; ctx.fillText('अग्रिम नियत पेशी तिथि (NEXT HEARING DATE)', 208, 348);
    draw3DEmbossedFitText(ctx, fullDateHi, 208, 386, W - 290, 32, 20, 800, FH, { color: TH.dateInk, highlight: null, shadow: 'rgba(0,0,0,0.4)', depth: 1.0 });
    draw3DEmbossedFitText(ctx, `${fullDateEn}  •  उपस्थिति समय: प्रातः 10:30 बजे`, 208, 416, W - 290, 16, 12, 700, FB, { color: TH.headerSub, highlight: null, shadow: 'rgba(0,0,0,0.3)', depth: 0.5 });

    const gx = 56, gy = 452, gap = 16, cw = (W - 112 - gap) / 2, ch = 122;
    specs.forEach(([lbl, val], i) => {
      const col = i % 2, row = Math.floor(i / 2), bx = gx + col * (cw + gap), by = gy + row * (ch + 14);
      drawEmbossedPlaque(bx, by, cw, ch, 16, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderInner, borderW: 1.6, elevation: 1, accentLeft: i === 5 ? TH.borderMain : TH.accentBar });
      ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText(lbl, bx + 20, by + 30);
      ctx.fillStyle = TH.borderInner; ctx.globalAlpha = 0.45; ctx.fillRect(bx + 20, by + 39, cw - 36, 1.2); ctx.globalAlpha = 1;
      draw3DEmbossedFitText(ctx, val, bx + 20, by + 84, cw - 34, 24, 14, 800, FB, { color: TH.inkPrimary, depth: 0.7 });
    });
    drawInstructionsBand(864, 114); drawFormalFooter(992);

  } else if (TH.layout === 'executive_spine') {
    drawEmbossedDarkBlock(54, 52, 224, H - 104, 20);
    drawJudicialEmbossCrest(ctx, 166, 126, 44, '#CBD5E1', '#1E293B', '#F8FAFC');
    draw3DEmbossedText(ctx, 'आधिकारिक', 166, 206, { font: `800 22px ${FH}`, color: '#FFFFFF', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.45)', depth: 0.9 });
    draw3DEmbossedText(ctx, 'पेशी पर्ची', 166, 242, { font: `900 30px ${FH}`, color: '#93C5FD', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.45)', depth: 1.0 });

    drawEmbossedPlaque(74, 274, 184, 178, 18, { topCol: '#FFFFFF', botCol: '#E2E8F0', borderCol: '#94A3B8', borderW: 2.0 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = '#475569'; ctx.textAlign = 'center'; ctx.fillText('नियत तिथि', 166, 300);
    draw3DEmbossedText(ctx, dayNumStr, 166, 368, { font: `900 66px ${FH}`, color: '#0F172A', align: 'center', depth: 1.1, fontSize: 66 });
    draw3DEmbossedFitText(ctx, monthYrHi, 166, 404, 164, 19, 13, 800, FB, { color: '#1E293B', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    draw3DEmbossedFitText(ctx, weekdayHi, 166, 434, 164, 17, 13, 800, FB, { color: '#1D4ED8', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = '#CBD5E1'; ctx.fillText('उपस्थिति समय', 166, 488);
    ctx.font = `800 20px ${FB}`; ctx.fillStyle = '#FFFFFF'; ctx.fillText('प्रातः 10:30 बजे', 166, 516);
    ctx.font = `700 12px ${FB}`; ctx.fillStyle = '#94A3B8'; ctx.fillText(serialId, 166, 548); ctx.textAlign = 'left';

    drawOfflineQrOnCanvas(ctx, qrLink, 90, 586, 152, TH);
    ctx.font = `700 12px ${FB}`; ctx.fillStyle = '#E2E8F0'; ctx.textAlign = 'center'; ctx.fillText('LIVE PORTAL QR', 166, 758);
    ctx.fillStyle = '#94A3B8'; ctx.fillText(authHash, 166, 780);
    draw3DEmbossedFitText(ctx, advDisplayName, 166, H - 102, 196, 17, 12, 800, FH, { color: '#FFFFFF', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.4)', depth: 0.6 });
    draw3DEmbossedFitText(ctx, settings.vcPhone || 'LEGAL CHAMBERS', 166, H - 76, 196, 13.5, 10.5, 700, FB, { color: '#93C5FD', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.3)', depth: 0 });
    ctx.textAlign = 'left';

    const rx = 296, rw = W - rx - 52;
    drawEmbossedPlaque(rx, 52, rw, 108, 18, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderMain, borderW: 1.8, elevation: 2 });
    draw3DEmbossedFitText(ctx, firmTop, rx + 20, 96, rw - 40, 27, 18, 800, FH, { color: TH.inkPrimary, depth: 0.8 });
    draw3DEmbossedFitText(ctx, firmSub, rx + 20, 124, rw - 40, 12.5, 10, 700, FB, { color: TH.inkMuted, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    draw3DEmbossedFitText(ctx, officeLine, rx + 20, 146, rw - 40, 12.5, 10, 700, FB, { color: TH.inkAccent, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });

    drawEmbossedPlaque(rx, 174, rw, 94, 16, { topCol: '#FFFFFF', botCol: '#EDF2F8', borderCol: '#1E293B', borderW: 1.8, accentLeft: '#0F172A' });
    ctx.font = `800 12.5px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText('मुकदमा शीर्षक (CASE TITLE)', rx + 20, 198);
    draw3DEmbossedFitText(ctx, t.title || '-', rx + 20, 244, rw - 34, 29, 17, 800, FH, { color: TH.inkPrimary, depth: 0.8 });

    let sy = 282;
    specs.forEach(([lbl, val], i) => {
      drawEmbossedPlaque(rx, sy, rw, 96, 14, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderInner, borderW: 1.5, accentLeft: i === 5 ? '#1D4ED8' : '#334155' });
      ctx.font = `800 12.5px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText(lbl, rx + 20, sy + 28);
      draw3DEmbossedFitText(ctx, val, rx + 20, sy + 72, rw - 34, 23, 14, 800, FB, { color: TH.inkPrimary, depth: 0.6 });
      sy += 108;
    });
    drawEmbossedPlaque(rx, sy + 2, rw, H - sy - 54, 16, { topCol: '#F1F5F9', botCol: '#FFFFFF', borderCol: '#334155', borderW: 1.5 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = '#0F172A'; ctx.fillText('आवश्यक निर्देश व सत्यापन', rx + 18, sy + 26);
    let ly = sy + 52;
    for (const ln of instLines) { draw3DEmbossedFitText(ctx, ln, rx + 18, ly, rw - 32, 13.5, 10.5, 700, FB, { color: '#1E293B', highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 }); ly += 24; }
    draw3DEmbossedFitText(ctx, `${signedByLine}  •  ${stampIst}`, rx + 18, H - 68, rw - 32, 12.5, 10, 800, FB, { color: '#1E293B', highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });

  } else if (TH.layout === 'gazette_certificate') {
    ctx.strokeStyle = TH.borderMain; ctx.lineWidth = 3.2;
    const drawCorner = (cx, cy, dx, dy) => { ctx.beginPath(); ctx.moveTo(cx, cy + dy * 28); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * 28, cy); ctx.stroke(); };
    drawCorner(52, 50, 1, 1); drawCorner(W - 52, 50, -1, 1); drawCorner(52, H - 50, 1, -1); drawCorner(W - 52, H - 50, -1, -1);

    drawJudicialEmbossCrest(ctx, W / 2, 104, 42, TH.borderInner, TH.headerTop, TH.dateGold);
    draw3DEmbossedFitText(ctx, firmTop, W / 2, 184, W - 140, 34, 21, 800, FH, { color: TH.headerTop, align: 'center', depth: 1.0 });
    draw3DEmbossedFitText(ctx, firmSub, W / 2, 212, W - 160, 14, 11, 700, FB, { color: TH.inkMuted, align: 'center', highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });

    drawEmbossedDarkBlock(210, 226, W - 420, 42, 21, TH.headerTop, TH.headerBot);
    draw3DEmbossedText(ctx, 'आधिकारिक पेशी सूचना  •  HEARING NOTICE', W / 2, 253, { font: `800 16px ${FB}`, color: TH.dateGold, align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.4)', depth: 0.6 });

    drawEmbossedPlaque(60, 286, W - 120, 152, 18, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderMain, borderW: 1.8, elevation: 2 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.textAlign = 'center'; ctx.fillText('वाद / मुकदमा शीर्षक (CASE TITLE)', W / 2, 310);
    draw3DEmbossedFitText(ctx, t.title || '-', W / 2, 350, W - 164, 32, 19, 800, FH, { color: TH.inkPrimary, align: 'center', depth: 0.9 });
    ctx.fillStyle = TH.borderInner; ctx.fillRect(140, 366, W - 280, 1.8);
    draw3DEmbossedFitText(ctx, `नियत पेशी तिथि: ${fullDateHi}  (${fullDateEn})`, W / 2, 404, W - 156, 24, 15, 800, FH, { color: TH.headerTop, align: 'center', depth: 0.7 });
    ctx.font = `700 14px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText(`उपस्थिति समय: प्रातः 10:30 बजे  •  पर्ची क्र.: ${serialId}`, W / 2, 428); ctx.textAlign = 'left';

    drawEmbossedPlaque(60, 456, W - 120, 392, 18, { topCol: '#FFFFFF', botCol: TH.cardBot, borderCol: TH.borderInner, borderW: 1.8 });
    let ry = 468;
    specs.forEach(([lbl, val], i) => {
      if (i % 2 === 1) { ctx.fillStyle = TH.accentSoft; ctx.fillRect(66, ry - 4, W - 132, 60); }
      ctx.font = `800 14.5px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.fillText(lbl, 82, ry + 32);
      draw3DEmbossedFitText(ctx, val, 366, ry + 34, W - 446, 22, 14, 800, FB, { color: TH.inkPrimary, depth: 0.5 });
      if (i < specs.length - 1) { ctx.fillStyle = TH.borderInner; ctx.globalAlpha = 0.45; ctx.fillRect(76, ry + 56, W - 152, 1.2); ctx.globalAlpha = 1; }
      ry += 62;
    });
    drawInstructionsBand(864, 114); drawFormalFooter(992);

  } else if (TH.layout === 'diplomat_split') {
    drawEmbossedDarkBlock(54, 52, W - 108, 116, 18);
    draw3DEmbossedFitText(ctx, firmTop, 78, 98, W - 260, 31, 20, 800, FH, { color: '#FFFFFF', highlight: null, shadow: 'rgba(0,0,0,0.4)', depth: 1.0 });
    draw3DEmbossedFitText(ctx, firmSub, 78, 126, W - 260, 13.5, 10.5, 700, FB, { color: TH.headerSub, highlight: null, shadow: 'rgba(0,0,0,0.3)', depth: 0.4 });
    draw3DEmbossedFitText(ctx, `आधिकारिक पेशी पर्ची  •  ${serialId}`, 78, 152, W - 260, 14.5, 11, 800, FB, { color: TH.dateGold, highlight: null, shadow: 'rgba(0,0,0,0.3)', depth: 0.4 });
    drawJudicialEmbossCrest(ctx, W - 114, 110, 36, TH.dateGold, '#064E3B', '#FFFFFF');

    drawEmbossedDarkBlock(56, 186, 228, 226, 20, TH.dateBgTop, TH.dateBgBot);
    ctx.font = `800 13.5px ${FB}`; ctx.fillStyle = TH.dateGold; ctx.textAlign = 'center'; ctx.fillText('अग्रिम पेशी तिथि', 170, 218);
    draw3DEmbossedText(ctx, dayNumStr, 170, 304, { font: `900 84px ${FH}`, color: '#FFFFFF', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.45)', depth: 1.2, fontSize: 84 });
    draw3DEmbossedFitText(ctx, monthYrHi, 170, 344, 200, 22, 14, 800, FB, { color: TH.dateGold, align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.35)', depth: 0.5 });
    draw3DEmbossedFitText(ctx, weekdayHi, 170, 376, 200, 18, 13, 800, FB, { color: '#FFFFFF', align: 'center', highlight: null, shadow: 'rgba(0,0,0,0.35)', depth: 0.4 });
    ctx.font = `700 12.5px ${FB}`; ctx.fillStyle = '#A7F3D0'; ctx.fillText('प्रातः 10:30 बजे', 170, 400); ctx.textAlign = 'left';

    const hx = 300, hw = W - hx - 56;
    drawEmbossedPlaque(hx, 186, hw, 226, 20, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderMain, borderW: 1.8, elevation: 2 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.fillText('मुकदमा शीर्षक (CASE TITLE)', hx + 22, 216);
    draw3DEmbossedFitText(ctx, t.title || '-', hx + 22, 260, hw - 44, 32, 18, 800, FH, { color: TH.inkPrimary, depth: 0.9 });
    ctx.fillStyle = TH.borderInner; ctx.fillRect(hx + 22, 282, hw - 44, 1.5);
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText('माननीय न्यायालय (COURT)', hx + 22, 310);
    draw3DEmbossedFitText(ctx, t.court || '-', hx + 22, 344, hw - 44, 23, 14, 800, FB, { color: TH.inkAccent, depth: 0.6 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText(`दिनांक (English): ${fullDateEn}`, hx + 22, 386);

    const gx = 56, gy = 432, gap = 16, cw = (W - 112 - gap) / 2, ch = 128;
    specs.forEach(([lbl, val], i) => {
      const col = i % 2, row = Math.floor(i / 2), bx = gx + col * (cw + gap), by = gy + row * (ch + 14);
      drawEmbossedPlaque(bx, by, cw, ch, 16, { topCol: '#FFFFFF', botCol: TH.plaqueBot, borderCol: TH.borderInner, borderW: 1.6, accentLeft: TH.borderMain });
      ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.fillText(lbl, bx + 20, by + 32);
      draw3DEmbossedFitText(ctx, val, bx + 20, by + 88, cw - 34, 24, 14, 800, FB, { color: TH.inkPrimary, depth: 0.6 });
    });
    drawInstructionsBand(864, 114); drawFormalFooter(992);

  } else {
    drawEmbossedPlaque(56, 52, W - 112, 116, 18, { topCol: '#FFFFFF', botCol: '#F3F7FD', borderCol: TH.borderMain, borderW: 2.0, elevation: 2, accentLeft: TH.borderMain });
    draw3DEmbossedFitText(ctx, firmTop, 82, 98, W - 260, 31, 20, 800, FH, { color: TH.borderMain, depth: 0.9 });
    draw3DEmbossedFitText(ctx, firmSub, 82, 126, W - 260, 13.5, 10.5, 700, FB, { color: TH.inkMuted, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    draw3DEmbossedFitText(ctx, `OFFICIAL HEARING SLIP  •  ${serialId}`, 82, 152, W - 260, 14, 11, 800, FB, { color: TH.inkAccent, highlight: null, shadow: 'rgba(0,0,0,0)', depth: 0 });
    drawJudicialEmbossCrest(ctx, W - 114, 110, 35, TH.borderMain, '#EFF6FF', TH.borderMain);

    drawEmbossedPlaque(56, 184, W - 112, 102, 18, { topCol: '#FFFFFF', botCol: '#F4F7FC', borderCol: TH.borderInner, borderW: 1.8, elevation: 2 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.fillText('मुकदमा शीर्षक (CASE TITLE)', 80, 210);
    draw3DEmbossedFitText(ctx, t.title || '-', 80, 258, W - 160, 34, 20, 800, FH, { color: TH.inkPrimary, depth: 0.9 });

    drawEmbossedDarkBlock(56, 302, W - 112, 116, 18, TH.dateBgTop, TH.dateBgBot);
    ctx.font = `800 14px ${FB}`; ctx.fillStyle = TH.dateGold; ctx.fillText('नियत पेशी तिथि (NEXT HEARING DATE)', 82, 332);
    draw3DEmbossedFitText(ctx, fullDateHi, 82, 374, W - 270, 33, 20, 800, FH, { color: '#FFFFFF', highlight: null, shadow: 'rgba(0,0,0,0.4)', depth: 1.0 });
    draw3DEmbossedFitText(ctx, `${fullDateEn}  •  चैंबर उपस्थिति: प्रातः 10:30 बजे`, 82, 404, W - 270, 15.5, 12, 700, FB, { color: TH.dateGold, highlight: null, shadow: 'rgba(0,0,0,0.3)', depth: 0.4 });
    drawEmbossedPlaque(W - 184, 316, 108, 88, 14, { topCol: '#FFFFFF', botCol: '#EFF6FF', borderCol: TH.dateGold, borderW: 2.0 });
    draw3DEmbossedText(ctx, dayNumStr, W - 130, 372, { font: `900 46px ${FH}`, color: TH.borderMain, align: 'center', depth: 0.9, fontSize: 46 });
    ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkAccent; ctx.textAlign = 'center'; ctx.fillText(EN_MONTHS[dObj.getMonth()].toUpperCase(), W - 130, 394); ctx.textAlign = 'left';

    const gx = 56, gy = 436, gap = 16, cw = (W - 112 - gap) / 2, ch = 128;
    specs.forEach(([lbl, val], i) => {
      const col = i % 2, row = Math.floor(i / 2), bx = gx + col * (cw + gap), by = gy + row * (ch + 14);
      drawEmbossedPlaque(bx, by, cw, ch, 16, { topCol: '#FFFFFF', botCol: '#F3F6FB', borderCol: TH.borderInner, borderW: 1.6, elevation: 1 });
      ctx.fillStyle = TH.borderMain; ctx.fillRect(bx + 18, by + 16, 36, 3.5);
      ctx.font = `800 13px ${FB}`; ctx.fillStyle = TH.inkMuted; ctx.fillText(lbl, bx + 18, by + 40);
      draw3DEmbossedFitText(ctx, val, bx + 18, by + 92, cw - 34, 24, 14, 800, FB, { color: TH.inkPrimary, depth: 0.6 });
    });
    drawInstructionsBand(864, 114); drawFormalFooter(992);
  }

  ctx.restore();
  return true;
}

async function buildPeshiParchiExportBlob(t, focusClientName = '', qualityOverride = null) {
  const q = qualityOverride || settings.parchiQuality || 'hd';
  const tk = resolveParchiThemeKey(settings.parchiTheme);
  await ensureParchiFontsLoaded(resolveParchiFontKey(settings.parchiFont, tk));
  const dims = (q === '8k') ? [[3600, 4800], [2700, 3600], [2400, 3200], [1500, 2000]]
    : (q === '4k' ? [[2400, 3200], [1800, 2400], [1500, 2000]] : [[1500, 2000], [1200, 1600]]);
  const offCv = document.createElement('canvas');
  for (const [tw, thPx] of dims) {
    try {
      if (!renderPeshiParchiOnCanvas(offCv, t, focusClientName, tw, thPx)) continue;
      const blob = await new Promise((resolve) => { if (offCv.toBlob) offCv.toBlob(b => resolve(b), 'image/png'); else resolve(null); });
      if (blob && blob.size > 1000) { offCv.width = 1; offCv.height = 1; return blob; }
    } catch (e) {}
  }
  return null;
}

function setParchiTheme(themeKey) {
  const tk = resolveParchiThemeKey(themeKey); hapticTap(8); settings.parchiTheme = tk;
  if (PARCHI_GLASS_THEMES[tk].defaultFont) settings.parchiFont = PARCHI_GLASS_THEMES[tk].defaultFont;
  storeSet('sarthi_v3_settings', settings); syncParchiStudioControls(); renderPeshiParchiTabsAndPreview();
  showToast(`डिज़ाइन सक्रिय: ${PARCHI_GLASS_THEMES[tk].nameHi}`);
}
function setParchiFont(fontKey) {
  const fk = resolveParchiFontKey(fontKey, settings.parchiTheme); hapticTap(8); settings.parchiFont = fk;
  storeSet('sarthi_v3_settings', settings); syncParchiStudioControls(); renderPeshiParchiTabsAndPreview();
  showToast(`फॉंट सक्रिय: ${PARCHI_SPECIAL_FONTS[fk].label}`);
}
function setParchiQuality(q) {
  hapticTap(8); settings.parchiQuality = (q === '8k' || q === '4k') ? q : 'hd';
  storeSet('sarthi_v3_settings', settings); syncParchiStudioControls();
  showToast(settings.parchiQuality === '8k' ? '🏆 Ultra 8K Master (3600×4800 PNG) सक्रिय!' : (settings.parchiQuality === '4k' ? '📄 Print 4K (2400×3200 PNG) सक्रिय!' : '⚡ Instant HD (1500×2000 PNG) सक्रिय!'));
}
function syncParchiStudioControls() {
  const tk = resolveParchiThemeKey(settings.parchiTheme), fk = resolveParchiFontKey(settings.parchiFont, tk);
  const q = (settings.parchiQuality === '8k' || settings.parchiQuality === '4k') ? settings.parchiQuality : 'hd';
  document.querySelectorAll('#ppThemeRail .pp-theme-pill').forEach(b => b.classList.toggle('active', b.getAttribute('data-pt') === tk));
  document.querySelectorAll('#ppFontRail .pp-font-pill').forEach(b => b.classList.toggle('active', b.getAttribute('data-pf') === fk));
  const nmEl = document.getElementById('ppActiveThemeName'); if (nmEl) nmEl.textContent = PARCHI_GLASS_THEMES[tk].nameHi;
  document.getElementById('ppResHdBtn')?.classList.toggle('active', q === 'hd');
  document.getElementById('ppRes4kBtn')?.classList.toggle('active', q === '4k');
  document.getElementById('ppRes8kBtn')?.classList.toggle('active', q === '8k');
  const qLine = document.getElementById('ppQualityBadgeLine');
  if (qLine) qLine.textContent = q === '8k' ? '🏆 Ultra 8K Master (3600×4800 PNG) — सर्वोच्च क्रिस्टल-शार्प क्लैरिटी व बड़े प्रिंट हेतु' : (q === '4k' ? '📄 Print 4K (2400×3200 PNG) — प्रिंट व WhatsApp Document के लिए अल्ट्रा-शार्प' : '⚡ Instant HD (1500×2000 PNG) — सबसे हल्के फोन पर भी तुरंत खुलती है व WhatsApp पर स्पष्ट दिखती है');
}
function refreshPeshiParchiPreview() { if (activePeshiParchiCaseId) renderPeshiParchiTabsAndPreview(); }

// ==================== v49 LIVING-LEGEND PRACTICAL TOOLS (PIN, STATUTORY BAIL GUARD, CLIENT ARRIVED, POCKET COURT SHEET) ====================
function toggleCasePin(caseId) {
  const t = tasks.find(x => x.id === Number(caseId)); if (!t) return;
  hapticTap(10);
  t.pinned = !t.pinned;
  storeSet('sarthi_v3_tasks', tasks);
  renderTodayCauseList(); renderDiary();
  autoSyncToCloud(t.id);
  showToast(t.pinned ? `📌 ${t.title} सबसे ऊपर पिन हो गया!` : `पिन हटा दिया गया।`);
}

function getCustodyBailBadgeHtml(t) {
  if (!t || !t.custodyDate || t.status === 'done' || t.status === 'disposed') return '';
  const daysIn = Math.max(0, daysBetween(t.custodyDate, todayStr(0)));
  const lim = Number(t.bailLimitDays || 60);
  const rem = lim - daysIn;
  const isUrgent = rem <= 10;
  const lbl = rem > 0 ? `⛓ जेल ${daysIn}/${lim} दिन (${rem} शेष)` : `🚨 Default Bail योग्य (${daysIn} दिन!)`;
  return `<span class="custody-pill ${isUrgent ? 'urgent' : ''}" title="Sec. 187(3) BNSS / 167(2) CrPC Default Bail Guard">${lbl}</span>`;
}

function getClientArrivedBadgeHtml(t) {
  if (!t || !t.clientArrival || t.clientArrival.date !== todayStr(0)) return '';
  const tm = fmtShortStamp(t.clientArrival.at).split(',').pop()?.trim() || '';
  return `<span class="arrived-pill">📍 कोर्ट पहुँचे${tm ? ' ' + escapeHtml(tm) : ''}</span>`;
}

let _pocketSheetScope = 'today';
function openPocketCourtSheetModal(scope = 'today') {
  hapticTap(10);
  _pocketSheetScope = scope;
  openModal('courtSheetModal');
  renderPocketCourtSheet(scope);
}

function getPocketSheetCases(scope) {
  const today = todayStr(0), tmrw = todayStr(1);
  let list = [];
  if (scope === 'tomorrow') list = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === tmrw);
  else if (scope === 'week') {
    const validSet = new Set([today, ...getNext7CalendarDaysIso()]);
    list = tasks.filter(t => t.status === 'pending' && t.type === 'court' && validSet.has(t.date));
  } else list = tasks.filter(t => t.status === 'pending' && t.type === 'court' && t.date === today);
  return list.sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.court || '').localeCompare(b.court || '') || (a.time || '').localeCompare(b.time || ''));
}

function renderPocketCourtSheet(scope = 'today') {
  _pocketSheetScope = scope;
  document.getElementById('csSheetTodayBtn')?.classList.toggle('active', scope === 'today');
  document.getElementById('csSheetTmrwBtn')?.classList.toggle('active', scope === 'tomorrow');
  document.getElementById('csSheetWeekBtn')?.classList.toggle('active', scope === 'week');
  const paper = document.getElementById('courtSheetPaper'); if (!paper) return;
  const list = getPocketSheetCases(scope);
  const titleLbl = scope === 'tomorrow' ? `कल की कोज़-लिस्ट (${niceHindiFullDate(todayStr(1))})`
    : (scope === 'week' ? 'आगामी 7 दिनों की कोज़-लिस्ट' : `आज की कोर्ट कोज़-लिस्ट (${niceHindiFullDate(todayStr(0))})`);

  if (!list.length) {
    paper.innerHTML = `<div style="text-align:center; padding:18px; color:#475569; font-weight:700;">${escapeHtml(titleLbl)} में अभी कोई मुकदमा दर्ज नहीं है।</div>`;
    return;
  }

  const rows = list.map((c, i) => {
    const conv = c.section ? convertLegalSectionsSerial(c.section, false) : null;
    const secTxt = c.section ? `${escapeHtml(c.section)}${conv ? `<br><small style="color:#047857;">(${escapeHtml(conv.compactBadge)})</small>` : ''}` : '-';
    const cust = c.custodyDate ? `<br><small style="color:#BE123C;">जेल: ${Math.max(0, daysBetween(c.custodyDate, todayStr(0)))}/${c.bailLimitDays || 60} दिन</small>` : '';
    return `<tr>
      <td style="text-align:center; font-weight:800;">${i + 1}</td>
      <td><b>${escapeHtml(c.court || '-')}</b>${scope === 'week' ? `<br><small>${niceDate(c.date)}</small>` : ''}</td>
      <td><b>${escapeHtml(c.title)}</b>${c.caseNo ? `<br><small>${escapeHtml(c.caseNo)}</small>` : ''}${cust}</td>
      <td>${secTxt}</td>
      <td><b>${escapeHtml(c.stage || '-')}</b>${c.lastOrderSummary ? `<br><small>${escapeHtml(c.lastOrderSummary.slice(0, 60))}</small>` : ''}</td>
      <td>${escapeHtml(c.person || '-')}${c.phone && hasPerm('view_client_phones') ? `<br><small>${escapeHtml(c.phone)}</small>` : ''}</td>
    </tr>`;
  }).join('');

  paper.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid #1E3A8A; padding-bottom:8px; margin-bottom:8px;">
      <div>
        <div style="font-weight:800; font-size:0.98rem; color:#0F172A;">${escapeHtml(getActiveFirmEn().toUpperCase())}</div>
        <div style="font-size:0.78rem; color:#1D4ED8; font-weight:700;">${escapeHtml(titleLbl)}</div>
      </div>
      <div style="text-align:right; font-size:0.76rem; font-weight:800; color:#334155;">कुल मुकदमे: ${list.length}<br>${escapeHtml(getActiveAdvName())}</div>
    </div>
    <table class="court-sheet-tbl">
      <tr><th>#</th><th>न्यायालय</th><th>मुकदमा / केस नं.</th><th>धारा</th><th>स्तर / अंतिम आदेश</th><th>पक्षकार</th></tr>
      ${rows}
    </table>`;
}

function printPocketCourtSheet() {
  document.body.classList.add('printing-court-sheet');
  setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('printing-court-sheet'), 800); }, 80);
}

function sharePocketCourtSheetWA() {
  const list = getPocketSheetCases(_pocketSheetScope);
  if (!list.length) { showToast('शेयर करने के लिए कोई मुकदमा नहीं।'); return; }
  const hdr = _pocketSheetScope === 'tomorrow' ? `कल की कोर्ट कोज़-लिस्ट (${niceHindiFullDate(todayStr(1))})`
    : (_pocketSheetScope === 'week' ? 'आगामी 7 दिन की कोर्ट कोज़-लिस्ट' : `आज की कोर्ट कोज़-लिस्ट (${niceHindiFullDate(todayStr(0))})`);
  const txt = `*${hdr}*\n_${getActiveFirmEn()}_\n\n` + list.map((c, i) =>
    `${i + 1}. *${c.title}*${c.caseNo ? ' (' + c.caseNo + ')' : ''}\n   🏛 ${c.court || '-'} | ⚖️ ${c.section || '-'} | स्तर: ${c.stage || '-'}${c.person ? ' | पक्षकार: ' + c.person : ''}`
  ).join('\n\n');
  window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
}

function getLivePortalLinkForCase(t, autoOpenParchi = false) {
  const base = getBaseSiteUrl();
  const uParam = settings.ghUsername ? `&u=${encodeURIComponent(settings.ghUsername)}` : '';
  const pFlag = autoOpenParchi ? '&parchi=1' : '';
  if (t.portfolioKey && clientPortfolios[t.portfolioKey] && clientPortfolios[t.portfolioKey].gistId) {
    const pf = clientPortfolios[t.portfolioKey];
    return `${base}client.html?v=53&p=${encodeURIComponent(pf.gistId)}${uParam}&c=${encodeURIComponent(pf.channelId)}${pFlag}#k=${encodeURIComponent(pf.encKey)}`;
  }
  if (t.clientGistId && t.channelId && t.encKey) {
    return `${base}client.html?v=53&g=${encodeURIComponent(t.clientGistId)}${uParam}&c=${encodeURIComponent(t.channelId)}${pFlag}#k=${encodeURIComponent(t.encKey)}`;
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
  hapticTap(10);
  activePeshiParchiCaseId = t.id;

  const contacts = getAllCaseClientContacts(t);
  const firstUnsent = contacts.findIndex(c => cleanPhone(c.phone) && !parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))]);
  activePeshiClientIdx = firstUnsent >= 0 ? firstUnsent : 0;

  document.getElementById('ppCaseTitle').textContent = `${t.title} — ${niceHindiFullDate(t.date)}`;
  const qn = document.getElementById('ppQuickName'), qp = document.getElementById('ppQuickPhone');
  if (qn) qn.value = '';
  if (qp) qp.value = '';

  const whBtn = document.getElementById('ppWebhookApiBtn');
  if (whBtn) whBtn.style.display = (settings.waWebhookUrl && settings.waWebhookUrl.trim()) ? 'inline-flex' : 'none';

  // OPEN MODAL IMMEDIATELY (<10ms!) so user NEVER experiences freeze or blank screen!
  syncParchiStudioControls();
  openModal('peshiParchiModal');
  requestAnimationFrame(() => { renderPeshiParchiTabsAndPreview(); });
}

function selectPeshiClientTab(idx) {
  hapticTap(7);
  activePeshiClientIdx = Number(idx);
  renderPeshiParchiTabsAndPreview();
}

async function renderPeshiParchiTabsAndPreview() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  if (activePeshiClientIdx >= contacts.length) activePeshiClientIdx = 0;

  const withPhone = contacts.filter(c => cleanPhone(c.phone));
  const sentCnt = withPhone.filter(c => Boolean(parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))])).length;

  const progEl = document.getElementById('ppProgressBadge');
  if (progEl) progEl.textContent = `${sentCnt}/${withPhone.length} भेजा गया`;

  const activeClient = contacts[activePeshiClientIdx] || null;
  syncParchiStudioControls();

  // Render tabs & action buttons FIRST immediately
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

  const panel = document.getElementById('ppActiveClientPanel');
  const qLbl = settings.parchiQuality === '8k' ? 'Ultra 8K' : (settings.parchiQuality === '4k' ? 'Print 4K' : 'Instant HD');
  if (panel) {
    if (!activeClient) {
      panel.innerHTML = `
        <div style="font-weight:800; font-size:0.90rem; margin-bottom:8px;">⚖️ ${qLbl} 3D एम्बॉस्ड पेशी पर्ची तैयार</div>
        <button type="button" class="btn btn-wa btn-full" onclick="sendOnlyParchiPhotoForClient(-1)">📲 1-क्लिक में ${qLbl} पेशी पर्ची (WhatsApp) भेजें</button>`;
    } else {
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
          <button type="button" class="btn btn-wa btn-full" onclick="sendOnlyParchiPhotoForClient(${activePeshiClientIdx})">📲 ${escapeHtml(activeClient.name)} को ${qLbl} पेशी पर्ची भेजें (बिना मैसेज)</button>
          ${ph ? `<button type="button" class="btn btn-primary btn-full btn-sm" onclick="openDirectClientWhatsAppForParchi(${activePeshiClientIdx})">💬 सीधे ${escapeHtml(activeClient.name)} की WhatsApp चैट खोलें (${qLbl} कॉपी)</button>` : ''}
        </div>`;
    }
  }

  // Draw featherweight live preview DIRECTLY on #ppLiveCanvas (<40ms, ZERO base64 DataURL allocation!)
  const liveCv = document.getElementById('ppLiveCanvas');
  if (liveCv) {
    const t0 = performance.now();
    renderPeshiParchiOnCanvas(liveCv, t, activeClient ? activeClient.name : '', 900, 1200);
    // Re-render once font finishes loading (max 280ms wait, non-blocking!)
    await ensureParchiFontsLoaded(resolveParchiFontKey(settings.parchiFont, settings.parchiTheme));
    renderPeshiParchiOnCanvas(liveCv, t, activeClient ? activeClient.name : '', 900, 1200);
    const ms = Math.max(1, Math.round(performance.now() - t0));
    const chip = document.getElementById('ppRenderChip');
    if (chip) chip.textContent = `⚡ ${ms}ms • 3D Emboss`;
  }
}

// ZERO-CRASH ASYNC BLOB SHARE (NO 30MB BASE64 STRINGS!)
async function sendOnlyParchiPhotoForClient(idx) {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const c = (idx >= 0 && contacts[idx]) ? contacts[idx] : null;
  const ph = c ? cleanPhone(c.phone) : '';
  const cname = c ? c.name : (t.person || 'Client');
  const qTag = settings.parchiQuality === '8k' ? '8K' : (settings.parchiQuality === '4k' ? '4K' : 'HD');
  hapticTap(12);
  showToast(`⚖️ ${qTag} 3D एम्बॉस्ड पेशी पर्ची तैयार हो रही है...`);

  const blob = await buildPeshiParchiExportBlob(t, c ? c.name : '');
  if (!blob) { showToast('पर्ची तैयार करने में समस्या आई — कृपया पुनः प्रयास करें।'); return; }

  if (c && ph) {
    parchiSentMap[getParchiSentKey(t.id, t.date, ph)] = Date.now();
    storeSet('asr_v29_parchi_sent', parchiSentMap);
    window._awaitingParchiReturn = true;
    renderDemandAndQueues();
    render7DayCourtPreview();
  }

  try {
    const safeClient = cname.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 18) || 'Client';
    const file = new File([blob], `Peshi_Parchi_${qTag}_${safeClient}_${t.date}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
      if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `${qTag} कांच पेशी पर्ची भेजी: ${cname} (${t.title})`, t.id, t.title);
      autoAdvanceToNextUnsentClientTab();
      showToast(`✔ ${cname} को ${qTag} पेशी पर्ची शेयर हो गई!`);
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }

  await copyPeshiParchiBlobToClipboard(blob, true);
  triggerDirectParchiBlobDownload(blob, cname, t.date, qTag);
  if (ph) {
    window.open(`https://wa.me/${ph}`, '_blank');
    showToast(`✔ ${cname} की WhatsApp चैट खुली + ${qTag} PNG सेव हो गई!`);
  } else {
    showToast(`✔ ${qTag} 3D एम्बॉस्ड पेशी पर्ची सेव हो गई!`);
  }
  if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `${qTag} कांच पेशी पर्ची भेजी: ${cname} (${t.title})`, t.id, t.title);
  autoAdvanceToNextUnsentClientTab();
}

async function openDirectClientWhatsAppForParchi(idx) {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const c = contacts[idx]; if (!c) return;
  const ph = cleanPhone(c.phone);
  if (!ph) { showToast('इस क्लाइंट का WhatsApp नंबर दर्ज नहीं है।'); return; }
  const qTag = settings.parchiQuality === '8k' ? '8K' : (settings.parchiQuality === '4k' ? '4K' : 'HD');
  hapticTap(12);
  showToast(`💎 ${qTag} पेशी पर्ची तैयार हो रही है...`);

  const blob = await buildPeshiParchiExportBlob(t, c.name);
  if (!blob) return;

  parchiSentMap[getParchiSentKey(t.id, t.date, ph)] = Date.now();
  storeSet('asr_v29_parchi_sent', parchiSentMap);
  window._awaitingParchiReturn = true;

  const copied = await copyPeshiParchiBlobToClipboard(blob, true);
  if (!copied) triggerDirectParchiBlobDownload(blob, c.name, t.date, qTag);
  window.open(`https://wa.me/${ph}`, '_blank');

  renderPeshiParchiTabsAndPreview();
  renderDemandAndQueues();
  render7DayCourtPreview();
  if (!isSharedAssociateMode()) recordPrincipalAudit('comm', `सीधे WhatsApp पर ${qTag} पेशी पर्ची: ${c.name} (${t.title})`, t.id, t.title);
  showToast(copied ? `✔ ${c.name} का WhatsApp खुला — पर्ची कॉपी है, Paste करें!` : `✔ ${c.name} का WhatsApp खुला + ${qTag} PNG सेव हो गई!`);
}

function autoAdvanceToNextUnsentClientTab() {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const nextIdx = contacts.findIndex(c => cleanPhone(c.phone) && !parchiSentMap[getParchiSentKey(t.id, t.date, cleanPhone(c.phone))]);
  if (nextIdx >= 0) activePeshiClientIdx = nextIdx;
  renderPeshiParchiTabsAndPreview();
}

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
  showToast(`✔ ${nm || 'Client'} का अलग टैब बन गया!`);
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

function triggerDirectParchiBlobDownload(blob, labelName, dateIso, qTag) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const tag = String(labelName || 'Case').replace(/[^a-zA-Z0-9]/g, '_').slice(0, 22);
  a.download = `Peshi_Parchi_${qTag}_${tag}_${dateIso || todayStr(0)}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function copyPeshiParchiBlobToClipboard(blob, silent = false) {
  if (!blob) return false;
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      if (!silent) showToast('✔ 3D एम्बॉस्ड पेशी पर्ची कॉपी हो गई — WhatsApp में Paste करें!');
      return true;
    }
  } catch (e) {}
  if (!silent) showToast('"💎 PNG सेव" दबाकर फोटो सेव करें।');
  return false;
}

async function copyPeshiParchiImageToClipboard(silent = false) {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return false;
  const contacts = getAllCaseClientContacts(t);
  const activeClient = contacts[activePeshiClientIdx] || null;
  const blob = await buildPeshiParchiExportBlob(t, activeClient ? activeClient.name : '');
  return copyPeshiParchiBlobToClipboard(blob, silent);
}

async function downloadPeshiParchiPNG(customClientName = '') {
  const t = tasks.find(x => x.id === activePeshiParchiCaseId); if (!t) return;
  const contacts = getAllCaseClientContacts(t);
  const activeClient = contacts[activePeshiClientIdx] || null;
  const targetName = customClientName || (activeClient ? activeClient.name : '');
  const qTag = settings.parchiQuality === '8k' ? '8K' : (settings.parchiQuality === '4k' ? '4K' : 'HD');
  showToast(`⚖️ ${qTag} 3D एम्बॉस्ड पेशी पर्ची तैयार हो रही है...`);
  const blob = await buildPeshiParchiExportBlob(t, targetName);
  if (!blob) return;
  triggerDirectParchiBlobDownload(blob, targetName || t.title, t.date, qTag);
  showToast(`✔ ${qTag} 3D एम्बॉस्ड पेशी पर्ची सेव हो गई!`);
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
// 24. v41.0 PRACTICAL INDIAN TRIAL-COURT TOOLS (1-TAP HINDI DRAFTS & MUNSHI LIST)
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
  const adv = getActiveAdvName();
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
(${getActiveFirmHi()})`;
  }

  if (kind === 'nakal') {
    return `नकल सवाल / पत्रावली मुआयना पर्ची (CHAMBER SLIP)
${getActiveFirmHi()} — ${getActiveChamberAddrHi()}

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
    return `अधिकृत चैंबर सूचना — ${getActiveFirmHi()}
दिनांक: ${todayHi}

पक्षकार: ${client}
मुकदमा: ${title} (${courtName})
मुकदमा सं.: ${caseNo}  |  धारा: ${sec}
आगामी नियत तिथि: ${t ? niceHindiFullDate(t.date) : todayHi}${feeTxt}

आपको सूचित किया जाता है कि उपरोक्त मुकदमे में आगामी नियत तिथि पर प्रातः 10:30 बजे मूल आधार कार्ड एवं संबंधित समस्त कागजात सहित चैंबर पर अनिवार्य रूप से उपस्थित हों।${customReason.trim() ? '\n\nविशेष निर्देश: ' + customReason.trim() : ''}

— कार्यालय: ${getActiveFirmHi()}
${getActiveChamberAddrHi()}`;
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
(${getActiveFirmHi()})`;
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
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Court Application — ${escapeHtml(getActiveFirmEn())}</title><style>body{font-family:'Noto Sans Devanagari',serif;padding:28mm 22mm;font-size:15pt;line-height:1.9;white-space:pre-wrap;color:#000;}</style></head><body>${escapeHtml(txt)}</body></html>`);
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
  const full = `*📋 मुंशी / चैंबर कोर्ट-वार कोज़-लिस्ट*\n_${getActiveFirmHi()}_\n\n` + buildCourtGrouped(today, 'आज की पेशी') + '\n━━━━━━━━━━━━━━━━\n\n' + buildCourtGrouped(tmrw, 'कल की पेशी');
  window.open(`https://wa.me/?text=${encodeURIComponent(full)}`, '_blank');
}


// ==========================================================================
// 24. v41 SUPER-INTELLIGENT COMMAND DESK, HINDI (!) HELP, GOOGLE DRIVE AUTO-BACKUP & INCOME HOLD
// ==========================================================================

// -------------------- 24A. EASY HINDI (!) FEATURE HELP POPOVER DICTIONARY --------------------

function showFeatureHelp(key) {
  hapticTap(8);
  const info = FEATURE_HELP_HINDI[key] || {
    title: '💡 आसान हिंदी मार्गदर्शन',
    what: 'यह सुविधा आपकी दैनिक वकालत को तेज़, सटीक और पूरी तरह सुरक्षित बनाने के लिए बनाई गई है।',
    steps: ['सीधे बटन पर टैप करके विवरण भरें और सेव करें।', 'आपका सारा डेटा अपने आप सुरक्षित वॉल्ट व Google Drive बैकअप में संरक्षित रहता है।']
  };
  const tEl = document.getElementById('fhTitle');
  const bEl = document.getElementById('fhBody');
  if (tEl) tEl.textContent = info.title;
  if (bEl) {
    bEl.innerHTML = `<div style="margin-bottom:10px;"><b style="color:var(--primary);">इस फ़ंक्शन से क्या होगा?</b><br>${escapeHtml(info.what)}</div>
      <div style="font-weight:800; color:var(--text-strong); margin-bottom:5px;">इस्तेमाल की आसान प्रक्रिया:</div>
      ${(info.steps || []).map((s, i) => `<div class="help-step-li"><span class="help-step-num">${i + 1}</span><div>${escapeHtml(s)}</div></div>`).join('')}`;
  }
  openModal('featureHelpModal');
}

// -------------------- 24B. 3-LAYER HEARTBEAT + ZERO-DATA-LOSS GOOGLE DRIVE AUTO-BACKUP ON CLOSE --------------------


function copyGoogleAppsScriptCode() {
  hapticTap(10);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(GOOGLE_DRIVE_APPS_SCRIPT_CODE).then(() => {
      showToast('📋 v45 Google Drive Auto-Backup + Ping Script कॉपी हो गई! अब script.google.com पर पेस्ट करें।');
    }).catch(() => {
      prompt('नीचे से पूरा कोड कॉपी करें:', GOOGLE_DRIVE_APPS_SCRIPT_CODE);
    });
  } else {
    prompt('नीचे से पूरा कोड कॉपी करें:', GOOGLE_DRIVE_APPS_SCRIPT_CODE);
  }
}

function hydrateGoogleDriveAndHoldInputs() {
  const sUrl = document.getElementById('gdScriptUrlInput');
  const fUrl = document.getElementById('gdFolderUrlInput');
  if (sUrl) sUrl.value = settings.gdScriptUrl || '';
  if (fUrl) fUrl.value = settings.gdFolderUrl || '';
  const ehChk = document.getElementById('eveningHoldToggle');
  const ehTm = document.getElementById('eveningHoldTimeInput');
  if (ehChk) ehChk.checked = settings.eveningHoldEnabled !== false;
  if (ehTm) ehTm.value = settings.eveningHoldTime || '18:00';
  renderDataSafetyHeartbeat();
}

function validateGoogleDriveScriptUrl(url) {
  const s = String(url || '').trim();
  if (!s) return { ok: false, msg: 'कृपया पहले अपना Google Apps Script Web App लिंक (https://script.google.com/macros/s/.../exec) पेस्ट करें।' };
  if (/drive\.google\.com/i.test(s) && !/script\.google\.com/i.test(s)) {
    return { ok: false, msg: '⚠ यह Google Drive फ़ोल्डर लिंक है! इसे नीचे वाले "फ़ोल्डर लिंक" बॉक्स में डालें; ऊपर script.google.com/macros/s/.../exec लिंक डालें।' };
  }
  if (/\/dev(\?|$)/i.test(s)) {
    return { ok: false, msg: '⚠ आपने Test (/dev) लिंक डाल दिया है — कृपया Deploy → Web app से मिला /exec वाला असली लिंक पेस्ट करें।' };
  }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec/i.test(s)) {
    return { ok: false, msg: '⚠ लिंक का सही फॉर्मेट https://script.google.com/macros/s/.../exec होना चाहिए।' };
  }
  return { ok: true, url: s };
}

function saveGoogleDriveSettings(runNow = false) {
  hapticTap(12);
  const sUrl = (document.getElementById('gdScriptUrlInput')?.value || '').trim();
  const fUrl = (document.getElementById('gdFolderUrlInput')?.value || '').trim();
  if (sUrl) {
    const chk = validateGoogleDriveScriptUrl(sUrl);
    if (!chk.ok) {
      const diag = document.getElementById('gdDiagBox');
      if (diag) { diag.style.display = 'block'; diag.innerHTML = `<b style="color:var(--danger);">${escapeHtml(chk.msg)}</b>`; }
      showToast(chk.msg);
      return;
    }
  }
  settings.gdScriptUrl = sUrl;
  settings.gdFolderUrl = fUrl;
  storeSet('sarthi_v3_settings', settings);
  renderDataSafetyHeartbeat();
  if (runNow) triggerGoogleDriveBackupNow(false);
  else showToast('✔ Google Drive बैकअप सेटिंग सेव हो गई!');
}

function openGoogleDriveBackupFolder() {
  const fUrl = (settings.gdFolderUrl || document.getElementById('gdFolderUrlInput')?.value || '').trim();
  if (fUrl) { window.open(fUrl, '_blank', 'noopener'); return; }
  window.open('https://drive.google.com/drive/search?q=ASR_Chamber_Backups', '_blank', 'noopener');
}

async function testGoogleDriveConnectionNow(silent = false) {
  const rawUrl = (document.getElementById('gdScriptUrlInput')?.value || settings.gdScriptUrl || '').trim();
  const diag = document.getElementById('gdDiagBox');
  const chk = validateGoogleDriveScriptUrl(rawUrl);
  if (!chk.ok) {
    if (!silent) {
      if (diag) { diag.style.display = 'block'; diag.innerHTML = `<b style="color:var(--danger);">${escapeHtml(chk.msg)}</b>`; }
      showToast(chk.msg);
    }
    return { ok: false, error: chk.msg };
  }
  settings.gdScriptUrl = chk.url;
  storeSet('sarthi_v3_settings', settings);
  if (!silent && diag) { diag.style.display = 'block'; diag.innerHTML = '🧪 Google Drive Web App कनेक्शन लाइव जाँचा जा रहा है...'; }
  try {
    const pingUrl = chk.url + (chk.url.includes('?') ? '&' : '?') + 'action=ping&t=' + Date.now();
    const res = await fetchWithTimeout(pingUrl, { method: 'GET', redirect: 'follow' }, 15000);
    const txt = await res.text();
    if (/accounts\.google\.com|<html|<!doctype/i.test(txt)) {
      throw new Error('Google लॉगिन स्क्रीन आ रही है! Apps Script में Deploy → Manage deployments → Edit → "Who has access" को "Anyone (कोई भी)" चुनकर Deploy करें।');
    }
    const obj = JSON.parse(txt);
    if (!obj || !obj.ok) throw new Error(obj && obj.error ? obj.error : 'Script ने त्रुटि लौटाई।');
    if (obj.folderUrl) {
      settings.gdFolderUrl = obj.folderUrl;
      const fInp = document.getElementById('gdFolderUrlInput');
      if (fInp) fInp.value = obj.folderUrl;
      storeSet('sarthi_v3_settings', settings);
    }
    if (obj.latestUpdated) {
      settings.lastDriveBackupAt = obj.latestUpdated;
      storeSet('sarthi_v3_settings', settings);
    }
    renderDataSafetyHeartbeat();
    if (!silent) {
      const szKb = obj.latestSize ? `${(obj.latestSize / 1024).toFixed(1)} KB` : '0 KB';
      if (diag) {
        diag.style.display = 'block';
        diag.innerHTML = `<b style="color:var(--ok);">✔ Google Drive कनेक्शन 100% सत्यापित व सक्रिय!</b><br>`
          + `• फ़ोल्डर: <b>${escapeHtml(obj.folderName || 'ASR_Chamber_Backups')}</b> (${obj.filesCount || 0} बैकअप फाइलें)<br>`
          + `• अंतिम बैकअप: <b>${obj.hasBackup ? fmtStatsDateTimeExact(obj.latestUpdated) + ' (' + szKb + ')' : 'अभी पहला बैकअप बाकी'}</b>`
          + (obj.folderUrl ? `<br><a class="cite-link-pill" style="margin-top:6px;" href="${escapeHtml(obj.folderUrl)}" target="_blank" rel="noopener">📂 Google Drive में फ़ोल्डर खोलें ↗</a>` : '');
      }
      showToast('✔ Google Drive कनेक्शन 100% सही काम कर रहा है!');
    }
    return { ok: true, data: obj };
  } catch (e) {
    const errMsg = e && e.message ? e.message : String(e);
    if (!silent) {
      if (diag) {
        diag.style.display = 'block';
        diag.innerHTML = `<b style="color:var(--danger);">✖ Drive कनेक्शन जाँच विफल:</b> ${escapeHtml(errMsg)}<br><small>सुझाव: v45 का नया Drive Script कॉपी करके <b>Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone)</b> करें और नया <code>/exec</code> लिंक यहाँ पेस्ट करें।</small>`;
      }
      showToast('Drive जाँच विफल — नीचे लाल बॉक्स में समाधान देखें।');
    }
    return { ok: false, error: errMsg };
  }
}

function buildFullDriveBackupPayloadStr() {
  return JSON.stringify({
    appVersion: 45,
    chamber: getActiveFirmEn(),
    advocate: getActiveAdvName(),
    exportedAt: new Date().toISOString(),
    tasks, feeLedger, expenseLedger, cashbook, customActs, localHolidays,
    chamberDirectory, clientPortfolios, trashBin, visitorLeads, feePromises,
    associates: isIndependentChamber() ? [] : associates,
    permanentAuditLog,
    landConfig: settings.landConfig,
    visibleModules: settings.visibleModules,
    settingsMeta: {
      vcAdvName: settings.vcAdvName, vcRole: settings.vcRole, vcPhone: settings.vcPhone,
      vcUpi: settings.vcUpi, vcAddr: settings.vcAddr, brandName: settings.brandName,
      fontFamily: settings.fontFamily, theme: settings.theme
    }
  });
}

async function triggerGoogleDriveBackupNow(silent = false, isClosing = false) {
  if (isSharedAssociateMode()) return false;
  const rawUrl = (settings.gdScriptUrl || '').trim();
  const diag = document.getElementById('gdDiagBox');
  if (!rawUrl) {
    if (!silent) {
      if (settings.gdFolderUrl) {
        exportBackup();
        window.open(settings.gdFolderUrl, '_blank');
        showToast('JSON बैकअप डाउनलोड हुआ और आपका Google Drive फ़ोल्डर खुल गया — फाइल अपलोड कर दें!');
      } else {
        openDataSafetyGuideModal();
        showToast('पहले अपना 1-मिनट Google Drive लिंक जोड़ें — गाइड खुल गया है!');
      }
    }
    return false;
  }

  const chk = validateGoogleDriveScriptUrl(rawUrl);
  if (!chk.ok) {
    if (!silent) {
      if (diag) { diag.style.display = 'block'; diag.innerHTML = `<b style="color:var(--danger);">${escapeHtml(chk.msg)}</b>`; }
      showToast(chk.msg);
    }
    return false;
  }
  const url = chk.url;
  const payload = buildFullDriveBackupPayloadStr();

  if (isClosing) {
    try {
      const byteLen = new Blob([payload]).size;
      if (byteLen <= 58000 && navigator.sendBeacon) {
        const ok = navigator.sendBeacon(url, new Blob([payload], { type: 'text/plain;charset=UTF-8' }));
        if (ok) {
          settings.lastDriveBackupAt = new Date().toISOString();
          _gdDirtySinceLastSync = false;
          storeSet('sarthi_v3_settings', settings);
          return true;
        }
      }
      const opts = { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: payload };
      if (byteLen <= 58000) opts.keepalive = true;
      fetch(url, opts).catch(() => {});
      settings.lastDriveBackupAt = new Date().toISOString();
      _gdDirtySinceLastSync = false;
      storeSet('sarthi_v3_settings', settings);
      return true;
    } catch (e) { return false; }
  }

  if (!silent && diag) { diag.style.display = 'block'; diag.innerHTML = '☁ पूरा चैंबर डेटा Google Drive में अपलोड व सत्यापित किया जा रहा है...'; }
  try {
    await fetchWithTimeout(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: payload }, 16000);
    await mirrorChamberToSafeVault(true);
    // Live verification via GET ?action=ping to CONFIRM file actually landed in Google Drive!
    let verifiedObj = null;
    try {
      await new Promise(r => setTimeout(r, 900));
      const vRes = await testGoogleDriveConnectionNow(true);
      if (vRes && vRes.ok && vRes.data) verifiedObj = vRes.data;
    } catch (e) {}

    settings.lastDriveBackupAt = (verifiedObj && verifiedObj.latestUpdated) ? verifiedObj.latestUpdated : new Date().toISOString();
    _gdDirtySinceLastSync = false;
    storeSet('sarthi_v3_settings', settings);
    renderDataSafetyHeartbeat();
    if (!silent) {
      const kbStr = ((new Blob([payload]).size) / 1024).toFixed(1) + ' KB';
      if (diag) {
        diag.style.display = 'block';
        diag.innerHTML = verifiedObj
          ? `<b style="color:var(--ok);">✔ Google Drive बैकअप 100% सत्यापित व सुरक्षित!</b><br>• समय: <b>${fmtStatsDateTimeExact(settings.lastDriveBackupAt)}</b> • आकार: <b>${kbStr}</b><br>• फ़ोल्डर: <code>ASR_Chamber_Backups / ASR_Chamber_Latest_Backup.json</code> (${verifiedObj.filesCount || 1} फाइलें)` + (verifiedObj.folderUrl ? `<br><a class="cite-link-pill" style="margin-top:6px;" href="${escapeHtml(verifiedObj.folderUrl)}" target="_blank" rel="noopener">📂 Google Drive में बैकअप देखें ↗</a>` : '')
          : `<b style="color:var(--ok);">✔ बैकअप Google Drive को भेजा गया (${kbStr})!</b> (${fmtStatsDateTimeExact(settings.lastDriveBackupAt)})<br><small>यदि पुराना स्क्रिप्ट लगा हो तो नए v45 स्क्रिप्ट से अपडेट करके "🧪 कनेक्शन लाइव जाँचें" से 100% पुष्टि करें।</small>`;
      }
      showToast(verifiedObj ? `☁ सत्यापित! पूरा डेटा (${kbStr}) Google Drive में सेव हो गया!` : '☁ बैकअप Google Drive को भेजा गया!');
    }
    return true;
  } catch (e) {
    if (!silent) {
      if (diag) diag.innerHTML = `<b style="color:var(--danger);">Drive बैकअप त्रुटि:</b> ${escapeHtml(e.message)} — सुरक्षित विकल्प के लिए नीचे "JSON Backup डाउनलोड" दबाएँ।`;
      showToast('Drive बैकअप त्रुटि — कृपया इंटरनेट या Web App लिंक जाँचें।');
    }
    return false;
  }
}

async function restoreFromGoogleDriveNow() {
  if (isSharedAssociateMode()) return;
  const rawUrl = (settings.gdScriptUrl || document.getElementById('gdScriptUrlInput')?.value || '').trim();
  const chk = validateGoogleDriveScriptUrl(rawUrl);
  if (!chk.ok) {
    openDataSafetyGuideModal();
    showToast(chk.msg);
    return;
  }
  if (!confirm('क्या आप Google Drive में सुरक्षित अंतिम बैकअप से अपना पूरा चैंबर डेटा रिस्टोर करना चाहते हैं?')) return;
  hapticTap(15);
  showToast('☁ Google Drive से आपका सुरक्षित बैकअप लाया जा रहा है...');
  try {
    const res = await fetchWithTimeout(chk.url + (chk.url.includes('?') ? '&' : '?') + 'action=restore&t=' + Date.now(), { redirect: 'follow' }, 18000);
    const txt = await res.text();
    if (/accounts\.google\.com|<html|<!doctype/i.test(txt)) {
      throw new Error('Google Drive Script पर "Anyone" अनुमति नहीं है। Apps Script Deploy में Who has access = Anyone करें।');
    }
    const obj = JSON.parse(txt);
    if (!obj || obj.ok === false || (!Array.isArray(obj.tasks) && !Array.isArray(obj.feeLedger))) {
      throw new Error(obj && obj.error ? obj.error : 'Google Drive पर वैध बैकअप फाइल नहीं मिली।');
    }
    if (Array.isArray(obj.tasks)) { tasks = obj.tasks; storeSet('sarthi_v3_tasks', tasks); }
    if (Array.isArray(obj.feeLedger)) { feeLedger = obj.feeLedger; storeSet('asr_v5_fees', feeLedger); }
    if (Array.isArray(obj.expenseLedger)) { expenseLedger = obj.expenseLedger; storeSet('asr_v5_expenses', expenseLedger); }
    if (Array.isArray(obj.cashbook)) { cashbook = obj.cashbook; storeSet('asr_v8_cashbook', cashbook); }
    if (Array.isArray(obj.customActs)) { customActs = obj.customActs; storeSet('asr_v5_custom_acts', customActs); }
    if (Array.isArray(obj.chamberDirectory)) { chamberDirectory = obj.chamberDirectory; storeSet('asr_v7_directory', chamberDirectory); }
    if (obj.localHolidays) { localHolidays = obj.localHolidays; storeSet('asr_v5_local_holidays', localHolidays); }
    if (obj.clientPortfolios) { clientPortfolios = obj.clientPortfolios; storeSet('asr_v18_portfolios', clientPortfolios); }
    if (Array.isArray(obj.trashBin)) { trashBin = obj.trashBin; storeSet('asr_v25_trash', trashBin); }
    if (Array.isArray(obj.visitorLeads)) { visitorLeads = obj.visitorLeads; storeSet('asr_v41_leads', visitorLeads); }
    if (Array.isArray(obj.feePromises)) { feePromises = obj.feePromises; storeSet('asr_v43_promises', feePromises); }
    if (Array.isArray(obj.deletedStatsIds)) { obj.deletedStatsIds.forEach(x => deletedStatsIds.add(x)); storeSet('asr_v50_deleted_stats', [...deletedStatsIds]); }
    if (Array.isArray(obj.permanentAuditLog)) { mergePermanentAuditLogs(obj.permanentAuditLog); }
    if (!isIndependentChamber() && Array.isArray(obj.associates)) { associates = obj.associates; storeSet('asr_v27_associates', associates); }
    if (obj.landConfig) settings.landConfig = { ...settings.landConfig, ...obj.landConfig };
    if (obj.visibleModules) settings.visibleModules = { ...settings.visibleModules, ...obj.visibleModules };
    if (obj.settingsMeta) {
      ['vcAdvName','vcRole','vcPhone','vcUpi','vcAddr','brandName','fontFamily','theme'].forEach(k => { if (obj.settingsMeta[k]) settings[k] = obj.settingsMeta[k]; });
    }
    storeSet('sarthi_v3_settings', settings);
    await mirrorChamberToSafeVault(true);
    applyTheme(); applyAppFont(); applyHomeModuleVisibility(); refreshClientDropdowns(); renderDashboard(); renderDemandAndQueues(); renderDiary(); renderAccountsAll(); updateAssocCountBadge();
    syncRemindersToSW();
    showToast(`✔ Google Drive से पूरा चैंबर डेटा (${tasks.length} केस, ${feeLedger.length} फीस) सफलतापूर्वक रिस्टोर हो गया!`);
  } catch (e) {
    const diag = document.getElementById('gdDiagBox');
    if (diag) { diag.style.display = 'block'; diag.innerHTML = `<b style="color:var(--danger);">रिस्टोर त्रुटि:</b> ${escapeHtml(e.message)}`; }
    showToast('Drive रिस्टोर त्रुटि: ' + e.message);
  }
}

async function verifyAndSyncSafeVaultNow() {
  hapticTap(12);
  const ok = await mirrorChamberToSafeVault(true);
  const rec = await dbGet('reminders_sync', getSafeVaultMirrorKey());
  const snap = rec && rec.value ? rec.value : null;
  if (ok && snap) {
    const cnt = Array.isArray(snap.tasks) ? snap.tasks.length : tasks.length;
    showToast(`✔ लोकल सेफ़्टी वॉल्ट लाइव सत्यापित: ${cnt} केस + ${feeLedger.length} फीस सुरक्षित (${fmtShortStamp(snap.savedAt)})`);
  } else {
    showToast('⚠ सेफ़्टी वॉल्ट जाँच में समस्या — कृपया ब्राउज़र स्टोरेज अनुमति जाँचें।');
  }
  renderDataSafetyHeartbeat();
}

async function renderDataSafetyHeartbeat() {
  const bar = document.getElementById('dataSafetyHeartbeatBar');
  const cEl = document.getElementById('hbLayerCloud');
  const vEl = document.getElementById('hbLayerVault');
  const jEl = document.getElementById('hbLayerJson');
  const gdBadge = document.getElementById('gdStatusBadge');
  if (!bar) return;

  const hasGd = Boolean((settings.gdScriptUrl || '').trim());
  const hasGh = isCloudConfigured();
  if (cEl) {
    cEl.textContent = hasGd
      ? (settings.lastDriveBackupAt ? `✔ Drive: ${fmtShortStamp(settings.lastDriveBackupAt)}` : '✔ Drive जुड़ा है')
      : (hasGh ? '✔ Cloud Sync चालू' : '⚠ Drive जोड़ें (1-Min)');
  }
  if (vEl) {
    vEl.textContent = _persistentStorageGranted === false ? '✔ IndexedDB मिरर चालू' : '✔ ऑटो-मिरर सुरक्षित';
  }
  if (jEl) {
    jEl.textContent = settings.lastJsonBackupAt ? `✔ ${fmtShortStamp(settings.lastJsonBackupAt)}` : '⬇ टैप कर सेव करें';
  }
  bar.classList.toggle('warn', !hasGd && !hasGh);
  if (gdBadge) {
    gdBadge.textContent = hasGd ? 'Drive Auto-Backup ✔' : 'सेटअप बाकी';
    gdBadge.className = 'pill-tag ' + (hasGd ? 'saved' : 'red');
  }
}

async function openDataSafetyGuideModal() {
  hapticTap(10);
  const box = document.getElementById('dataSafetyLiveStatus');
  if (box) {
    const hasGd = Boolean((settings.gdScriptUrl || '').trim());
    box.innerHTML = `<b>वर्तमान चैंबर डेटा:</b> ${tasks.length} मुकदमे • ${feeLedger.length} फीस खाते • ${expenseLedger.length} एक्सपेंस • ${cashbook.length} कैशबुक • ${feePromises.length} बकाया आश्वासन • ${visitorLeads.length} लीड्स<br>`
      + `• <b>Google Drive ऑटो-बैकअप:</b> ${hasGd ? `<span style="color:var(--ok);">सक्रिय ✔</span> (${settings.lastDriveBackupAt ? fmtStatsDateTimeExact(settings.lastDriveBackupAt) : 'तैयार'})` : '<span style="color:var(--danger);">अभी नहीं जुड़ा — नीचे 4 आसान स्टेप से 1 मिनट में जोड़ें</span>'}`
      + (settings.gdFolderUrl ? `<br><a class="cite-link-pill" style="margin-top:6px;" href="${escapeHtml(settings.gdFolderUrl)}" target="_blank" rel="noopener">📂 Google Drive बैकअप फ़ोल्डर खोलें ↗</a>` : '');
  }
  openModal('dataSafetyGuideModal');
}

// AUTO-BACKUP TO GOOGLE DRIVE & SAFE VAULT ON APP CLOSE / MINIMIZE
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !isSharedAssociateMode()) {
    mirrorChamberToSafeVault(true);
    if ((settings.gdScriptUrl || '').trim() && (_gdDirtySinceLastSync || !settings.lastDriveBackupAt)) {
      triggerGoogleDriveBackupNow(true, true);
    }
  }
});
window.addEventListener('pagehide', () => {
  if (!isSharedAssociateMode()) {
    mirrorChamberToSafeVault(true);
    if ((settings.gdScriptUrl || '').trim()) triggerGoogleDriveBackupNow(true, true);
  }
});

// -------------------- 24D. INCOMPLETE FILE & MISSING DETAILS SCANNER --------------------
async function renderIncompleteFileScanner(showToastOnClean = false) {
  const box = document.getElementById('incompleteFileScannerList');
  const badge = document.getElementById('incScanCountBadge');
  if (!box) return;

  const activeCourt = tasks.filter(t => t.type === 'court' && t.status === 'pending');
  let docsByCase = new Set();
  try {
    const allDocs = await dbGetAll('case_docs');
    docsByCase = new Set(allDocs.map(d => Number(d.caseId)));
  } catch (e) {}

  const incomplete = [];
  for (const c of activeCourt) {
    const missing = [];
    if (!String(c.caseNo || '').trim()) missing.push('CNR / केस नं.');
    if (!String(c.crimeNo || '').trim()) missing.push('FIR / अपराध सं.');
    if (!String(c.policeStation || '').trim()) missing.push('थाना');
    if (!docsByCase.has(Number(c.id))) missing.push('चार्जशीट / फाइल प्रति');
    const hasPhone = Boolean(cleanPhone(c.phone)) || (Array.isArray(c.coPartyContacts) && c.coPartyContacts.some(p => cleanPhone(p.phone)));
    if (!hasPhone) missing.push('मुवक्किल WhatsApp');
    if (missing.length) incomplete.push({ c, missing });
  }

  if (badge) {
    badge.textContent = incomplete.length ? `${incomplete.length} अधूरी` : '✔ सब पूर्ण';
    badge.className = 'pill-tag ' + (incomplete.length ? 'red' : 'saved');
  }
  if (!activeCourt.length) {
    if (badge) { badge.textContent = '0 सक्रिय केस'; badge.className = 'pill-tag'; }
    box.innerHTML = `<div class="alert-box alert-blue" style="margin:0; padding:10px 12px; font-size:0.84rem;"><b>अभी कोई सक्रिय कोर्ट केस दर्ज नहीं है।</b> ऊपर <b>+ Add Case</b> से पहला मुकदमा जोड़ते ही स्कैनर अपने आप अधूरे विवरण पकड़ लेगा।</div>`;
    if (showToastOnClean) showToast('अभी कोई सक्रिय केस दर्ज नहीं है।');
    return;
  }
  if (!incomplete.length) {
    box.innerHTML = `<div class="alert-box alert-green" style="margin:0; padding:10px 12px; font-size:0.84rem;"><b>✔ शानदार!</b> आपकी सभी ${activeCourt.length} सक्रिय फाइलों में CNR, FIR, दस्तावेज़ व WhatsApp विवरण पूर्ण हैं।</div>`;
    if (showToastOnClean) showToast('✔ सभी फाइलें पूर्ण हैं — कोई विवरण अधूरा नहीं!');
    return;
  }

  const limit = _incScannerShowAll ? incomplete.length : 4;
  const rowsHtml = incomplete.slice(0, limit).map(({ c, missing }) => `
    <div class="inc-file-row">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div style="min-width:0; flex:1;">
          <div style="font-weight:800; font-size:0.89rem; color:var(--text-strong); cursor:pointer;" onclick="focusSingleCaseInDiary(${c.id})">${escapeHtml(c.title)}</div>
          <div style="margin-top:4px;">${missing.map(m => `<span class="inc-missing-chip">✖ ${escapeHtml(m)}</span>`).join('')}</div>
        </div>
        <div style="display:flex; gap:5px; flex-shrink:0;">
          ${hasPerm('act_edit_case') ? `<button type="button" class="btn btn-primary btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.73rem;" onclick="openEditTaskModal(${c.id})">Edit</button>` : ''}
          ${hasPerm('view_files_notes') ? `<button type="button" class="btn btn-soft btn-sm" style="min-height:28px; padding:3px 8px; font-size:0.73rem;" onclick="openCaseDocsModal(${c.id})">📁</button>` : ''}
        </div>
      </div>
    </div>`).join('');

  const moreBtn = incomplete.length > 4
    ? `<button type="button" class="btn btn-soft btn-full btn-sm" style="margin-top:4px;" onclick="_incScannerShowAll = !_incScannerShowAll; renderIncompleteFileScanner(false);">${_incScannerShowAll ? 'कम दिखाएँ ▲' : `सभी ${incomplete.length} अधूरी फाइलें देखें ▾`}</button>`
    : '';
  box.innerHTML = rowsHtml + moreBtn;
  if (showToastOnClean) showToast(`🔍 स्कैन पूर्ण: ${incomplete.length} फाइलों में अधूरे विवरण मिले!`);
}

// ==================== v46 CA-GRADE CHAMBER ACCOUNTING ENGINE (DAILY / WEEKLY / MONTHLY / MONTH-BY-MONTH / INDIAN FY) ====================
function formatEntryDateDayTime(isoDate, recordedAtIso, fallbackId = 0) {
  const dayStr = isoDate ? niceHindiFullDate(isoDate) : '-';
  let timeStr = '';
  if (recordedAtIso) {
    try {
      const d = new Date(recordedAtIso);
      if (!isNaN(d.getTime())) {
        const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
        timeStr = `${h % 12 || 12}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
      }
    } catch (e) {}
  } else if (fallbackId && Number(fallbackId) > 1500000000000) {
    try {
      const d = new Date(Number(fallbackId));
      if (!isNaN(d.getTime()) && formatDateObj(d) === isoDate) {
        const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
        timeStr = `${h % 12 || 12}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
      }
    } catch (e) {}
  }
  return timeStr ? `${dayStr} • 🕒 ${timeStr}` : dayStr;
}

// SINGLE SOURCE OF TRUTH LEDGER STREAM (KHARCHA PRAPTI = TRUE DAILY INCOME!)
function getAllChamberCashEntries() {
  const rows = [];
  // 1. All Client Expense Received (खर्चा प्राप्ति — ग्रामीण चैंबर की मुख्य दैनिक आय!)
  for (const e of (expenseLedger || [])) {
    if (!e) continue;
    const amt = parseMoneyAmount(e.amount);
    if (amt <= 0) continue;
    const isPaid = (e.status || 'paid') === 'paid';
    const dt = e.date || todayStr(0);
    const who = e.client === 'Miscellaneous' ? `Miscellaneous${e.miscDetail ? ' — ' + e.miscDetail : ''}` : (e.client || 'पक्षकार');
    rows.push({
      bucket: isPaid ? 'expense_rec' : 'expense_due',
      isIncome: isPaid,
      kind: 'expense_rec',
      id: e.id,
      payIdx: -1,
      caseId: e.caseId || null,
      date: dt,
      recordedAt: e.recordedAt || '',
      sortKey: (dt || '0000-00-00') + 'T' + (e.recordedAt ? e.recordedAt.slice(11, 19) : '12:00:00'),
      title: who,
      detail: `${e.head || 'खर्चा प्राप्ति'}${isPaid ? '' : ' (बकाया ⏳)'}`,
      mode: e.mode || 'Cash',
      amount: amt,
      status: e.status || 'paid',
      badge: isPaid ? '🧾 खर्चा प्राप्ति (आय)' : '⏳ खर्चा बकाया'
    });
  }

  // 2. All Professional Fee Receipts (itemized per payment installment!)
  for (const f of (feeLedger || [])) {
    if (!f) continue;
    const clientLbl = f.client === 'Miscellaneous' ? `Miscellaneous${f.miscDetail ? ' — ' + f.miscDetail : ''}` : (f.client || 'Client');
    if (Array.isArray(f.payments) && f.payments.length) {
      f.payments.forEach((p, idx) => {
        if (!p) return;
        const amt = parseMoneyAmount(p.amt);
        if (amt <= 0) return;
        const dt = p.date || f.date || todayStr(0);
        rows.push({
          bucket: 'fee',
          isIncome: true,
          kind: 'fee',
          id: f.id,
          payIdx: idx,
          caseId: f.caseId || null,
          date: dt,
          recordedAt: p.recordedAt || '',
          sortKey: (dt || '0000-00-00') + 'T' + (p.recordedAt ? p.recordedAt.slice(11, 19) : '12:00:00'),
          title: clientLbl,
          detail: p.note || f.note || 'मुकदमा फीस प्राप्ति',
          mode: p.mode || f.mode || 'Cash',
          amount: amt,
          badge: '💵 मुकदमा फीस'
        });
      });
    } else {
      const amt = parseMoneyAmount(f.receivedFee);
      if (amt > 0) {
        const dt = f.date || todayStr(0);
        rows.push({
          bucket: 'fee',
          isIncome: true,
          kind: 'fee',
          id: f.id,
          payIdx: -1,
          caseId: f.caseId || null,
          date: dt,
          recordedAt: f.recordedAt || '',
          sortKey: (dt || '0000-00-00') + 'T12:00:00',
          title: clientLbl,
          detail: f.note || 'मुकदमा फीस प्राप्ति',
          mode: f.mode || 'Cash',
          amount: amt,
          badge: '💵 मुकदमा फीस'
        });
      }
    }
  }

  // 3. All Cashbook Entries (Other Income vs Actual Chamber/Office Outflow!)
  for (const c of (cashbook || [])) {
    if (!c) continue;
    const amt = parseMoneyAmount(c.amount);
    if (amt <= 0) continue;
    const isIn = c.type === 'in';
    const dt = c.date || todayStr(0);
    rows.push({
      bucket: isIn ? 'cb_in' : 'out',
      isIncome: isIn,
      kind: isIn ? 'cb_in' : 'cb_out',
      id: c.id,
      payIdx: -1,
      caseId: c.caseId || null,
      date: dt,
      recordedAt: c.recordedAt || '',
      sortKey: (dt || '0000-00-00') + 'T' + (c.recordedAt ? c.recordedAt.slice(11, 19) : '12:00:00'),
      title: c.caseTitle || c.title || (isIn ? 'अन्य आय' : 'दफ़्तर व्यय'),
      detail: c.caseTitle ? (c.title || '') : (c.client || ''),
      mode: /upi/i.test(c.title || '') ? 'UPI' : 'Cash',
      amount: amt,
      badge: isIn ? '💰 अन्य आय' : '💸 दफ़्तर/आज का व्यय'
    });
  }

  rows.sort((a, b) => (b.sortKey || '').localeCompare(a.sortKey || '') || Number(b.id || 0) - Number(a.id || 0));
  return rows;
}

function summarizeCashEntries(list) {
  let kharchaIn = 0, feeIn = 0, otherIn = 0, outflow = 0, kharchaDue = 0;
  for (const r of list) {
    if (r.bucket === 'expense_rec') kharchaIn += r.amount;
    else if (r.bucket === 'fee') feeIn += r.amount;
    else if (r.bucket === 'cb_in') otherIn += r.amount;
    else if (r.bucket === 'out') outflow += r.amount;
    else if (r.bucket === 'expense_due') kharchaDue += r.amount;
  }
  const r2 = (v) => Math.round(v * 100) / 100;
  kharchaIn = r2(kharchaIn); feeIn = r2(feeIn); otherIn = r2(otherIn); outflow = r2(outflow); kharchaDue = r2(kharchaDue);
  const totalIncome = r2(kharchaIn + feeIn + otherIn);
  const netCash = r2(totalIncome - outflow);
  return { kharchaIn, feeIn, otherIn, totalIncome, outflow, netCash, kharchaDue, count: list.length };
}

function getIndianFyForDate(isoDate) {
  const d = parseLocalDate(isoDate || todayStr(0));
  const y = d.getFullYear(), m = d.getMonth() + 1;
  return m >= 4 ? y : (y - 1);
}

function formatMonthLabelHi(ym) {
  if (!ym || !ym.includes('-')) return ym || '-';
  const [y, m] = ym.split('-').map(Number);
  return `${HI_MONTHS_APP[(m || 1) - 1] || ''} ${y}`;
}

function getCaPeriodBounds() {
  const t0 = todayStr(0);
  if (_caPeriod === 'today') {
    return { start: t0, end: t0, label: `आज (${niceHindiFullDate(t0)})` };
  }
  if (_caPeriod === 'week') {
    const s7 = todayStr(-6);
    return { start: s7, end: t0, label: `पिछले 7 दिन (${niceDate(s7)} – ${niceDate(t0)})` };
  }
  if (_caPeriod === 'month') {
    const ym = (document.getElementById('caMonthInput')?.value || t0.slice(0, 7));
    const [y, m] = ym.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    return { start: `${ym}-01`, end: `${ym}-${String(lastDay).padStart(2, '0')}`, label: `मासिक खाता — ${formatMonthLabelHi(ym)}` };
  }
  if (_caPeriod === 'fy') {
    const fyStartYr = Number(document.getElementById('caFySelect')?.value || getIndianFyForDate(t0));
    return { start: `${fyStartYr}-04-01`, end: `${fyStartYr + 1}-03-31`, label: `वित्तीय वर्ष FY ${fyStartYr}-${String(fyStartYr + 1).slice(-2)} (1 अप्रैल ${fyStartYr} – 31 मार्च ${fyStartYr + 1})`, fyStartYr };
  }
  if (_caPeriod === 'monthly_table') {
    return { start: '0000-01-01', end: '9999-12-31', label: 'माह-वार संपूर्ण चैंबर आय-व्यय रजिस्टर (हर महीने का अलग हिसाब)' };
  }
  return { start: '0000-01-01', end: '9999-12-31', label: 'संपूर्ण चैंबर खाता (All Time Ledger)' };
}

function setCaPeriod(p) {
  hapticTap(7);
  _caPeriod = ['today', 'week', 'month', 'monthly_table', 'fy', 'all'].includes(p) ? p : 'today';
  renderCaAccountsDashboard();
}

function populateCaPeriodSelectors(allEntries) {
  const mInp = document.getElementById('caMonthInput');
  if (mInp && !mInp.value) mInp.value = todayStr(0).slice(0, 7);

  const fySel = document.getElementById('caFySelect');
  if (fySel) {
    const curFy = getIndianFyForDate(todayStr(0));
    const fySet = new Set([curFy, curFy - 1]);
    for (const r of allEntries) {
      if (r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) fySet.add(getIndianFyForDate(r.date));
    }
    const prev = fySel.value;
    const sortedFys = [...fySet].sort((a, b) => b - a);
    fySel.innerHTML = sortedFys.map(y => `<option value="${y}">FY ${y}-${String(y + 1).slice(-2)} (अप्रैल ${y} – मार्च ${y + 1})</option>`).join('');
    fySel.value = (prev && fySet.has(Number(prev))) ? prev : String(curFy);
  }
}

function openCaMonthDrilldown(ym) {
  if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return;
  const [y, m] = ym.split('-').map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  openChamberCashDetailModal('all', `${ym}-01`, `${ym}-${String(lastDay).padStart(2, '0')}`, `माह-वार विवरण: ${formatMonthLabelHi(ym)}`);
}

function openCaPeriodLedger(filter = 'all') {
  const b = getCaPeriodBounds();
  if (_caPeriod === 'all' || _caPeriod === 'monthly_table') {
    openChamberCashDetailModal(filter, '', '', '');
  } else {
    openChamberCashDetailModal(filter, b.start, b.end, b.label);
  }
}

function renderCaAccountsDashboard() {
  const card = document.getElementById('caAccountsDashCard'); if (!card) return;
  const all = getAllChamberCashEntries();
  populateCaPeriodSelectors(all);

  // Highlight active period button
  document.querySelectorAll('#caPeriodBar .ca-period-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-p') === _caPeriod));

  const pickerRow = document.getElementById('caPeriodPickerRow');
  const mWrap = document.getElementById('caMonthPickerWrap');
  const fyWrap = document.getElementById('caFyPickerWrap');
  if (pickerRow) pickerRow.style.display = (_caPeriod === 'month' || _caPeriod === 'fy') ? 'flex' : 'none';
  if (mWrap) mWrap.style.display = _caPeriod === 'month' ? 'block' : 'none';
  if (fyWrap) fyWrap.style.display = _caPeriod === 'fy' ? 'block' : 'none';

  const b = getCaPeriodBounds();
  const subEl = document.getElementById('caPeriodSubtitle');
  if (subEl) subEl.textContent = b.label;

  const periodRows = all.filter(r => r.date >= b.start && r.date <= b.end);
  const s = summarizeCashEntries(periodRows);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('caValTotalIncome', `₹${s.totalIncome.toLocaleString('en-IN')}`);
  setTxt('caSubTotalIncome', `खर्चा ₹${s.kharchaIn.toLocaleString('en-IN')} + फीस ₹${s.feeIn.toLocaleString('en-IN')} + अन्य ₹${s.otherIn.toLocaleString('en-IN')}`);
  setTxt('caValKharchaIn', `₹${s.kharchaIn.toLocaleString('en-IN')}`);
  setTxt('caSubKharchaIn', s.kharchaDue > 0 ? `प्राप्त (अन्य बकाया: ₹${s.kharchaDue.toLocaleString('en-IN')})` : `मुख्य दैनिक चैंबर आय`);
  setTxt('caValOutflow', `₹${s.outflow.toLocaleString('en-IN')}`);
  setTxt('caSubOutflow', `चैंबर / दफ़्तर से खर्च हुआ`);
  const netEl = document.getElementById('caValNetCash');
  if (netEl) {
    netEl.textContent = `${s.netCash < 0 ? '−' : ''}₹${Math.abs(s.netCash).toLocaleString('en-IN')}`;
    netEl.style.color = s.netCash < 0 ? 'var(--danger)' : '#6D28D9';
  }
  setTxt('caSubNetCash', `कुल ${s.count} प्रविष्टियाँ (टैप कर खाता देखें)`);

  // Render Month-by-Month CA Register in 'monthly_table' OR 'fy' mode!
  const regBox = document.getElementById('caMonthlyRegisterBox');
  if (!regBox) return;
  if (_caPeriod !== 'monthly_table' && _caPeriod !== 'fy') {
    regBox.style.display = 'none';
    regBox.innerHTML = '';
    return;
  }

  let monthsOrder = [];
  if (_caPeriod === 'fy') {
    const fyY = b.fyStartYr || getIndianFyForDate(todayStr(0));
    for (let m = 4; m <= 12; m++) monthsOrder.push(`${fyY}-${String(m).padStart(2, '0')}`);
    for (let m = 1; m <= 3; m++) monthsOrder.push(`${fyY + 1}-${String(m).padStart(2, '0')}`);
  } else {
    const mSet = new Set([todayStr(0).slice(0, 7)]);
    for (const r of all) {
      if (r.date && /^\d{4}-\d{2}/.test(r.date)) mSet.add(r.date.slice(0, 7));
    }
    monthsOrder = [...mSet].sort((a, b2) => b2.localeCompare(a));
  }

  const curYm = todayStr(0).slice(0, 7);
  const trs = monthsOrder.map(ym => {
    const mRows = periodRows.filter(r => (r.date || '').startsWith(ym));
    const ms = summarizeCashEntries(mRows);
    const isCur = ym === curYm;
    return `<tr class="ca-m-row ${isCur ? 'ca-m-cur' : ''}" onclick="openCaMonthDrilldown('${ym}')">
      <td><b>${escapeHtml(formatMonthLabelHi(ym))}</b>${isCur ? ' <span style="color:var(--ok); font-size:0.68rem;">●</span>' : ''}</td>
      <td style="color:var(--primary);">₹${ms.kharchaIn.toLocaleString('en-IN')}</td>
      <td>₹${ms.feeIn.toLocaleString('en-IN')}</td>
      <td>₹${ms.otherIn.toLocaleString('en-IN')}</td>
      <td style="color:var(--ok); font-weight:800;">₹${ms.totalIncome.toLocaleString('en-IN')}</td>
      <td style="color:var(--danger);">₹${ms.outflow.toLocaleString('en-IN')}</td>
      <td style="color:${ms.netCash < 0 ? 'var(--danger)' : '#6D28D9'}; font-weight:900;">${ms.netCash < 0 ? '−' : ''}₹${Math.abs(ms.netCash).toLocaleString('en-IN')}</td>
    </tr>`;
  }).join('');

  regBox.style.display = 'block';
  regBox.innerHTML = `<div style="font-size:0.75rem; font-weight:800; color:var(--primary); margin-bottom:5px;">📊 ${_caPeriod === 'fy' ? `वित्तीय वर्ष (${b.fyStartYr}-${String(b.fyStartYr + 1).slice(-2)}) का 12-माही CA विवरण` : 'माह-वार संपूर्ण विवरण'} (किसी भी महीने पर टैप करें → उस माह का पूरा खाता खुलेगा):</div>
    <div class="ca-month-table-wrap"><table class="ca-month-table">
      <thead><tr><th>माह</th><th>खर्चा प्राप्ति</th><th>फीस</th><th>अन्य</th><th>कुल आय</th><th>व्यय</th><th>शुद्ध बचत</th></tr></thead>
      <tbody>
        ${trs}
        <tr class="ca-m-total">
          <td>कुल योग</td>
          <td>₹${s.kharchaIn.toLocaleString('en-IN')}</td>
          <td>₹${s.feeIn.toLocaleString('en-IN')}</td>
          <td>₹${s.otherIn.toLocaleString('en-IN')}</td>
          <td style="color:var(--ok);">₹${s.totalIncome.toLocaleString('en-IN')}</td>
          <td style="color:var(--danger);">₹${s.outflow.toLocaleString('en-IN')}</td>
          <td style="color:${s.netCash < 0 ? 'var(--danger)' : '#6D28D9'};">${s.netCash < 0 ? '−' : ''}₹${Math.abs(s.netCash).toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table></div>`;
}

function exportCaPeriodCSV() {
  const b = getCaPeriodBounds();
  const rows = getAllChamberCashEntries().filter(r => r.date >= b.start && r.date <= b.end);
  if (!rows.length) { showToast('इस अवधि में डाउनलोड करने के लिए कोई रिकॉर्ड नहीं है।'); return; }
  const s = summarizeCashEntries(rows);
  const escCsv = (v) => '"' + String(v || '').replace(/"/g, '""') + '"';
  const lines = [
    ['Date_Day_Time', 'Category', 'Title_Case', 'Detail', 'Mode', 'Income_INR', 'Outflow_INR'].join(',')
  ];
  rows.forEach(r => {
    lines.push([
      escCsv(formatEntryDateDayTime(r.date, r.recordedAt, r.id)),
      escCsv(r.badge), escCsv(r.title), escCsv(r.detail), escCsv(r.mode),
      r.isIncome ? r.amount : 0,
      r.bucket === 'out' ? r.amount : 0
    ].join(','));
  });
  lines.push(['TOTAL', escCsv(b.label), '', '', '', s.totalIncome, s.outflow].join(','));
  lines.push(['NET_CASH', 'Total Income - Total Outflow', '', '', '', s.netCash, ''].join(','));
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ASR_CA_Accounts_${_caPeriod}_${todayStr(0)}.csv`; a.click();
  showToast(`✔ ${rows.length} CA अकाउंट्स रिकॉर्ड CSV में डाउनलोड हो गए!`);
}

function buildChamberCashRowHtml(r) {
  const cls = r.bucket === 'out' ? 'out' : (r.bucket === 'expense_rec' ? 'exp_rec' : 'inc');
  const sign = r.bucket === 'out' ? '−' : (r.bucket === 'expense_due' ? '' : '+');
  const clr = r.bucket === 'out' ? 'var(--danger)' : (r.bucket === 'expense_rec' ? 'var(--primary)' : (r.bucket === 'expense_due' ? 'var(--accent)' : 'var(--ok)'));
  const dtFull = formatEntryDateDayTime(r.date, r.recordedAt, r.id);
  const canEdit = (r.kind === 'fee' && hasPerm('act_edit_fee')) || (r.kind === 'expense_rec' && hasPerm('act_manage_expense')) || ((r.kind === 'cb_in' || r.kind === 'cb_out') && hasPerm('act_manage_cashbook'));
  const caseJump = r.caseId ? `onclick="closeModal('chamberCashDetailModal'); focusSingleCaseInDiary(${r.caseId})" style="cursor:pointer; text-decoration:underline;"` : '';
  return `<div class="ccd-row ${cls}">
    <div style="flex:1; min-width:0;">
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:2px;">
        <span class="pill-tag" style="font-size:0.69rem; padding:2px 7px;">${r.badge}</span>
        <b ${caseJump}>${escapeHtml(r.title)}</b>
      </div>
      ${r.detail ? `<div style="font-size:0.78rem; color:var(--text); margin-bottom:2px;">${escapeHtml(r.detail)} • <small style="color:var(--muted);">${escapeHtml(r.mode || 'Cash')}</small></div>` : ''}
      <div style="font-size:0.74rem; font-weight:800; color:var(--muted);">📅 ${escapeHtml(dtFull)}</div>
    </div>
    <div class="v43-entry-actions" style="flex-direction:column; align-items:flex-end; gap:4px;">
      <b style="color:${clr}; font-size:0.94rem;">${sign}₹${r.amount.toLocaleString('en-IN')}</b>
      ${canEdit ? `<div style="display:flex; gap:4px;"><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('${r.kind}', ${r.id}, ${r.payIdx})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('${r.kind}', ${r.id}, ${r.payIdx})">🗑</button></div>` : ''}
    </div>
  </div>`;
}

function openChamberCashDetailModal(initialFilter = 'all', startIso = '', endIso = '', periodLabel = '') {
  if (!(hasPerm('view_fees') || hasPerm('view_expenses') || hasPerm('view_cashbook'))) { requirePerm('view_fees'); return; }
  hapticTap(10);
  _ccdFilter = initialFilter || 'all';
  _ccdPeriodStart = startIso || '';
  _ccdPeriodEnd = endIso || '';
  _ccdPeriodLabel = periodLabel || '';
  const sEl = document.getElementById('ccdSearchInput'); if (sEl) sEl.value = '';
  const dEl = document.getElementById('ccdDateFilter'); if (dEl) dEl.value = '';
  setCcdFilter(_ccdFilter);
  openModal('chamberCashDetailModal');
}

function clearCcdPeriodRange() {
  _ccdPeriodStart = ''; _ccdPeriodEnd = ''; _ccdPeriodLabel = '';
  renderChamberCashDetailBody();
}

function setCcdFilter(f) {
  _ccdFilter = f || 'all';
  document.querySelectorAll('#ccdFilterChips .chip').forEach(c => c.classList.toggle('active-filter', c.getAttribute('data-f') === _ccdFilter));
  renderChamberCashDetailBody();
}

function renderChamberCashDetailBody() {
  const all = getAllChamberCashEntries();
  const q = cleanSearchTokenStr(document.getElementById('ccdSearchInput')?.value || '');
  const dtF = (document.getElementById('ccdDateFilter')?.value || '').trim();
  const toks = q ? q.split(' ').filter(Boolean) : [];

  const pBan = document.getElementById('ccdPeriodBanner');
  const pTxt = document.getElementById('ccdPeriodText');
  if (pBan && pTxt) {
    if (_ccdPeriodStart && _ccdPeriodEnd) {
      pBan.style.display = 'flex';
      pTxt.textContent = `📅 अवधि: ${_ccdPeriodLabel || (_ccdPeriodStart + ' → ' + _ccdPeriodEnd)}`;
    } else {
      pBan.style.display = 'none';
    }
  }

  const filtered = all.filter(r => {
    if (_ccdPeriodStart && r.date < _ccdPeriodStart) return false;
    if (_ccdPeriodEnd && r.date > _ccdPeriodEnd) return false;
    if (_ccdFilter === 'income' && !r.isIncome) return false;
    if (_ccdFilter === 'fee' && r.bucket !== 'fee') return false;
    if (_ccdFilter === 'expense_rec' && !(r.bucket === 'expense_rec' || r.bucket === 'expense_due')) return false;
    if (_ccdFilter === 'out' && r.bucket !== 'out') return false;
    if (dtF && r.date !== dtF) return false;
    if (toks.length) {
      const hay = cleanSearchTokenStr(`${r.title} ${r.detail} ${r.badge} ${r.mode} ${r.date} ${niceHindiFullDate(r.date)}`);
      if (!toks.every(tk => hay.includes(tk))) return false;
    }
    return true;
  });

  const s = summarizeCashEntries(filtered);
  const kpiEl = document.getElementById('ccdSummaryKpis');
  if (kpiEl) {
    kpiEl.innerHTML = `
      <div class="stat-mini-box"><span>कुल आय (खर्चा ₹${s.kharchaIn.toLocaleString('en-IN')} + फीस ₹${s.feeIn.toLocaleString('en-IN')} + अन्य ₹${s.otherIn.toLocaleString('en-IN')})</span><b style="color:var(--ok); font-size:1.1rem;">₹${s.totalIncome.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>शुद्ध बचत (व्यय ₹${s.outflow.toLocaleString('en-IN')} घटाकर)</span><b style="color:${s.netCash < 0 ? 'var(--danger)' : '#6D28D9'}; font-size:1.1rem;">${s.netCash < 0 ? '−' : ''}₹${Math.abs(s.netCash).toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>खर्चा प्राप्ति (दैनिक आय)</span><b style="color:var(--primary); font-size:1.05rem;">₹${s.kharchaIn.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>कुल व्यय (दफ़्तर/केस खर्चा)</span><b style="color:var(--danger); font-size:1.05rem;">₹${s.outflow.toLocaleString('en-IN')}</b></div>`;
  }

  const listEl = document.getElementById('ccdEntriesList');
  if (listEl) {
    listEl.innerHTML = filtered.length
      ? filtered.map(r => buildChamberCashRowHtml(r)).join('')
      : '<p class="sub-note" style="text-align:center; padding:16px 0;">इस फ़िल्टर / अवधि में कोई लेन-देन नहीं मिला।</p>';
  }
}

function exportChamberCashCSV() {
  const all = getAllChamberCashEntries().filter(r => (!_ccdPeriodStart || r.date >= _ccdPeriodStart) && (!_ccdPeriodEnd || r.date <= _ccdPeriodEnd));
  if (!all.length) { showToast('डाउनलोड करने के लिए कोई रिकॉर्ड नहीं है।'); return; }
  const escCsv = (v) => '"' + String(v || '').replace(/"/g, '""') + '"';
  const rows = [['Date_Day_Time', 'Category', 'Title_Case', 'Detail', 'Mode', 'Income_INR', 'Outflow_INR'].join(',')];
  all.forEach(r => {
    rows.push([escCsv(formatEntryDateDayTime(r.date, r.recordedAt, r.id)), escCsv(r.badge), escCsv(r.title), escCsv(r.detail), escCsv(r.mode), r.isIncome ? r.amount : 0, r.bucket === 'out' ? r.amount : 0].join(','));
  });
  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ASR_Chamber_Cash_Ledger_${todayStr(0)}.csv`; a.click();
  showToast(`✔ ${all.length} वित्तीय रिकॉर्ड CSV में डाउनलोड हो गए!`);
}

// ==================== v46 UNIVERSAL QUICK-JUMP NAVIGATOR & HOME MODULE CUSTOMIZER ====================
const HOME_MODULES_META = [
  { key: 'safety_heartbeat', elId: 'dataSafetyHeartbeatBar', label: '🛡 3-लेयर डेटा सुरक्षा हार्टबीट पट्टी' },
  { key: 'incomplete_scanner', elId: 'incompleteFileScannerCard', label: '🔍 अधूरी फाइल व गायब विवरण स्कैनर' },
  { key: 'visitor_leads', elId: 'visitorLeadCard', label: '🤝 नए परामर्श (विज़िटर इनटेक) लीड बॉक्स' },
  { key: 'victory_board', elId: 'victoryCounterCard', label: '🏆 डिस्पोज़ल व जीत का गौरव बोर्ड' },
  { key: 'daily_habits', elId: 'dailyHabitsCard', label: '⏰ दैनिक रिमाइंडर व रूटीन' },
  { key: 'chamber_tools', elId: 'chamberToolsCard', label: '🧰 चैंबर टूल्स कार्ड' }
];

function applyHomeModuleVisibility() {
  const vm = settings.visibleModules || {};
  for (const m of HOME_MODULES_META) {
    const el = document.getElementById(m.elId);
    if (!el) continue;
    if (vm[m.key] === false) el.style.display = 'none';
    else el.style.display = '';
  }
}

function openQuickJumpModal() {
  hapticTap(10);
  switchQuickJumpTab('nav');
  renderHomeCustomizerChecks();
  openModal('quickJumpModal');
}

function switchQuickJumpTab(tab) {
  hapticTap(7);
  const isCust = tab === 'custom';
  document.getElementById('qjPaneNav').style.display = isCust ? 'none' : 'block';
  document.getElementById('qjPaneCustom').style.display = isCust ? 'block' : 'none';
  document.getElementById('qjTabNavBtn')?.classList.toggle('active', !isCust);
  document.getElementById('qjTabCustBtn')?.classList.toggle('active', isCust);
}

function renderHomeCustomizerChecks() {
  const box = document.getElementById('homeCustomizerChecksBox'); if (!box) return;
  const vm = settings.visibleModules || {};
  box.innerHTML = HOME_MODULES_META.map(m => {
    const on = vm[m.key] !== false;
    return `<label class="assoc-perm-item"><input type="checkbox" ${on ? 'checked' : ''} onchange="toggleHomeModule('${m.key}', this.checked)" /><div class="assoc-perm-lbl">${escapeHtml(m.label)}</div></label>`;
  }).join('');
}

function toggleHomeModule(key, isOn) {
  hapticTap(8);
  settings.visibleModules = settings.visibleModules || {};
  settings.visibleModules[key] = Boolean(isOn);
  storeSet('sarthi_v3_settings', settings);
  applyHomeModuleVisibility();
  showToast(isOn ? '✔ मॉड्यूल होम स्क्रीन पर चालू किया गया!' : 'मॉड्यूल होम स्क्रीन से छिपाया गया।');
}

function resetHomeModulesToDefault() {
  settings.visibleModules = {};
  HOME_MODULES_META.forEach(m => { settings.visibleModules[m.key] = true; });
  storeSet('sarthi_v3_settings', settings);
  applyHomeModuleVisibility();
  renderHomeCustomizerChecks();
  showToast('✔ सभी होम मॉड्यूल डिफ़ॉल्ट (चालू) कर दिए गए!');
}

function quickJumpTo(dest) {
  hapticTap(10);
  closeModal('quickJumpModal');
  const navBtns = document.querySelectorAll('nav button');
  const goHomeAndScroll = (elId) => {
    openTab('home', navBtns[0]);
    switchHomeSubView('dashboard');
    const el = document.getElementById(elId);
    if (el) {
      if (el.style.display === 'none') el.style.display = '';
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  };
  if (dest === 'home_cases') goHomeAndScroll('todayCauseListCard');
  else if (dest === 'cases') openTab('cases', navBtns[1]);
  else if (dest === 'add_case') openAddTaskModal('court');
  else if (dest === 'bulk_ocr') openBulkModal();
  else if (dest === 'inc_scanner') goHomeAndScroll('incompleteFileScannerCard');
  else if (dest === 'cash_detail') openChamberCashDetailModal('all');
  else if (dest === 'exp_rec_detail') openChamberCashDetailModal('expense_rec');
  else if (dest === 'daily_closing') openEveningIncomeHoldModal(true);
  else if (dest === 'fees') jumpToAccounts('fees');
  else if (dest === 'statement') jumpToAccounts('statement');
  else if (dest === 'analytics') openAnalyticsModal();
  else if (dest === 'ca_monthly') { openTab('accounts', navBtns[2]); setCaPeriod('monthly_table'); }
  else if (dest === 'ca_fy') { openTab('accounts', navBtns[2]); setCaPeriod('fy'); }
  else if (dest === 'bare_acts') { openTab('library', navBtns[3]); switchLibrarySub('acts', document.querySelector('#tab-library .seg-btn:nth-child(1)')); }
  else if (dest === 'ipc_bns') { openTab('library', navBtns[3]); switchLibrarySub('sections', document.querySelector('#tab-library .seg-btn:nth-child(2)')); }
  else if (dest === 'cal_2027') { openTab('library', navBtns[3]); switchLibrarySub('cal2027', document.querySelector('#tab-library .seg-btn:nth-child(3)')); }
  else if (dest === 'court_draft') openCourtDraftModal(null);
  else if (dest === 'stats_4sec') { openTab('home', navBtns[0]); switchHomeSubView('stats'); }
  else if (dest === 'leads') goHomeAndScroll('visitorLeadCard');
  else if (dest === 'victory') goHomeAndScroll('victoryCounterCard');
  else if (dest === 'drive_backup') {
    openTab('settings', navBtns[4]);
    setTimeout(() => document.getElementById('googleDriveSafetyCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }
  else if (dest === 'assoc_mgr') openAssociateManagerModal();
  else if (dest === 'themes_fonts') openThemeModal();
}

// -------------------- 24F. NEW CONSULTATION (VISITOR INTAKE) LEAD BOX --------------------

function addVisitorLead() {
  const name = (document.getElementById('vlName')?.value || '').trim();
  const phone = (document.getElementById('vlPhone')?.value || '').trim();
  const problem = (document.getElementById('vlProblem')?.value || '').trim();
  const fee = Number(document.getElementById('vlFee')?.value || 0);
  const followDate = document.getElementById('vlFollowDate')?.value || todayStr(3);
  if (!name) { showToast('आगंतुक का नाम लिखें।'); return; }
  hapticTap(12);

  const lead = { id: 'vl_' + Date.now(), name, phone, problem, fee, followDate, createdAt: todayStr(0), status: 'open' };
  visitorLeads.unshift(lead);
  storeSet('asr_v41_leads', visitorLeads);

  if (fee > 0 && hasPerm('act_manage_cashbook')) {
    cashbook.unshift({ id: Date.now() + 5, type: 'in', date: todayStr(0), title: `परामर्श शुल्क: ${name}${problem ? ' (' + problem.slice(0, 30) + ')' : ''}`, amount: fee });
    storeSet('asr_v8_cashbook', cashbook);
    renderAccountsAll();
  }
  ['vlName', 'vlPhone', 'vlProblem', 'vlFee'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderVisitorLeads();
  recordPrincipalAudit('case', `नया परामर्श लीड जोड़ा: ${name}${fee > 0 ? ' (₹' + fee + ')' : ''}`, null, name);
  autoSyncToCloud();
  showToast(`✔ परामर्श लीड "${name}" सेव${fee > 0 ? ' + ₹' + fee + ' कैशबुक में दर्ज' : ''}!`);
}

function toggleVisitorLeadList() {
  if (!visitorLeads.length) {
    showToast('अभी कोई परामर्श लीड दर्ज नहीं है — ऊपर नाम डालकर सेव करें।');
    document.getElementById('vlName')?.focus();
    return;
  }
  _showAllLeads = !_showAllLeads;
  renderVisitorLeads();
  showToast(_showAllLeads ? `सभी ${visitorLeads.length} परामर्श लीड्स दिख रहे हैं।` : 'शीर्ष 3 लीड्स दिख रहे हैं।');
}

function convertLeadToCase(leadId) {
  const ld = visitorLeads.find(x => x.id === leadId); if (!ld) return;
  openAddTaskModal('court', ld.followDate || todayStr(0));
  setTimeout(() => {
    const tEl = document.getElementById('tTitle'); if (tEl) tEl.value = ld.problem ? `${ld.name} — ${ld.problem}` : ld.name;
    const pEl = document.getElementById('tPerson'); if (pEl) pEl.value = ld.name;
    const phEl = document.getElementById('tPhone'); if (phEl) phEl.value = ld.phone || '';
  }, 60);
  showToast('लीड विवरण Add Case फॉर्म में भर दिया गया है — अब सेव करें!');
}

function deleteVisitorLead(leadId) {
  if (!confirm('इस परामर्श लीड को हटाएँ?')) return;
  visitorLeads = visitorLeads.filter(x => x.id !== leadId);
  storeSet('asr_v41_leads', visitorLeads);
  renderVisitorLeads();
  autoSyncToCloud();
}

function renderVisitorLeads() {
  const pill = document.getElementById('visitorLeadCountPill');
  const box = document.getElementById('visitorLeadsListBox');
  if (pill) pill.textContent = `${visitorLeads.length} लीड`;
  if (!box) return;
  if (!visitorLeads.length) {
    box.innerHTML = '<div style="font-size:0.80rem; color:var(--muted); text-align:center;">अभी कोई परामर्श लीड दर्ज नहीं — ऊपर नए आगंतुक का विवरण सेव करें।</div>';
    return;
  }
  const shown = _showAllLeads ? visitorLeads : visitorLeads.slice(0, 3);
  box.innerHTML = shown.map(ld => {
    const ph = cleanPhone(ld.phone);
    const waTxt = `*${getActiveFirmHi()}*\nश्री ${ld.name}, आपके कानूनी परामर्श (${ld.problem || 'विधिक विषय'}) के संबंध में आगे की कार्यवाही हेतु चैंबर से संपर्क करें।`;
    return `<div class="lead-row-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
        <div style="min-width:0; flex:1;">
          <b>${escapeHtml(ld.name)}</b>${ld.fee > 0 ? ` <span class="pill-tag saved" style="font-size:0.70rem;">₹${ld.fee}</span>` : ''}
          <div style="font-size:0.78rem; color:var(--muted); margin-top:2px;">${escapeHtml(ld.problem || 'कानूनी सलाह')} • फॉलो-अप: <b>${niceDate(ld.followDate)}</b></div>
        </div>
      </div>
      <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:7px;">
        <button type="button" class="btn btn-primary btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.73rem;" onclick="convertLeadToCase('${escapeHtml(ld.id)}')">⚖️ केस में बदलें</button>
        ${ph ? `<a class="btn btn-wa btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.73rem;" href="https://wa.me/${ph}?text=${encodeURIComponent(waTxt)}" target="_blank">WA फॉलो-अप</a>` : ''}
        <button type="button" class="btn btn-soft btn-sm" style="min-height:28px; padding:3px 8px; font-size:0.73rem;" onclick="deleteVisitorLead('${escapeHtml(ld.id)}')">${SVG.trash}</button>
      </div>
    </div>`;
  }).join('');
}

// -------------------- 24G. DISPOSAL & VICTORY TROPHY BOARD --------------------
function renderVictoryBoard() {
  const box = document.getElementById('victoryBoardBody'); if (!box) return;
  const curYr = String(new Date().getFullYear());
  const allDisp = tasks.filter(t => t.type === 'court' && (t.status === 'disposed' || t.disposed));
  const yrDisp = allDisp.filter(t => String(t.disposalDate || t.date || '').startsWith(curYr));
  const src = yrDisp.length ? yrDisp : allDisp;
  const scopeLbl = yrDisp.length ? `वर्ष ${curYr}` : 'कुल चैंबर रिकॉर्ड';

  const acq = src.filter(t => /acquit|दोषमुक्त|बरी/i.test(t.disposalType || '')).length;
  const dec = src.filter(t => /decreed|allowed|स्वीकृत|डिक्री|bail|जमानत/i.test(t.disposalType || '')).length;
  const comp = src.filter(t => /compromise|समझौता/i.test(t.disposalType || '')).length;
  const quash = src.filter(t => /quash|discharge|निरस्त|उन्मोचित/i.test(t.disposalType || '')).length;
  const favourable = acq + dec + comp + quash;
  const rate = src.length ? Math.round((favourable / src.length) * 100) : 0;

  box.innerHTML = `
    <div class="victory-grid">
      <div class="victory-tile"><div class="v-num" style="color:var(--ok);">${acq}</div><div class="v-lbl">दोषमुक्त / बरी</div></div>
      <div class="victory-tile"><div class="v-num" style="color:var(--primary);">${dec}</div><div class="v-lbl">डिक्री / स्वीकृत</div></div>
      <div class="victory-tile"><div class="v-num" style="color:var(--accent);">${comp}</div><div class="v-lbl">सफल समझौता</div></div>
      <div class="victory-tile"><div class="v-num" style="color:#7C3AED;">${quash}</div><div class="v-lbl">निरस्त / उन्मोचित</div></div>
    </div>
    <div style="font-size:0.80rem; font-weight:700; color:var(--muted); display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
      <span>${scopeLbl}: कुल निस्तारित <b>${src.length}</b> मुकदमे</span>
      <span class="pill-tag saved">सफलता अनुपात: ${rate}%</span>
    </div>`;
}

function openDisposedCasesList() {
  openTab('cases', document.querySelectorAll('nav button')[1]);
  const chips = document.querySelectorAll('#diaryFilterChips .chip');
  filterDiary('disposed', chips[3] || null);
}

// -------------------- 24H. v43 COMPLETE DAILY CHAMBER FINANCIAL RECONCILIATION, CASE LEDGER & PROMISE ENGINE --------------------
function saveEveningHoldSettings() {
  settings.eveningHoldEnabled = Boolean(document.getElementById('eveningHoldToggle')?.checked);
  settings.eveningHoldTime = document.getElementById('eveningHoldTimeInput')?.value || '18:00';
  storeSet('sarthi_v3_settings', settings);
  showToast(settings.eveningHoldEnabled ? `🔒 शाम ${formatTime12(settings.eveningHoldTime)} से दैनिक आय-व्यय मिलान सक्रिय!` : 'दैनिक आय-व्यय होल्ड बंद किया गया।');
}

function isDateReconciled(isoDate) {
  if (!isoDate) return true;
  if (settings.reconciledDates && settings.reconciledDates[isoDate]) return true;
  if (settings.eveningHoldClosedDate === isoDate) return true;
  return false;
}

function getDateMoneyBreakdownWithIds(isoDate) {
  const mb = getDateMoneyBreakdown(isoDate);
  const feeEntries = [];
  for (const f of (feeLedger || [])) {
    if (!f) continue;
    const nm = f.miscDetail || f.client || 'Client';
    if (Array.isArray(f.payments) && f.payments.length) {
      f.payments.forEach((p, idx) => {
        if (p && p.date === isoDate && Number(p.amt || 0) > 0) {
          feeEntries.push({ kind: 'fee', feeId: f.id, payIdx: idx, caseId: f.caseId || null, title: nm, amt: Number(p.amt), mode: p.mode || f.mode || 'Cash', note: p.note || f.note || '' });
        }
      });
    } else if (f.date === isoDate && Number(f.receivedFee || 0) > 0) {
      feeEntries.push({ kind: 'fee', feeId: f.id, payIdx: -1, caseId: f.caseId || null, title: nm, amt: Number(f.receivedFee), mode: f.mode || 'Cash', note: f.note || '' });
    }
  }
  const expRecEntries = (expenseLedger || []).filter(e => e && e.date === isoDate && e.status === 'paid' && Number(e.amount || 0) > 0)
    .map(e => ({ kind: 'expense_rec', id: e.id, caseId: e.caseId || null, title: e.miscDetail || e.client || 'Client', head: e.head || 'केस खर्चा प्राप्ति', amt: Number(e.amount), mode: e.mode || '' }));
  const cbInEntries = (cashbook || []).filter(c => c && c.date === isoDate && c.type === 'in' && Number(c.amount || 0) > 0)
    .map(c => ({ kind: 'cb_in', id: c.id, caseId: c.caseId || null, title: c.caseTitle || c.title || 'चैंबर आय', detail: c.title || '', amt: Number(c.amount) }));
  const cbOutEntries = (cashbook || []).filter(c => c && c.date === isoDate && c.type === 'out' && Number(c.amount || 0) > 0)
    .map(c => ({ kind: 'cb_out', id: c.id, caseId: c.caseId || null, title: c.caseTitle || c.title || 'व्यय', detail: c.title || '', amt: Number(c.amount) }));
  const promEntries = (feePromises || []).filter(p => p && p.createdAt === isoDate);
  return { ...mb, feeEntries, expRecEntries, cbInEntries, cbOutEntries, promEntries };
}

function getTodayRecordedIncomeTotal() {
  return Number(getDateMoneyBreakdown(todayStr(0)).totalIn || 0);
}

// COMPLETE CASE-WISE FINANCIAL HISTORY (FEES + EXPENSE RECEIVED + CASHBOOK IN/OUT + PROMISES)
function getCaseFinancialHistory(t) {
  if (!t) return { feeTotal: 0, feeRec: 0, feeDue: 0, expRecTotal: 0, cbInTotal: 0, cbOutTotal: 0, grandReceived: 0, feeLogs: [], expLogs: [], cbInLogs: [], cbOutLogs: [], allPromises: [], pendingPromises: [] };
  const fSum = getFeeSummaryForCase(t);
  const tId = Number(t.id);
  const tTitle = normalizeMatchStr(t.title);
  const tPerson = normalizeMatchStr(t.person);
  const tPh = cleanPhone(t.phone);

  const matchObj = (o) => {
    if (!o) return false;
    if (o.caseId && Number(o.caseId) === tId) return true;
    const oc = normalizeMatchStr(o.caseTitle || o.client || o.title);
    if (oc && ((tTitle && (oc === tTitle || oc.includes(tTitle))) || (tPerson && tPerson.length >= 3 && oc === tPerson))) return true;
    if (tPh && tPh.length >= 10 && cleanPhone(o.phone) === tPh) return true;
    return false;
  };

  const feeDetailedLogs = [];
  for (const f of fSum.myFees) {
    if (Array.isArray(f.payments) && f.payments.length) {
      f.payments.forEach((p, pIdx) => {
        if (Number(p.amt || 0) > 0) feeDetailedLogs.push({ kind: 'fee', feeId: f.id, payIdx: pIdx, date: p.date || f.date || '', amt: Number(p.amt || 0), mode: p.mode || f.mode || 'Cash', note: p.note || f.note || '' });
      });
    } else if (Number(f.receivedFee || 0) > 0) {
      feeDetailedLogs.push({ kind: 'fee', feeId: f.id, payIdx: -1, date: f.date || '', amt: Number(f.receivedFee || 0), mode: f.mode || 'Cash', note: f.note || '' });
    }
  }
  const expLogs = (expenseLedger || []).filter(e => e && e.status === 'paid' && matchObj(e))
    .map(e => ({ kind: 'expense_rec', id: e.id, date: e.date || '', amt: Number(e.amount || 0), head: e.head || 'केस खर्चा प्राप्ति', mode: e.mode || 'Cash' }));
  const cbInLogs = (cashbook || []).filter(c => c && c.type === 'in' && matchObj(c))
    .map(c => ({ kind: 'cb_in', id: c.id, date: c.date || '', amt: Number(c.amount || 0), title: c.title || 'चैंबर आय' }));
  const cbOutLogs = (cashbook || []).filter(c => c && c.type === 'out' && matchObj(c))
    .map(c => ({ kind: 'cb_out', id: c.id, date: c.date || '', amt: Number(c.amount || 0), title: c.title || 'मुकदमा व्यय' }));

  const expRecTotal = expLogs.reduce((s, x) => s + x.amt, 0);
  const cbInTotal = cbInLogs.reduce((s, x) => s + x.amt, 0);
  const cbOutTotal = cbOutLogs.reduce((s, x) => s + x.amt, 0);

  const allPromises = (feePromises || []).filter(p => p && ((p.caseId && Number(p.caseId) === tId) || matchObj(p)));
  const pendingPromises = allPromises.filter(p => p.status === 'pending');

  return {
    feeTotal: fSum.feeTotal,
    feeRec: fSum.feeRec,
    feeDue: fSum.feeDue,
    feeLogs: feeDetailedLogs,
    expRecTotal,
    expLogs,
    cbInTotal,
    cbInLogs,
    cbOutTotal,
    cbOutLogs,
    grandReceived: fSum.feeRec + expRecTotal + cbInTotal,
    allPromises,
    pendingPromises
  };
}

function buildCasePromiseBadgeHtml(caseId) {
  const pend = (feePromises || []).filter(p => p && p.status === 'pending' && Number(p.caseId) === Number(caseId));
  if (!pend.length) return '';
  const tot = pend.reduce((s, p) => s + Number(p.amount || 0), 0);
  const nextDt = pend.map(p => p.remindDate).filter(Boolean).sort()[0] || '';
  return `<span class="promise-pill-case" onclick="openCaseFinancialLedgerModal(${caseId})">🤝 बकाया आश्वासन ₹${tot.toLocaleString('en-IN')}${nextDt ? ' (' + niceDate(nextDt) + ')' : ''}</span>`;
}

// 1-TAP CASE-WISE FINANCIAL LEDGER MODAL
function openCaseFinancialLedgerModal(caseId) {
  const t = tasks.find(x => Number(x.id) === Number(caseId)); if (!t) return;
  hapticTap(10);
  _activeCaseLedgerId = t.id;
  const fh = getCaseFinancialHistory(t);
  document.getElementById('clmCaseTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}${t.person ? ' • पक्षकार: ' + t.person : ''}`;

  const addBtn = document.getElementById('clmAddMoneyBtn');
  if (addBtn) {
    addBtn.onclick = () => {
      closeModal('caseLedgerModal');
      openEveningIncomeHoldModal(true, todayStr(0), t.id);
    };
  }

  const allReceipts = [
    ...fh.feeLogs.map(x => ({ date: x.date, label: 'मुकदमा फीस', amt: x.amt, sub: `${x.mode || 'Cash'}${x.note ? ' • ' + x.note : ''}`, editCall: `openQuickMoneyEditModal('fee', ${x.feeId}, ${x.payIdx})`, delCall: `deleteQuickMoneyEntry('fee', ${x.feeId}, ${x.payIdx})` })),
    ...fh.expLogs.map(x => ({ date: x.date, label: 'खर्चा प्राप्ति', amt: x.amt, sub: x.head, editCall: `openQuickMoneyEditModal('expense_rec', ${x.id})`, delCall: `deleteQuickMoneyEntry('expense_rec', ${x.id})` })),
    ...fh.cbInLogs.map(x => ({ date: x.date, label: 'अन्य प्राप्ति', amt: x.amt, sub: x.title, editCall: `openQuickMoneyEditModal('cb_in', ${x.id})`, delCall: `deleteQuickMoneyEntry('cb_in', ${x.id})` }))
  ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const receiptsHtml = allReceipts.length
    ? allReceipts.map(r => `<div class="v43-entry-row inc"><div style="flex:1; min-width:0;"><b>${escapeHtml(r.label)}</b> • ${escapeHtml(r.sub || '')}<br><small style="color:var(--muted);">${niceDate(r.date)}</small></div><div class="v43-entry-actions"><b style="color:var(--ok);">+₹${r.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="Edit" onclick="${r.editCall}">✏️</button><button type="button" class="v44-mini-ico-btn del" title="Delete" onclick="${r.delCall}">🗑</button></div></div>`).join('')
    : '<p class="sub-note" style="margin:4px 0;">अभी इस मुकदमे में कोई प्राप्ति दर्ज नहीं है।</p>';

  const outHtml = fh.cbOutLogs.length
    ? fh.cbOutLogs.map(r => `<div class="v43-entry-row exp"><div style="flex:1; min-width:0;"><b>${escapeHtml(r.title)}</b><br><small style="color:var(--muted);">${niceDate(r.date)}</small></div><div class="v43-entry-actions"><b style="color:var(--danger);">−₹${r.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="Edit" onclick="openQuickMoneyEditModal('cb_out', ${r.id})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="Delete" onclick="deleteQuickMoneyEntry('cb_out', ${r.id})">🗑</button></div></div>`).join('')
    : '<p class="sub-note" style="margin:4px 0;">इस मुकदमे में कोई अतिरिक्त व्यय दर्ज नहीं।</p>';

  const promHtml = fh.allPromises.length
    ? fh.allPromises.map(p => `<div class="v43-entry-row prom">
        <div style="flex:1; min-width:0;">
          <b>₹${Number(p.amount || 0).toLocaleString('en-IN')}</b> — ${escapeHtml(p.client || t.person || '')}
          <div style="font-size:0.75rem; color:var(--muted);">${escapeHtml(p.note || 'बकाया भुगतान आश्वासन')} • रिमाइंडर: <b>${niceDate(p.remindDate)}</b> • ${p.status === 'collected' ? '<span style="color:var(--ok);">✔ प्राप्त</span>' : '<span style="color:var(--danger);">⏳ लंबित</span>'}</div>
        </div>
        <div class="v43-entry-actions">
          ${p.status === 'pending' ? `<button type="button" class="btn btn-primary btn-sm" style="min-height:28px; padding:3px 7px; font-size:0.71rem;" onclick="collectFeePromise('${escapeHtml(p.id)}')">✔</button>` : ''}
          <button type="button" class="v44-mini-ico-btn" title="Edit" onclick="openQuickMoneyEditModal('promise', '${escapeHtml(p.id)}')">✏️</button>
          <button type="button" class="v44-mini-ico-btn del" title="Delete" onclick="deleteQuickMoneyEntry('promise', '${escapeHtml(p.id)}')">🗑</button>
        </div>
      </div>`).join('')
    : '<p class="sub-note" style="margin:4px 0;">कोई बकाया भुगतान आश्वासन दर्ज नहीं।</p>';

  document.getElementById('clmBody').innerHTML = `
    <div class="stat-grid-2" style="margin-bottom:12px;">
      <div class="stat-mini-box"><span>मुकदमे से कुल प्राप्ति (Total Received)</span><b style="color:var(--ok); font-size:1.15rem;">₹${fh.grandReceived.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>शेष बकाया फीस (Fee Due)</span><b style="color:${fh.feeDue > 0 ? 'var(--danger)' : 'var(--ok)'}; font-size:1.15rem;">₹${fh.feeDue.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>फीस प्राप्त / खर्चा प्राप्ति</span><b>₹${fh.feeRec.toLocaleString('en-IN')} / ₹${fh.expRecTotal.toLocaleString('en-IN')}</b></div>
      <div class="stat-mini-box"><span>मुकदमे पर व्यय / आश्वासन</span><b>₹${fh.cbOutTotal.toLocaleString('en-IN')} / ${fh.pendingPromises.length} लंबित</b></div>
    </div>
    <div style="font-weight:800; font-size:0.86rem; color:var(--ok-text); margin:8px 0 5px;">💰 समस्त प्राप्तियाँ (${allReceipts.length}):</div>
    ${receiptsHtml}
    <div style="font-weight:800; font-size:0.86rem; color:var(--warn-text); margin:11px 0 5px;">🤝 बकाया भुगतान आश्वासन (${fh.allPromises.length}):</div>
    ${promHtml}
    <div style="font-weight:800; font-size:0.86rem; color:var(--danger); margin:11px 0 5px;">💸 मुकदमे से संबंधित व्यय (${fh.cbOutLogs.length}):</div>
    ${outHtml}`;

  _activeCaseLedgerSummaryText = `*मुकदमा वित्तीय विवरण — ${getActiveFirmHi()}*
मुकदमा: *${t.title}*${t.court ? ' (' + t.court + ')' : ''}
• कुल प्राप्त राशि: *₹${fh.grandReceived.toLocaleString('en-IN')}* (फीस ₹${fh.feeRec.toLocaleString('en-IN')} + खर्चा प्राप्ति ₹${fh.expRecTotal.toLocaleString('en-IN')}${fh.cbInTotal ? ' + अन्य ₹' + fh.cbInTotal.toLocaleString('en-IN') : ''})
• शेष बकाया फीस: *₹${fh.feeDue.toLocaleString('en-IN')}*` + (fh.pendingPromises.length ? `
• लंबित भुगतान आश्वासन: ${fh.pendingPromises.map(p => `₹${p.amount} (${niceDate(p.remindDate)})`).join(', ')}` : '');
  openModal('caseLedgerModal');
}

function shareCaseFinancialSummaryWA() {
  if (!_activeCaseLedgerSummaryText) return;
  window.open(`https://wa.me/?text=${encodeURIComponent(_activeCaseLedgerSummaryText)}`, '_blank');
}

// HOME DASHBOARD FEE PROMISE REMINDER BANNER (DUE TODAY / OVERDUE / UPCOMING)
function renderFeePromiseBanner() {
  const box = document.getElementById('feePromiseBanner'); if (!box) return;
  if (!(hasPerm('view_fees') || hasPerm('view_cashbook'))) { box.innerHTML = ''; return; }
  const today = todayStr(0);
  const dueNow = (feePromises || []).filter(p => p && p.status === 'pending' && (!p.remindDate || p.remindDate <= today))
    .sort((a, b) => (a.remindDate || '').localeCompare(b.remindDate || ''));
  const upcoming = (feePromises || []).filter(p => p && p.status === 'pending' && p.remindDate > today && daysBetween(today, p.remindDate) <= 3);
  const shown = [...dueNow, ...upcoming];
  if (!shown.length) { box.innerHTML = ''; return; }

  box.innerHTML = `<div class="alert-box alert-violet" style="border-width:1.5px;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:7px; flex-wrap:wrap;">
      <b>🤝 बकाया भुगतान आश्वासन रिमाइंडर (${shown.length})</b>
      <span class="pill-tag red">कुल ₹${shown.reduce((s, p) => s + Number(p.amount || 0), 0).toLocaleString('en-IN')}</span>
    </div>
    ${shown.map(p => {
      const isDue = !p.remindDate || p.remindDate <= today;
      const cObj = p.caseId ? tasks.find(x => Number(x.id) === Number(p.caseId)) : null;
      const ph = cleanPhone(p.phone || (cObj ? cObj.phone : ''));
      const waTxt = `*अधिकृत चैंबर स्मरण सूचना — ${getActiveFirmHi()}*
पक्षकार: ${p.client || 'संबंधित पक्षकार'}${p.caseTitle ? `
मुकदमा: *${p.caseTitle}*` : ''}
आपके द्वारा आश्वासित बकाया राशि *₹${Number(p.amount || 0).toLocaleString('en-IN')}* जमा कराने की तिथि (${niceHindiFullDate(p.remindDate || today)}) आ गई है। कृपया समय पर भुगतान सुनिश्चित करें।`;
      return `<div style="padding:8px 0; border-top:1px dashed var(--warn-border); display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div style="min-width:160px; flex:1;">
          <b>${escapeHtml(p.caseTitle || p.client || 'पक्षकार')}</b> • <b style="color:var(--danger);">₹${Number(p.amount || 0).toLocaleString('en-IN')}</b>
          <div style="font-size:0.78rem; color:var(--muted);">${escapeHtml(p.client || '')}${p.note ? ' • ' + escapeHtml(p.note) : ''} • <b style="color:${isDue ? 'var(--danger)' : 'var(--primary)'};">${isDue ? 'आज / लंबित: ' : 'आगामी: '}${niceDate(p.remindDate)}</b></div>
        </div>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" style="min-height:30px; padding:3px 9px; font-size:0.74rem;" onclick="collectFeePromise('${escapeHtml(p.id)}')">✔ प्राप्त</button>
          <button type="button" class="btn btn-soft btn-sm" style="min-height:30px; padding:3px 8px; font-size:0.74rem;" onclick="rescheduleFeePromise('${escapeHtml(p.id)}')">📅 तिथि</button>
          ${ph ? `<a class="btn btn-wa btn-sm" style="min-height:30px; padding:3px 8px; font-size:0.74rem;" href="https://wa.me/${ph}?text=${encodeURIComponent(waTxt)}" target="_blank">WA</a>` : ''}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

async function collectFeePromise(promId) {
  const p = (feePromises || []).find(x => x.id === promId); if (!p) return;
  hapticTap(14);
  const amt = Number(p.amount || 0);
  const dt = todayStr(0);
  p.status = 'collected';
  p.collectedAt = dt;
  storeSet('asr_v43_promises', feePromises);

  // Auto-record into Fees (if linked to a court case) or Chamber Cashbook
  const cObj = p.caseId ? tasks.find(x => Number(x.id) === Number(p.caseId)) : null;
  if (cObj) {
    const existing = getFeesForCase(cObj);
    if (existing.length) {
      existing[0].receivedFee = Number(existing[0].receivedFee || 0) + amt;
      existing[0].payments = existing[0].payments || [];
      existing[0].payments.push({ date: dt, recordedAt: new Date().toISOString(), amt, mode: 'Cash/UPI', note: `आश्वासन प्राप्ति: ${p.note || 'Fee Promise'}` });
    } else {
      feeLedger.unshift({ id: Date.now() + 2, caseId: cObj.id, client: cObj.title, miscDetail: '', phone: cObj.phone || '', totalFee: amt, receivedFee: amt, date: dt, mode: 'Cash/UPI', note: `आश्वासन प्राप्ति`, payments: [{ date: dt, recordedAt: new Date().toISOString(), amt, mode: 'Cash/UPI', note: p.note || 'Fee Promise' }] });
    }
    storeSet('asr_v5_fees', feeLedger);
    recordPrincipalAudit('finance', `🤝 बकाया आश्वासन प्राप्त: ${cObj.title} (+₹${amt})`, cObj.id, cObj.title);
    await syncFeeUpdateToClients(cObj.id, cObj.title, cObj.phone);
  } else {
    cashbook.unshift({ id: Date.now() + 2, type: 'in', date: dt, title: `बकाया आश्वासन प्राप्ति: ${p.client || 'पक्षकार'}${p.note ? ' (' + p.note + ')' : ''}`, amount: amt });
    storeSet('asr_v8_cashbook', cashbook);
    recordPrincipalAudit('finance', `🤝 बकाया आश्वासन प्राप्त: ${p.client} (+₹${amt})`, null, p.client || '');
    autoSyncToCloud();
  }
  renderAccountsAll(); renderDashboard(); renderDiary();
  if (document.getElementById('caseLedgerModal')?.classList.contains('open') && _activeCaseLedgerId) openCaseFinancialLedgerModal(_activeCaseLedgerId);
  if (document.getElementById('chamberCashDetailModal')?.classList.contains('open')) renderChamberCashDetailBody();
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) refreshEihUiState();
  showToast(`✔ ₹${amt.toLocaleString('en-IN')} आश्वासन राशि प्राप्त कर खाते में दर्ज कर दी गई!`);
}

function rescheduleFeePromise(promId) {
  const p = (feePromises || []).find(x => x.id === promId); if (!p) return;
  const nd = prompt('नई रिमाइंडर तिथि दर्ज करें (YYYY-MM-DD):', todayStr(5));
  if (!nd || !/^\d{4}-\d{2}-\d{2}$/.test(nd.trim())) {
    if (nd !== null) showToast('सही फॉर्मेट (जैसे 2026-12-10) भरें।');
    return;
  }
  p.remindDate = nd.trim();
  storeSet('asr_v43_promises', feePromises);
  renderFeePromiseBanner();
  autoSyncToCloud();
  showToast(`📅 आश्वासन रिमाइंडर तिथि ${niceDate(p.remindDate)} कर दी गई!`);
}

function deleteFeePromise(promId) {
  if (!confirm('इस भुगतान आश्वासन को हटाएँ?')) return;
  feePromises = (feePromises || []).filter(x => x.id !== promId);
  storeSet('asr_v43_promises', feePromises);
  renderFeePromiseBanner();
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) refreshEihUiState();
  autoSyncToCloud();
}

// SMART PRIORITY CASE DROPDOWN BUILDER (TARGET DATE'S LISTED CASES ALWAYS FIRST + INSTANT SEARCH!)
function getPriorityCasesForDate(targetIso, rawSearch = '') {
  const q = cleanSearchTokenStr(rawSearch);
  const toks = q ? q.split(' ').filter(Boolean) : [];
  const courtCases = tasks.filter(t => t && t.type === 'court');

  const matchesSearch = (c) => {
    if (!toks.length) return true;
    const hay = cleanSearchTokenStr(`${c.title} ${c.caseNo || ''} ${c.person || ''} ${c.coParties || ''} ${c.court || ''} ${c.section || ''} ${c.crimeNo || ''}`);
    return toks.every(tk => hay.includes(tk));
  };

  // Priority 1: Cases whose hearing date IS targetIso OR appear in history on targetIso!
  const listedOnDate = [];
  const otherActive = [];
  const otherClosed = [];
  for (const c of courtCases) {
    if (!matchesSearch(c)) continue;
    const wasOnTarget = c.date === targetIso || (Array.isArray(c.history) && c.history.some(h => h && h.date === targetIso));
    if (wasOnTarget) listedOnDate.push(c);
    else if (c.status === 'pending') otherActive.push(c);
    else otherClosed.push(c);
  }
  listedOnDate.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  otherActive.sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.title || '').localeCompare(b.title || ''));
  return { listedOnDate, otherActive, otherClosed };
}

function populateEihCaseDropdown(pane, preselectCaseId = null) {
  const cfg = pane === 'kharcha_in'
    ? { srch: 'eihKhCaseSearch', sel: 'eihKhCaseSelect', otherVal: '__MISC__', otherLbl: '📌 अन्य / फुटकर खर्चा प्राप्ति (प्रार्थना पत्र, नकल, शपथ-पत्र)' }
    : pane === 'income'
      ? { srch: 'eihIncCaseSearch', sel: 'eihIncCaseSelect', otherVal: '__MISC__', otherLbl: '📌 अन्य / विविध आय (सलाह, नोटिस, रजिस्ट्री कार्य आदि)' }
      : pane === 'expense'
        ? { srch: 'eihExpCaseSearch', sel: 'eihExpCaseSelect', otherVal: '__OTHER_EXP__', otherLbl: '🏢 दफ़्तर / दैनिक व्यय (Office / General Outflow)' }
        : pane === 'proceeding'
          ? { srch: 'eihProcCaseSearch', sel: 'eihProcCaseSelect', otherVal: '', otherLbl: '' }
          : { srch: 'eihPromCaseSearch', sel: 'eihPromCaseSelect', otherVal: '__OTHER_PROM__', otherLbl: '📌 अन्य / गैर-दर्ज पक्षकार (Other Client)' };

  const sel = document.getElementById(cfg.sel); if (!sel) return;
  const q = (document.getElementById(cfg.srch)?.value || '').trim();
  const prev = preselectCaseId ? ('CASE:' + preselectCaseId) : sel.value;
  const targetIso = _eihTargetDate || todayStr(0);
  const dayWord = targetIso === todayStr(0) ? 'आज' : (targetIso === todayStr(-1) ? 'कल' : niceDate(targetIso));
  const { listedOnDate, otherActive, otherClosed } = getPriorityCasesForDate(targetIso, q);

  const fmtOpt = (c) => `<option value="CASE:${c.id}">${escapeHtml(c.title)}${c.person ? ' — ' + escapeHtml(c.person) : ''}${c.court ? ' (' + escapeHtml(c.court) + ')' : ''}</option>`;
  let html = '';
  if (pane === 'expense') html += `<option value="${cfg.otherVal}">${cfg.otherLbl}</option>`;
  if (listedOnDate.length) html += `<optgroup label="⭐ ${escapeHtml(dayWord)} की पेशी वाले मुकदमे (${listedOnDate.length})">${listedOnDate.map(fmtOpt).join('')}</optgroup>`;
  if (otherActive.length) html += `<optgroup label="⚖️ अन्य सक्रिय मुकदमे (${otherActive.length})">${otherActive.map(fmtOpt).join('')}</optgroup>`;
  if (otherClosed.length) html += `<optgroup label="📁 निस्तारित / पूर्ण मुकदमे (${otherClosed.length})">${otherClosed.map(fmtOpt).join('')}</optgroup>`;
  if (pane !== 'expense' && cfg.otherVal) html += `<option value="${cfg.otherVal}">${cfg.otherLbl}</option>`;
  if (!html) html = `<option value="">-- कोई मुकदमा नहीं मिला --</option>`;
  sel.innerHTML = html;

  if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  else if (pane === 'expense') sel.value = '__OTHER_EXP__';
  else if (listedOnDate.length) sel.value = 'CASE:' + listedOnDate[0].id;
  else if (otherActive.length) sel.value = 'CASE:' + otherActive[0].id;
  else if (cfg.otherVal) sel.value = cfg.otherVal;

  if (pane === 'kharcha_in') onEihKhCaseChange();
  else if (pane === 'income') onEihIncCaseChange();
  else if (pane === 'expense') onEihExpCaseChange();
  else if (pane === 'proceeding') onEihProcCaseChange();
  else onEihPromCaseChange();
}

function onEihKhCaseChange() {
  const val = document.getElementById('eihKhCaseSelect')?.value || '__MISC__';
  const miscBox = document.getElementById('eihKhMiscBox');
  if (miscBox) miscBox.classList.toggle('open', val === '__MISC__');
}

function onEihIncCaseChange() {
  const val = document.getElementById('eihIncCaseSelect')?.value || '__MISC__';
  const miscBox = document.getElementById('eihIncMiscBox');
  const cliInp = document.getElementById('eihIncClientInput');
  const headSel = document.getElementById('eihIncHeadSelect');
  if (val.startsWith('CASE:')) {
    if (miscBox) miscBox.classList.remove('open');
    const c = tasks.find(x => x.id === Number(val.slice(5)));
    if (c && cliInp) cliInp.value = c.person || c.title || '';
    if (headSel) headSel.value = 'fee';
  } else {
    if (miscBox) miscBox.classList.add('open');
    if (headSel) headSel.value = 'cashbook';
  }
}

function onEihExpCaseChange() {
  const val = document.getElementById('eihExpCaseSelect')?.value || '__OTHER_EXP__';
  const box = document.getElementById('eihExpOtherBox');
  if (box) box.classList.toggle('open', val === '__OTHER_EXP__');
}

function onEihPromCaseChange() {
  const val = document.getElementById('eihPromCaseSelect')?.value || '__OTHER_PROM__';
  const cliInp = document.getElementById('eihPromClientInput');
  const info = document.getElementById('eihPromNextHearingInfo');
  if (val.startsWith('CASE:')) {
    const c = tasks.find(x => x.id === Number(val.slice(5)));
    if (c) {
      if (cliInp) cliInp.value = c.person || c.title || '';
      if (info) info.textContent = c.date ? `⚖️ इस मुकदमे की अगली नियत तिथि: ${niceHindiFullDate(c.date)} (इसी तिथि पर रिमाइंडर दिखेगा)` : 'इस मुकदमे की अगली तिथि अभी दर्ज नहीं है — नीचे विशेष तिथि चुनें।';
    }
  } else {
    if (info) info.textContent = 'अन्य पक्षकार के लिए नीचे विशेष रिमाइंडर तिथि चुनें।';
    setEihPromReminderMode('custom_date');
  }
}

function setEihPromReminderMode(mode) {
  _eihPromRemMode = mode === 'custom_date' ? 'custom_date' : 'next_hearing';
  document.getElementById('eihPromRemNextBtn')?.classList.toggle('active', _eihPromRemMode === 'next_hearing');
  document.getElementById('eihPromRemCustomBtn')?.classList.toggle('active', _eihPromRemMode === 'custom_date');
  const cw = document.getElementById('eihPromCustomDateWrap');
  if (cw) cw.style.display = _eihPromRemMode === 'custom_date' ? 'block' : 'none';
  const ni = document.getElementById('eihPromNextHearingInfo');
  if (ni) ni.style.display = _eihPromRemMode === 'next_hearing' ? 'block' : 'none';
  const cd = document.getElementById('eihPromCustomDate');
  if (cd && !cd.value) cd.value = todayStr(3);
}

function switchEihWorkspaceTab(tab) {
  hapticTap(7);
  _eihActiveTab = ['kharcha_in', 'income', 'expense', 'promise', 'proceeding'].includes(tab) ? tab : 'kharcha_in';
  const pKh = document.getElementById('eihPaneKharcha');
  if (pKh) pKh.style.display = _eihActiveTab === 'kharcha_in' ? 'block' : 'none';
  const pInc = document.getElementById('eihPaneIncome');
  if (pInc) pInc.style.display = _eihActiveTab === 'income' ? 'block' : 'none';
  const pExp = document.getElementById('eihPaneExpense');
  if (pExp) pExp.style.display = _eihActiveTab === 'expense' ? 'block' : 'none';
  const pProm = document.getElementById('eihPanePromise');
  if (pProm) pProm.style.display = _eihActiveTab === 'promise' ? 'block' : 'none';
  const procEl = document.getElementById('eihPaneProceeding');
  if (procEl) procEl.style.display = _eihActiveTab === 'proceeding' ? 'block' : 'none';

  document.getElementById('eihTabKharchaBtn')?.classList.toggle('active', _eihActiveTab === 'kharcha_in');
  document.getElementById('eihTabIncBtn')?.classList.toggle('active', _eihActiveTab === 'income');
  document.getElementById('eihTabExpBtn')?.classList.toggle('active', _eihActiveTab === 'expense');
  document.getElementById('eihTabPromBtn')?.classList.toggle('active', _eihActiveTab === 'promise');
  document.getElementById('eihTabProcBtn')?.classList.toggle('active', _eihActiveTab === 'proceeding');
  if (_eihActiveTab === 'proceeding') renderEihProcDayChecklist();
}

function onEihTargetTotalChange() {
  _eihTargetTotal = parseMoneyAmount(document.getElementById('eihTargetTotalInput')?.value);
  refreshEihUiState();
}

function clearEihTargetTotal() {
  _eihTargetTotal = 0;
  const inp = document.getElementById('eihTargetTotalInput');
  if (inp) inp.value = '';
  refreshEihUiState();
}

function setEihTargetToAlreadyRecorded() {
  const mb = getDateMoneyBreakdown(_eihTargetDate || todayStr(0));
  _eihTargetTotal = parseMoneyAmount(mb.totalIn);
  const inp = document.getElementById('eihTargetTotalInput');
  if (inp) inp.value = _eihTargetTotal > 0 ? String(_eihTargetTotal) : '';
  refreshEihUiState();
}

function switchEihTargetDate(which) {
  hapticTap(8);
  const target = which === 'yesterday' ? todayStr(-1) : todayStr(0);
  _eihTargetDate = target;
  _eihTargetTotal = 0;
  const tInp = document.getElementById('eihTargetTotalInput');
  if (tInp) tInp.value = '';
  document.getElementById('eihSwPrevBtn')?.classList.toggle('active', which === 'yesterday');
  document.getElementById('eihSwTodayBtn')?.classList.toggle('active', which === 'today');
  populateEihCaseDropdown('kharcha_in');
  populateEihCaseDropdown('income');
  populateEihCaseDropdown('expense');
  populateEihCaseDropdown('promise');
  populateEihCaseDropdown('proceeding');
  refreshEihUiState();
}

function refreshEihUiState() {
  const iso = _eihTargetDate || todayStr(0);
  const isYesterday = iso === todayStr(-1);
  const dayLabel = isYesterday ? `कल (${niceHindiFullDate(iso)})` : `आज (${niceHindiFullDate(iso)})`;
  const bd = getDateMoneyBreakdownWithIds(iso);
  const kharchaIn = parseMoneyAmount(bd.expRecSum);
  const feeOtherIn = Math.round((parseMoneyAmount(bd.feeSum) + parseMoneyAmount(bd.cbInSum)) * 100) / 100;
  const totalIn = parseMoneyAmount(bd.totalIn);
  const totalOut = parseMoneyAmount(bd.cbOutSum);
  const netDay = Math.round((totalIn - totalOut) * 100) / 100;
  const promCnt = bd.promEntries.length;

  const hEl = document.getElementById('eihMainHeading');
  if (hEl) hEl.textContent = isYesterday ? '⚠ लंबित पिछले दिन का CA आय-व्यय मिलान' : '📒 दैनिक खर्चा प्राप्ति, आय व व्यय मिलान';
  const subEl = document.getElementById('eihDateSubLine');
  if (subEl) subEl.textContent = `${dayLabel} • खर्चा प्राप्ति (दैनिक आय) व आज का व्यय अलग कॉलम`;

  const pendAlert = document.getElementById('eihPendingDayAlert');
  if (pendAlert) {
    pendAlert.innerHTML = isYesterday
      ? `<div class="alert-box alert-red" style="padding:9px 11px; font-size:0.81rem; margin-bottom:9px;"><b>लंबित पिछला दिवस:</b> आपने कल (<b>${niceDate(iso)}</b>) का आय-व्यय विवरण या शून्य-आय पुष्टि दर्ज नहीं की थी। कृपया पहले कल का हिसाब पूर्ण करें (या 10 मिनट पॉज करें)।</div>`
      : '';
  }

  const sumBox = document.getElementById('eihTodaySummaryBox');
  if (sumBox) {
    if (totalIn > 0 || totalOut > 0) {
      sumBox.className = 'alert-box alert-green';
      sumBox.innerHTML = `<div style="line-height:1.5;">
        <b>✔ ${dayLabel}:</b> खर्चा प्राप्ति <b>₹${kharchaIn.toLocaleString('en-IN')}</b> + फीस/अन्य <b>₹${feeOtherIn.toLocaleString('en-IN')}</b> = कुल आय <b style="color:var(--ok);">₹${totalIn.toLocaleString('en-IN')}</b><br>
        <b>💸 आज का व्यय:</b> <b style="color:var(--danger);">₹${totalOut.toLocaleString('en-IN')}</b> &nbsp;|&nbsp; <b>🏦 शुद्ध बचत:</b> <b style="color:#6D28D9;">${netDay < 0 ? '−' : ''}₹${Math.abs(netDay).toLocaleString('en-IN')}</b>${promCnt ? ` | 🤝 आश्वासन: <b>${promCnt}</b>` : ''}
      </div>`;
    } else {
      sumBox.className = 'alert-box alert-blue';
      sumBox.innerHTML = `<b>${dayLabel}:</b> अभी तक ₹0 आय व ₹0 व्यय दर्ज है। नीचे <b>🧾 खर्चा प्राप्ति</b>, <b>💵 फीस/आय</b> या <b>💸 आज का व्यय</b> भरें।`;
    }
  }

  // Tally Progress Bar (Goal -> Allocated -> Remaining)
  const progArea = document.getElementById('eihTallyProgressArea');
  const compBanner = document.getElementById('eihTallyCompleteBanner');
  if (progArea) {
    if (_eihTargetTotal > 0) {
      progArea.style.display = 'block';
      const rem = Math.max(0, Math.round((_eihTargetTotal - totalIn) * 100) / 100);
      const pct = Math.min(100, Math.round((totalIn / _eihTargetTotal) * 100));
      document.getElementById('eihTallyGoal').textContent = `₹${_eihTargetTotal.toLocaleString('en-IN')}`;
      document.getElementById('eihTallyAlloc').textContent = `₹${totalIn.toLocaleString('en-IN')}`;
      const remEl = document.getElementById('eihTallyRem');
      if (remEl) {
        remEl.textContent = rem > 0 ? `₹${rem.toLocaleString('en-IN')}` : '₹0 ✔';
        remEl.style.color = rem > 0 ? 'var(--danger)' : 'var(--ok)';
      }
      const bar = document.getElementById('eihTallyBarFill');
      if (bar) bar.style.width = `${pct}%`;

      if (compBanner) {
        if (totalIn > _eihTargetTotal) {
          const excess = Math.round((totalIn - _eihTargetTotal) * 100) / 100;
          compBanner.style.display = 'block';
          compBanner.className = 'alert-box alert-violet';
          compBanner.innerHTML = `<b>⚠ दर्ज आय लक्ष्य से ₹${excess.toLocaleString('en-IN')} अधिक है!</b> (दर्ज ₹${totalIn.toLocaleString('en-IN')} बनाम लक्ष्य ₹${_eihTargetTotal.toLocaleString('en-IN')})<br><div style="margin-top:6px; display:flex; gap:6px; flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" style="min-height:28px; padding:3px 9px; font-size:0.73rem;" onclick="setEihTargetToAlreadyRecorded()">✔ नया लक्ष्य ₹${totalIn.toLocaleString('en-IN')} स्वीकार करें</button><small style="align-self:center;">या नीचे प्रविष्टि ✏️ Edit / 🗑 Delete करें</small></div>`;
        } else if (rem === 0) {
          compBanner.style.display = 'block';
          compBanner.className = 'alert-box alert-green';
          compBanner.innerHTML = `<b>✔ लक्ष्य ₹${_eihTargetTotal.toLocaleString('en-IN')} का 100% मिलान पूर्ण!</b>`;
          const chk = document.getElementById('eihFinalConfirmChk');
          if (chk) chk.checked = true;
        } else {
          compBanner.style.display = 'none';
        }
      }
    } else {
      progArea.style.display = 'none';
      if (compBanner) compBanner.style.display = 'none';
    }
  }

  const cLbl = document.getElementById('eihFinalConfirmLabel');
  if (cLbl) {
    cLbl.innerHTML = totalIn > 0
      ? `<b>मैं पुष्टि करता हूँ कि ${dayLabel} की संपूर्ण आय (₹${totalIn.toLocaleString('en-IN')}) व व्यय (₹${totalOut.toLocaleString('en-IN')}) दर्ज हो चुके हैं।</b>`
      : `<b>मैं पुष्टि करता हूँ कि ${dayLabel} को कोई आय प्राप्त नहीं हुई (₹0)।</b>`;
  }

  // SEPARATE 2-COLUMN LIVE LEDGER: LEFT = खर्चा प्राप्ति + फीस/आय (INCOME) | RIGHT = आज का व्यय (OUTFLOW)!
  const listBox = document.getElementById('eihDayEntriesList');
  if (listBox) {
    const incRows = [];
    bd.expRecEntries.forEach(x => incRows.push(`<div class="v43-entry-row inc"><div style="flex:1; min-width:0;"><b>🧾 खर्चा प्राप्ति: ${escapeHtml(x.title)}</b><br><small style="color:var(--muted);">${escapeHtml(x.head)}${x.mode ? ' • ' + escapeHtml(x.mode) : ''}</small></div><div class="v43-entry-actions"><b style="color:var(--ok);">+₹${x.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('expense_rec', ${x.id})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('expense_rec', ${x.id})">🗑</button></div></div>`));
    bd.feeEntries.forEach(x => incRows.push(`<div class="v43-entry-row inc"><div style="flex:1; min-width:0;"><b>💵 फीस: ${escapeHtml(x.title)}</b> <small>(${escapeHtml(x.mode)})</small>${x.note ? '<br><small style="color:var(--muted);">' + escapeHtml(x.note) + '</small>' : ''}</div><div class="v43-entry-actions"><b style="color:var(--ok);">+₹${x.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('fee', ${x.feeId}, ${x.payIdx})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('fee', ${x.feeId}, ${x.payIdx})">🗑</button></div></div>`));
    bd.cbInEntries.forEach(x => incRows.push(`<div class="v43-entry-row inc"><div style="flex:1; min-width:0;"><b>💰 अन्य आय: ${escapeHtml(x.detail)}</b></div><div class="v43-entry-actions"><b style="color:var(--ok);">+₹${x.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('cb_in', ${x.id})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('cb_in', ${x.id})">🗑</button></div></div>`));

    const outRows = [];
    bd.cbOutEntries.forEach(x => outRows.push(`<div class="v43-entry-row exp"><div style="flex:1; min-width:0;"><b>💸 व्यय: ${escapeHtml(x.detail)}</b></div><div class="v43-entry-actions"><b style="color:var(--danger);">−₹${x.amt.toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('cb_out', ${x.id})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('cb_out', ${x.id})">🗑</button></div></div>`));

    const extraRows = [];
    bd.promEntries.forEach(p => extraRows.push(`<div class="v43-entry-row prom"><div style="flex:1; min-width:0;"><b>🤝 आश्वासन: ${escapeHtml(p.caseTitle || p.client)}</b><br><small style="color:var(--muted);">रिमाइंडर: ${niceDate(p.remindDate)}${p.note ? ' • ' + escapeHtml(p.note) : ''}</small></div><div class="v43-entry-actions"><b style="color:var(--accent);">₹${parseMoneyAmount(p.amount).toLocaleString('en-IN')}</b><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openQuickMoneyEditModal('promise', '${escapeHtml(p.id)}')">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteQuickMoneyEntry('promise', '${escapeHtml(p.id)}')">🗑</button></div></div>`));
    for (const c of tasks.filter(x => x && x.type === 'court' && Array.isArray(x.history))) {
      c.history.forEach((h, hIdx) => {
        if (h && h.date === iso && h.isProceeding) {
          extraRows.push(`<div class="v43-entry-row" style="border-left:3.5px solid var(--primary);"><div style="flex:1; min-width:0;"><b>⚖️ कार्यवाही: ${escapeHtml(c.title)}</b><br><small style="color:var(--muted);">${escapeHtml(h.todayWork || h.orderSummary || '')}${h.stage ? ' • नई स्टेज: ' + escapeHtml(h.stage) : ''}${h.nextDate ? ' → ' + niceDate(h.nextDate) : ''}</small></div><div class="v43-entry-actions"><button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="openCaseProceedingModal(${c.id}, ${hIdx})">✏️</button><button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteProceedingHistoryItem(${c.id}, ${hIdx})">🗑</button></div></div>`);
        }
      });
    }

    if (incRows.length || outRows.length || extraRows.length) {
      listBox.innerHTML = `<div class="eih-dual-ledger">
        <div class="eih-col-box inc-col">
          <div class="eih-col-hdr"><span style="color:var(--ok);">💰 आय (खर्चा प्राप्ति + फीस)</span><b style="color:var(--ok);">+₹${totalIn.toLocaleString('en-IN')}</b></div>
          <div style="max-height:175px; overflow-y:auto;">${incRows.length ? incRows.join('') : '<div style="font-size:0.78rem; color:var(--muted);">कोई आय दर्ज नहीं</div>'}</div>
        </div>
        <div class="eih-col-box out-col">
          <div class="eih-col-hdr"><span style="color:var(--danger);">💸 आज का व्यय (अलग कॉलम)</span><b style="color:var(--danger);">−₹${totalOut.toLocaleString('en-IN')}</b></div>
          <div style="max-height:175px; overflow-y:auto;">${outRows.length ? outRows.join('') : '<div style="font-size:0.78rem; color:var(--muted);">कोई व्यय दर्ज नहीं</div>'}</div>
        </div>
      </div>${extraRows.length ? `<div style="margin-top:8px;">${extraRows.join('')}</div>` : ''}`;
    } else {
      listBox.innerHTML = '';
    }
  }
  renderEihProcDayChecklist();
}

function addEihKharchaPraptiItem() {
  if (!acquireMoneyLock()) return;
  const iso = _eihTargetDate || todayStr(0);
  const selVal = document.getElementById('eihKhCaseSelect')?.value || '__MISC__';
  const head = (document.getElementById('eihKhHeadInput')?.value || '').trim() || 'पेशी खर्चा प्राप्ति';
  const amt = parseMoneyAmount(document.getElementById('eihKhAmtInput')?.value);
  const mode = document.getElementById('eihKhModeSelect')?.value || 'Cash';
  const miscDesc = (document.getElementById('eihKhMiscDesc')?.value || '').trim();

  if (amt <= 0) { showToast('कृपया प्राप्त खर्चा राशि (₹) भरें।'); document.getElementById('eihKhAmtInput')?.focus(); return; }

  let cObj = null;
  if (selVal.startsWith('CASE:')) cObj = tasks.find(x => x.id === Number(selVal.slice(5))) || null;
  if (!cObj && !miscDesc) {
    showToast('कृपया पक्षकार / फुटकर कार्य का नाम लिखें।');
    document.getElementById('eihKhMiscDesc')?.focus();
    return;
  }

  hapticTap(14);
  const labelName = cObj ? cObj.title : miscDesc;
  expenseLedger.unshift({
    id: Date.now(),
    caseId: cObj ? cObj.id : null,
    client: cObj ? cObj.title : 'Miscellaneous',
    miscDetail: cObj ? '' : miscDesc,
    phone: cObj ? (cObj.phone || '') : '',
    head,
    amount: amt,
    date: iso,
    recordedAt: new Date().toISOString(),
    status: 'paid',
    mode
  });
  storeSet('asr_v5_expenses', expenseLedger);
  ['eihKhAmtInput', 'eihKhMiscDesc', 'eihKhCaseSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  recordPrincipalAudit('finance', `दैनिक मिलान — खर्चा प्राप्ति (आय): ${labelName} — ${head} (+₹${amt}, ${mode})`, cObj ? cObj.id : null, labelName);
  refreshAllAfterMoneyMutation();
  autoSyncToCloud();
  showToast(`✔ खर्चा प्राप्ति (दैनिक आय) +₹${amt.toLocaleString('en-IN')} दर्ज!`);
}

async function addEihIncomeItem() {
  if (!acquireMoneyLock()) return;
  const iso = _eihTargetDate || todayStr(0);
  const selVal = document.getElementById('eihIncCaseSelect')?.value || '__MISC__';
  const head = document.getElementById('eihIncHeadSelect')?.value || 'fee';
  const amt = parseMoneyAmount(document.getElementById('eihIncAmtInput')?.value);
  const mode = document.getElementById('eihIncModeSelect')?.value || 'Cash';
  const clientInp = (document.getElementById('eihIncClientInput')?.value || '').trim();
  const noteInp = (document.getElementById('eihIncNoteInput')?.value || '').trim();
  const miscDesc = (document.getElementById('eihIncMiscDesc')?.value || '').trim();

  if (amt <= 0) { showToast('कृपया प्राप्त राशि (₹) भरें।'); document.getElementById('eihIncAmtInput')?.focus(); return; }

  let cObj = null;
  if (selVal.startsWith('CASE:')) cObj = tasks.find(x => x.id === Number(selVal.slice(5))) || null;
  if (!cObj && !miscDesc && !clientInp) {
    showToast('कृपया विविध / अन्य आय का विवरण या पक्षकार का नाम लिखें।');
    document.getElementById('eihIncMiscDesc')?.focus();
    return;
  }

  hapticTap(14);
  const labelName = cObj ? cObj.title : (miscDesc || clientInp || 'विविध आय');
  const partyLabel = clientInp || (cObj ? cObj.person : '') || miscDesc || 'पक्षकार';

  if (head === 'fee' && cObj) {
    const existing = getFeesForCase(cObj);
    if (existing.length) {
      existing[0].caseId = cObj.id;
      existing[0].payments = Array.isArray(existing[0].payments) ? existing[0].payments : [];
      existing[0].payments.push({ date: iso, recordedAt: new Date().toISOString(), amt, mode, note: noteInp || `दैनिक मिलान (${partyLabel})` });
      existing[0].receivedFee = Math.round(existing[0].payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
      if (parseMoneyAmount(existing[0].totalFee) < existing[0].receivedFee) existing[0].totalFee = existing[0].receivedFee;
    } else {
      feeLedger.unshift({
        id: Date.now(), caseId: cObj.id, client: cObj.title, miscDetail: '', phone: cObj.phone || '',
        totalFee: amt, receivedFee: amt, date: iso, recordedAt: new Date().toISOString(), mode, note: noteInp || `दैनिक मिलान (${partyLabel})`,
        payments: [{ date: iso, recordedAt: new Date().toISOString(), amt, mode, note: noteInp || `दैनिक मिलान (${partyLabel})` }]
      });
    }
    storeSet('asr_v5_fees', feeLedger);
    recordPrincipalAudit('finance', `दैनिक मिलान — फीस प्राप्त: ${cObj.title} (+₹${amt}, ${mode})`, cObj.id, cObj.title);
    syncFeeUpdateToClients(cObj.id, cObj.title, cObj.phone);
  } else {
    const titleStr = cObj
      ? `${cObj.title} — ${noteInp || 'चैंबर आय'} (${mode})`
      : `${miscDesc || 'विविध आय'}${clientInp ? ' — ' + clientInp : ''}${noteInp ? ' (' + noteInp + ')' : ''} (${mode})`;
    cashbook.unshift({
      id: Date.now(), type: 'in', date: iso, recordedAt: new Date().toISOString(),
      caseId: cObj ? cObj.id : null, caseTitle: cObj ? cObj.title : '', client: partyLabel,
      title: titleStr, amount: amt
    });
    storeSet('asr_v8_cashbook', cashbook);
    recordPrincipalAudit('finance', `दैनिक मिलान — अन्य आय दर्ज: ${titleStr} (+₹${amt})`, cObj ? cObj.id : null, labelName);
    autoSyncToCloud();
  }

  ['eihIncAmtInput', 'eihIncNoteInput', 'eihIncMiscDesc', 'eihIncCaseSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  refreshAllAfterMoneyMutation();
  showToast(`✔ ₹${amt.toLocaleString('en-IN')} (${labelName}) दर्ज हो गया!`);
}

function addEihExpenseItem() {
  if (!acquireMoneyLock()) return;
  const iso = _eihTargetDate || todayStr(0);
  const selVal = document.getElementById('eihExpCaseSelect')?.value || '__OTHER_EXP__';
  const otherDesc = (document.getElementById('eihExpOtherDesc')?.value || '').trim();
  const amt = parseMoneyAmount(document.getElementById('eihExpAmtInput')?.value);
  const note = (document.getElementById('eihExpNoteInput')?.value || '').trim();

  if (amt <= 0) { showToast('कृपया व्यय राशि (₹) भरें।'); document.getElementById('eihExpAmtInput')?.focus(); return; }

  let cObj = null;
  if (selVal.startsWith('CASE:')) cObj = tasks.find(x => x.id === Number(selVal.slice(5))) || null;
  if (!cObj && !otherDesc) {
    showToast('कृपया आज के व्यय का विवरण लिखें।');
    document.getElementById('eihExpOtherDesc')?.focus();
    return;
  }

  hapticTap(12);
  const titleStr = cObj
    ? `मुकदमा व्यय: ${cObj.title}${note ? ' — ' + note : ''}`
    : `${otherDesc}${note ? ' (' + note + ')' : ''}`;

  cashbook.unshift({
    id: Date.now() + 1, type: 'out', date: iso, recordedAt: new Date().toISOString(),
    caseId: cObj ? cObj.id : null, caseTitle: cObj ? cObj.title : '',
    title: titleStr, amount: amt
  });
  storeSet('asr_v8_cashbook', cashbook);
  ['eihExpAmtInput', 'eihExpNoteInput', 'eihExpOtherDesc', 'eihExpCaseSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  recordPrincipalAudit('finance', `दैनिक मिलान — आज का व्यय दर्ज: ${titleStr} (−₹${amt})`, cObj ? cObj.id : null, cObj ? cObj.title : otherDesc);
  refreshAllAfterMoneyMutation();
  autoSyncToCloud();
  showToast(`✔ आज का व्यय −₹${amt.toLocaleString('en-IN')} दर्ज हो गया!`);
}

function addEihFeePromise() {
  const iso = _eihTargetDate || todayStr(0);
  const selVal = document.getElementById('eihPromCaseSelect')?.value || '__OTHER_PROM__';
  const client = (document.getElementById('eihPromClientInput')?.value || '').trim();
  const amt = Number(document.getElementById('eihPromAmtInput')?.value || 0);
  const note = (document.getElementById('eihPromNoteInput')?.value || '').trim();

  let cObj = null;
  if (selVal.startsWith('CASE:')) cObj = tasks.find(x => x.id === Number(selVal.slice(5))) || null;

  if (!client && !cObj) { showToast('मुवक्किल या मुकदमे का नाम चुनें।'); return; }
  if (amt <= 0) { showToast('आश्वासित बकाया राशि (₹) भरें।'); document.getElementById('eihPromAmtInput')?.focus(); return; }

  let remindDate = todayStr(3);
  if (_eihPromRemMode === 'custom_date') {
    remindDate = document.getElementById('eihPromCustomDate')?.value || todayStr(3);
  } else if (cObj && cObj.date && cObj.date >= todayStr(0)) {
    remindDate = cObj.date;
  } else {
    remindDate = document.getElementById('eihPromCustomDate')?.value || todayStr(3);
  }

  hapticTap(14);
  const promObj = {
    id: 'fp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    caseId: cObj ? cObj.id : null,
    caseTitle: cObj ? cObj.title : '',
    client: client || (cObj ? (cObj.person || cObj.title) : 'पक्षकार'),
    phone: cObj ? (cObj.phone || '') : '',
    amount: amt,
    note: note || 'बकाया भुगतान आश्वासन',
    remindMode: _eihPromRemMode,
    remindDate,
    createdAt: iso,
    status: 'pending'
  };
  feePromises.unshift(promObj);
  storeSet('asr_v43_promises', feePromises);
  ['eihPromAmtInput', 'eihPromNoteInput', 'eihPromCaseSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderFeePromiseBanner(); renderDiary();
  recordPrincipalAudit('finance', `🤝 बकाया आश्वासन दर्ज: ${promObj.caseTitle || promObj.client} (₹${amt} • रिमाइंडर: ${niceDate(remindDate)})`, promObj.caseId, promObj.caseTitle || promObj.client);
  autoSyncToCloud();
  refreshEihUiState();
  showToast(`🤝 ₹${amt.toLocaleString('en-IN')} का आश्वासन सेव — ${niceDate(remindDate)} को याद दिलाया जाएगा!`);
}

function closeEveningIncomeHoldModal() {
  const ov = document.getElementById('eveningIncomeHoldOverlay');
  if (ov) ov.classList.remove('open');
}

function snoozeEveningHold10Min() {
  hapticTap(10);
  const tenMinsMs = 10 * 60 * 1000;
  settings.eveningHoldSnoozeUntil = Date.now() + tenMinsMs;
  storeSet('sarthi_v3_settings', settings);
  closeEveningIncomeHoldModal();
  clearTimeout(_eihSnoozeTimer);
  _eihSnoozeTimer = setTimeout(() => { checkEveningIncomeHold(); }, tenMinsMs + 500);
  showToast('⏳ ऐप अभी चालू है — ठीक 10 मिनट बाद आय-व्यय मिलान पुनः याद दिलाया जाएगा।');
}

function finalizeDailyReconciliation() {
  const iso = _eihTargetDate || todayStr(0);
  const mb = getDateMoneyBreakdown(iso);
  const totalIn = Number(mb.totalIn || 0);
  const totalOut = Number(mb.cbOutSum || 0);

  if (_eihTargetTotal > 0 && totalIn < _eihTargetTotal) {
    const rem = _eihTargetTotal - totalIn;
    showToast(`⚠ लक्ष्य ₹${_eihTargetTotal.toLocaleString('en-IN')} में से ₹${rem.toLocaleString('en-IN')} का मिलान शेष है — कृपया शेष राशि दर्ज करें या लक्ष्य हटाएँ।`);
    switchEihWorkspaceTab('income');
    return;
  }

  const chk = document.getElementById('eihFinalConfirmChk');
  if (!chk || !chk.checked) {
    showToast('कृपया नीचे दिए गए पुष्टि बॉक्स (☑) पर टिक करके दैनिक मिलान की पुष्टि करें।');
    return;
  }

  hapticTap(15);
  settings.reconciledDates = settings.reconciledDates || {};
  settings.reconciledDates[iso] = {
    status: 'closed',
    totalIn,
    totalOut,
    closedAt: new Date().toISOString()
  };
  if (iso === todayStr(0)) settings.eveningHoldClosedDate = iso;
  settings.eveningHoldSnoozeUntil = 0;
  storeSet('sarthi_v3_settings', settings);

  recordPrincipalAudit('finance', `✔ दैनिक मिलान पूर्ण (${niceDate(iso)}): कुल आय ₹${totalIn.toLocaleString('en-IN')} • व्यय ₹${totalOut.toLocaleString('en-IN')}`, null, '');
  autoSyncToCloud();

  // If user just closed YESTERDAY during evening hours, check if TODAY also still needs closing!
  const today = todayStr(0);
  const [hh, mm] = String(settings.eveningHoldTime || '18:00').split(':').map(Number);
  const now = new Date();
  const isEveningNow = (now.getHours() * 60 + now.getMinutes()) >= ((hh || 18) * 60 + (mm || 0));

  if (iso === todayStr(-1) && isEveningNow && !isDateReconciled(today)) {
    showToast(`✔ कल (${niceDate(iso)}) का मिलान पूर्ण! अब आज (${niceDate(today)}) का विवरण देखें।`);
    openEveningIncomeHoldModal(_eihManualOpen, today);
    return;
  }

  closeEveningIncomeHoldModal();
  renderDashboard(); renderAccountsAll();
  showToast(`✔ ${niceDate(iso)} का दैनिक आय-व्यय मिलान सफलतापूर्वक पूर्ण हो गया!`);
}

function openEveningIncomeHoldModal(manual = false, forceDate = null, preselectCaseId = null) {
  const ov = document.getElementById('eveningIncomeHoldOverlay'); if (!ov) return;
  _eihManualOpen = Boolean(manual);
  const today = todayStr(0);
  const yesterday = todayStr(-1);
  const yestPending = (yesterday >= (settings.reconcileStartDate || today)) && !isDateReconciled(yesterday);

  _eihTargetDate = forceDate || (!manual && yestPending ? yesterday : today);
  _eihTargetTotal = 0;
  const tInp = document.getElementById('eihTargetTotalInput');
  if (tInp) tInp.value = '';
  const chk = document.getElementById('eihFinalConfirmChk');
  if (chk) chk.checked = false;

  // Show manual close X button if user opened it manually from Settings/Tools
  const xBtn = document.getElementById('eihManualCloseBtn');
  if (xBtn) xBtn.style.display = manual ? 'inline-flex' : 'none';

  // Show Yesterday | Today switcher whenever yesterday is pending OR user opened manually
  const swBar = document.getElementById('eihDateSwitcherBar');
  if (swBar) {
    const showSw = yestPending || manual;
    swBar.style.display = showSw ? 'flex' : 'none';
    const bPrev = document.getElementById('eihSwPrevBtn');
    const bTod = document.getElementById('eihSwTodayBtn');
    if (bPrev) {
      bPrev.textContent = yestPending ? '⚠ कल (लंबित)' : '📅 कल (Yesterday)';
      bPrev.classList.toggle('active', _eihTargetDate === yesterday);
    }
    if (bTod) bTod.classList.toggle('active', _eihTargetDate === today);
  }

  ['eihIncCaseSearch', 'eihExpCaseSearch', 'eihPromCaseSearch', 'eihIncAmtInput', 'eihIncNoteInput', 'eihIncMiscDesc', 'eihExpAmtInput', 'eihExpNoteInput', 'eihExpOtherDesc', 'eihPromAmtInput', 'eihPromNoteInput'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });

  ['eihKhCaseSearch', 'eihKhAmtInput', 'eihKhMiscDesc'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  switchEihWorkspaceTab('kharcha_in');
  setEihPromReminderMode('next_hearing');
  populateEihCaseDropdown('kharcha_in', preselectCaseId);
  populateEihCaseDropdown('income', preselectCaseId);
  populateEihCaseDropdown('expense', preselectCaseId);
  populateEihCaseDropdown('promise', preselectCaseId);
  populateEihCaseDropdown('proceeding', preselectCaseId);
  refreshEihUiState();
  ov.classList.add('open');
}

function checkEveningIncomeHold() {
  if (isSharedAssociateMode()) return;
  if (settings.eveningHoldEnabled === false) return;
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) return;

  // Respect 10-minute snooze pause!
  if (settings.eveningHoldSnoozeUntil && Date.now() < Number(settings.eveningHoldSnoozeUntil)) {
    const remMs = Number(settings.eveningHoldSnoozeUntil) - Date.now();
    clearTimeout(_eihSnoozeTimer);
    _eihSnoozeTimer = setTimeout(() => { checkEveningIncomeHold(); }, Math.min(remMs + 400, 610000));
    return;
  }

  const today = todayStr(0);
  const yesterday = todayStr(-1);
  const startDt = settings.reconcileStartDate || today;

  // 1. NEXT-DAY MORNING / EVENING CATCH-UP: If yesterday was NEVER reconciled -> Prompt for yesterday FIRST!
  if (yesterday >= startDt && !isDateReconciled(yesterday)) {
    openEveningIncomeHoldModal(false, yesterday);
    return;
  }

  // 2. TODAY EVENING CHECK: At or after evening cutoff time (default 18:00)
  if (isDateReconciled(today)) return;
  const [hh, mm] = String(settings.eveningHoldTime || '18:00').split(':').map(Number);
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const cutoffMins = (hh || 18) * 60 + (mm || 0);
  if (nowMins >= cutoffMins) {
    openEveningIncomeHoldModal(false, today);
  }
}

// Check on boot, every 20 seconds (ensures exact 10-min snooze wake-up!), and on returning to app!
setTimeout(() => checkEveningIncomeHold(), 2200);
setInterval(() => { if (!document.hidden) checkEveningIncomeHold(); }, 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(checkEveningIncomeHold, 600); });


// -------------------- 24H-2. v44 UNIVERSAL EDIT/DELETE ENGINE + CASE STAGE PROGRESSION & PROCEEDING TIMELINE --------------------
function suggestNextLegalStage(curStage) {
  const s = String(curStage || '').toLowerCase();
  if (!s) return '';
  if (/समन|summon|तामीला|notice/.test(s)) return 'हाजिरी / जवाबदावा (WS/Objection)';
  if (/हाजिरी|appearance/.test(s)) return 'जवाबदावा / आपत्ति (WS/Objection)';
  if (/जवाब|ws|written|आपत्ति|objection/.test(s)) return 'आरोप विरचन / वाद बिंदु (Charge/Issues)';
  if (/आरोप|charge|issues|वाद बिंदु/.test(s)) return 'अभियोजन साक्ष्य (PE)';
  if (/जमानत|bail/.test(s)) return 'आरोप विरचन (Charge)';
  if (/साक्ष्य|evidence|\bpe\b/.test(s) && !/प्रतिरक्षा|\bde\b/.test(s)) return 'जिरह (Cross Examination)';
  if (/जिरह|cross/.test(s)) return 'बयान 313 CrPC / 351 BNSS';
  if (/313|351|अभियुक्त बयान/.test(s)) return 'प्रतिरक्षा साक्ष्य (DE)';
  if (/प्रतिरक्षा|\bde\b|defence/.test(s)) return 'अंतिम बहस (Final Arguments)';
  if (/बहस|argument/.test(s)) return 'आदेश / निर्णय (Order/Judgment)';
  return curStage;
}

function renderEihProcDayChecklist() {
  const box = document.getElementById('eihProcDayChecklist');
  if (!box) return;
  const iso = _eihTargetDate || todayStr(0);
  const { listedOnDate } = getPriorityCasesForDate(iso, '');
  if (!listedOnDate.length) {
    box.innerHTML = `<div style="font-size:0.78rem; color:var(--muted); font-weight:600;">इस तिथि पर कोई पूर्व-नियत पेशी नहीं है — आप नीचे से किसी भी मुकदमे की कार्यवाही व स्टेज अपडेट कर सकते हैं।</div>`;
    return;
  }
  const updatedCnt = listedOnDate.filter(c => c.lastProceedingDate === iso || (Array.isArray(c.history) && c.history.some(h => h && h.date === iso && h.isProceeding))).length;
  box.innerHTML = `<div style="font-size:0.78rem; font-weight:800; color:var(--text-strong); margin-bottom:5px;">⚖️ आज की पेशी कार्यवाही स्थिति: <span style="color:${updatedCnt === listedOnDate.length ? 'var(--ok)' : 'var(--primary)'};">${updatedCnt}/${listedOnDate.length} अपडेटेड</span> (टैप कर चुनें):</div>`
    + `<div>` + listedOnDate.map(c => {
      const done = c.lastProceedingDate === iso || (Array.isArray(c.history) && c.history.some(h => h && h.date === iso && h.isProceeding));
      return `<button type="button" class="v44-day-case-chip ${done ? 'done' : 'pend'}" onclick="selectEihProcCase(${c.id})">${done ? '✔' : '⏳'} ${escapeHtml(c.title.slice(0, 26))}</button>`;
    }).join('') + `</div>`;
}

function selectEihProcCase(caseId) {
  const sel = document.getElementById('eihProcCaseSelect');
  if (sel) {
    sel.value = 'CASE:' + caseId;
    onEihProcCaseChange();
  }
}

function onEihProcCaseChange() {
  const val = document.getElementById('eihProcCaseSelect')?.value || '';
  const prevBox = document.getElementById('eihProcPrevBox');
  const stageInp = document.getElementById('eihProcNextStageInput');
  const dtInp = document.getElementById('eihProcNextDateInput');
  if (!val.startsWith('CASE:')) {
    if (prevBox) prevBox.innerHTML = 'ऊपर से कोई मुकदमा चुनें।';
    return;
  }
  const c = tasks.find(x => x.id === Number(val.slice(5)));
  if (!c) return;
  if (prevBox) {
    prevBox.innerHTML = `<b>पहले की स्थिति (${escapeHtml(c.title)}):</b><br>`
      + `• वर्तमान स्टेज: <b style="color:var(--primary);">${escapeHtml(c.stage || 'दर्ज नहीं')}</b> • नियत तिथि: <b>${niceDate(c.date)}</b>`
      + (c.lastOrderSummary ? `<br>• पिछली कार्यवाही: <b>${escapeHtml(c.lastOrderSummary)}</b>` : '');
  }
  if (stageInp) stageInp.value = suggestNextLegalStage(c.stage || '');
  if (dtInp && !dtInp.value) dtInp.value = getNext7WorkingDays(todayStr(0), false)[0].iso;
}

function saveEihProceedingUpdate() {
  const val = document.getElementById('eihProcCaseSelect')?.value || '';
  if (!val.startsWith('CASE:')) { showToast('पहले ऊपर से कोई मुकदमा चुनें।'); return; }
  const c = tasks.find(x => x.id === Number(val.slice(5)));
  if (!c) return;
  const work = (document.getElementById('eihProcWorkInput')?.value || '').trim();
  const newStage = (document.getElementById('eihProcNextStageInput')?.value || '').trim();
  const nextDt = (document.getElementById('eihProcNextDateInput')?.value || '').trim();
  if (!work && !newStage) {
    showToast('कृपया आज की कार्यवाही या नई स्टेज लिखें।');
    document.getElementById('eihProcWorkInput')?.focus();
    return;
  }

  hapticTap(14);
  ensureCaseSecurityKeys(c);
  const iso = _eihTargetDate || todayStr(0);
  const prevStage = c.stage || '';
  const finalStage = newStage || prevStage || 'पेशी';
  const finalWork = work || `स्टेज अपडेट: ${finalStage}`;

  c.history = Array.isArray(c.history) ? c.history : [];
  const exIdx = c.history.findIndex(h => h && h.date === iso && h.isProceeding);
  const entry = {
    id: 'h_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    isProceeding: true,
    date: iso,
    prevStage,
    stage: finalStage,
    todayWork: finalWork,
    orderSummary: finalWork,
    nextDate: nextDt || c.date || '',
    updatedAt: new Date().toISOString()
  };
  if (exIdx !== -1) c.history[exIdx] = entry;
  else c.history.push(entry);

  c.lastProceedingDate = iso;
  c.stage = finalStage;
  c.lastOrderSummary = finalWork;
  if (nextDt) { c.date = nextDt; c.status = 'pending'; }

  storeSet('sarthi_v3_tasks', tasks);
  ['eihProcWorkInput', 'eihProcCaseSearch'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview();
  syncRemindersToSW();
  recordPrincipalAudit('case', `⚖️ कार्यवाही व स्टेज अपडेट (${niceDate(iso)}): ${c.title} | ${finalWork}${prevStage !== finalStage ? ` [${prevStage || '-'} → ${finalStage}]` : ''}${nextDt ? ' → अगली तिथि: ' + niceDate(nextDt) : ''}`, c.id, c.title);
  autoSyncToCloud(c.id, null, { type: 'date_update', caseTitle: c.title, date: c.date, stage: c.stage, at: new Date().toISOString() });
  refreshEihUiState();
  onEihProcCaseChange();
  showToast(`✔ ${c.title} की आज की कार्यवाही व नई स्टेज (${finalStage}) दर्ज हो गई!`);
}

// ==================== UNIVERSAL FINANCIAL EDIT / DELETE MODAL ENGINE ====================
function openQuickMoneyEditModal(kind, id, payIdx = -1) {
  hapticTap(10);
  _qmeCtx = { kind, id, payIdx: Number(payIdx) };
  const hEl = document.getElementById('qmeHeading');
  const subEl = document.getElementById('qmeSubLabel');
  const amtEl = document.getElementById('qmeAmtInput');
  const dtEl = document.getElementById('qmeDateInput');
  const dtLbl = document.getElementById('qmeDateLabel');
  const modeWrap = document.getElementById('qmeModeWrap');
  const modeSel = document.getElementById('qmeModeSelect');
  const cliWrap = document.getElementById('qmeClientWrap');
  const cliEl = document.getElementById('qmeClientInput');
  const descLbl = document.getElementById('qmeDescLabel');
  const descEl = document.getElementById('qmeDescInput');

  modeWrap.style.display = 'none';
  cliWrap.style.display = 'none';
  dtLbl.textContent = 'तिथि (Date)';
  descLbl.textContent = 'विवरण / टिप्पणी';

  if (kind === 'fee') {
    const f = feeLedger.find(x => Number(x.id) === Number(id)); if (!f) return;
    const p = (payIdx >= 0 && Array.isArray(f.payments) && f.payments[payIdx]) ? f.payments[payIdx] : null;
    hEl.textContent = '✏️ फीस प्रविष्टि एडिट करें';
    subEl.textContent = `मुकदमा / पक्षकार: ${f.miscDetail || f.client}`;
    amtEl.value = p ? parseMoneyAmount(p.amt) : parseMoneyAmount(f.receivedFee);
    dtEl.value = (p ? p.date : f.date) || todayStr(0);
    modeWrap.style.display = 'block';
    modeSel.value = (p ? p.mode : f.mode) || 'Cash';
    descEl.value = (p ? p.note : f.note) || '';
  } else if (kind === 'expense_rec') {
    const e = expenseLedger.find(x => Number(x.id) === Number(id)); if (!e) return;
    hEl.textContent = '✏️ खर्चा प्राप्ति (दैनिक आय) एडिट करें';
    subEl.textContent = `पक्षकार: ${e.miscDetail || e.client}`;
    amtEl.value = parseMoneyAmount(e.amount);
    dtEl.value = e.date || todayStr(0);
    modeWrap.style.display = 'block';
    modeSel.value = e.mode || 'Cash';
    descLbl.textContent = 'खर्चा प्राप्ति विवरण (Head)';
    descEl.value = e.head || '';
  } else if (kind === 'cb_in' || kind === 'cb_out') {
    const c = cashbook.find(x => Number(x.id) === Number(id)); if (!c) return;
    hEl.textContent = kind === 'cb_in' ? '✏️ अन्य चैंबर आय एडिट करें' : '✏️ आज / दफ़्तर व्यय एडिट करें';
    subEl.textContent = c.caseTitle ? `मुकदमा: ${c.caseTitle}` : (kind === 'cb_in' ? 'अन्य विविध आय' : 'दफ़्तर / दैनिक व्यय');
    amtEl.value = parseMoneyAmount(c.amount);
    dtEl.value = c.date || todayStr(0);
    descLbl.textContent = 'विवरण (Particulars)';
    descEl.value = c.title || '';
  } else if (kind === 'promise') {
    const p = (feePromises || []).find(x => String(x.id) === String(id)); if (!p) return;
    hEl.textContent = '✏️ बकाया आश्वासन एडिट करें';
    subEl.textContent = p.caseTitle ? `मुकदमा: ${p.caseTitle}` : 'भुगतान आश्वासन';
    amtEl.value = parseMoneyAmount(p.amount);
    dtLbl.textContent = 'रिमाइंडर तिथि';
    dtEl.value = p.remindDate || todayStr(0);
    cliWrap.style.display = 'block';
    cliEl.value = p.client || '';
    descEl.value = p.note || '';
  }
  openModal('quickMoneyEditModal');
  setTimeout(() => { try { amtEl.focus(); amtEl.select(); } catch (e) {} }, 60);
}

async function saveQuickMoneyEdit() {
  if (!_qmeCtx) return;
  if (!acquireMoneyLock()) return;
  const { kind, id, payIdx } = _qmeCtx;
  const newAmt = parseMoneyAmount(document.getElementById('qmeAmtInput')?.value);
  const newDate = document.getElementById('qmeDateInput')?.value || todayStr(0);
  const newMode = document.getElementById('qmeModeSelect')?.value || 'Cash';
  const newDesc = (document.getElementById('qmeDescInput')?.value || '').trim();
  const newCli = (document.getElementById('qmeClientInput')?.value || '').trim();

  if (newAmt <= 0) { showToast('कृपया सही राशि (₹) भरें — हटाने के लिए डिलीट दबाएँ।'); return; }
  hapticTap(14);

  if (kind === 'fee') {
    const f = feeLedger.find(x => Number(x.id) === Number(id)); if (!f) return;
    if (payIdx >= 0 && Array.isArray(f.payments) && f.payments[payIdx]) {
      f.payments[payIdx].amt = newAmt;
      f.payments[payIdx].date = newDate;
      f.payments[payIdx].mode = newMode;
      f.payments[payIdx].note = newDesc;
    } else {
      f.payments = [{ date: newDate, recordedAt: new Date().toISOString(), amt: newAmt, mode: newMode, note: newDesc || 'Fee Received' }];
      f.date = newDate;
      f.mode = newMode;
      f.note = newDesc;
    }
    f.receivedFee = Math.round(f.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
    if (parseMoneyAmount(f.totalFee) < f.receivedFee) f.totalFee = f.receivedFee;
    storeSet('asr_v5_fees', feeLedger);
    recordPrincipalAudit('finance', `✏️ फीस प्रविष्टि एडिट की: ${f.client} → ₹${newAmt} (${niceDate(newDate)})`, f.caseId, f.client);
    closeModal('quickMoneyEditModal');
    refreshAllAfterMoneyMutation();
    showToast(`✔ फीस अपडेट: ₹${newAmt.toLocaleString('en-IN')} तुरंत लागू!`);
    syncFeeUpdateToClients(f.caseId, f.client, f.phone);
    return;
  } else if (kind === 'expense_rec') {
    const e = expenseLedger.find(x => Number(x.id) === Number(id)); if (!e) return;
    e.amount = newAmt;
    e.date = newDate;
    e.mode = newMode;
    if (newDesc) e.head = newDesc;
    storeSet('asr_v5_expenses', expenseLedger);
    recordPrincipalAudit('finance', `✏️ खर्चा प्राप्ति एडिट की: ${e.head} → ₹${newAmt}`, e.caseId, e.client);
  } else if (kind === 'cb_in' || kind === 'cb_out') {
    const c = cashbook.find(x => Number(x.id) === Number(id)); if (!c) return;
    c.amount = newAmt;
    c.date = newDate;
    if (newDesc) c.title = newDesc;
    storeSet('asr_v8_cashbook', cashbook);
    recordPrincipalAudit('finance', `✏️ कैशबुक प्रविष्टि एडिट की: ${c.title} → ₹${newAmt}`, c.caseId, c.caseTitle || c.title);
  } else if (kind === 'promise') {
    const p = (feePromises || []).find(x => String(x.id) === String(id)); if (!p) return;
    p.amount = newAmt; p.remindDate = newDate; if (newCli) p.client = newCli; p.note = newDesc || p.note;
    storeSet('asr_v43_promises', feePromises);
    recordPrincipalAudit('finance', `✏️ बकाया आश्वासन एडिट किया: ${p.caseTitle || p.client} → ₹${newAmt} (${niceDate(newDate)})`, p.caseId, p.caseTitle || p.client);
  }

  closeModal('quickMoneyEditModal');
  refreshAllAfterMoneyMutation();
  autoSyncToCloud();
  showToast(`✔ प्रविष्टि ₹${newAmt.toLocaleString('en-IN')} तुरंत अपडेट हो गई!`);
}

async function deleteQuickMoneyEntry(kind, id, payIdx = -1) {
  if (!confirm('क्या आप इस प्रविष्टि को डिलीट करना चाहते हैं?')) return;
  hapticTap(14);
  if (kind === 'fee') {
    const f = feeLedger.find(x => Number(x.id) === Number(id)); if (!f) return;
    let removedAmt = 0;
    if (payIdx >= 0 && Array.isArray(f.payments) && f.payments[payIdx]) {
      removedAmt = parseMoneyAmount(f.payments[payIdx].amt);
      f.payments.splice(payIdx, 1);
      f.receivedFee = Math.round(f.payments.reduce((s, p) => s + parseMoneyAmount(p.amt), 0) * 100) / 100;
      if (f.payments.length === 0 && parseMoneyAmount(f.totalFee) <= removedAmt) {
        softDeleteToTrash('fee', f);
        feeLedger = feeLedger.filter(x => Number(x.id) !== Number(id));
      }
    } else {
      removedAmt = parseMoneyAmount(f.receivedFee);
      softDeleteToTrash('fee', f);
      feeLedger = feeLedger.filter(x => Number(x.id) !== Number(id));
    }
    storeSet('asr_v5_fees', feeLedger);
    recordPrincipalAudit('finance', `🗑 फीस प्रविष्टि डिलीट की: ${f.client} (−₹${removedAmt})`, f.caseId, f.client);
    closeModal('quickMoneyEditModal');
    refreshAllAfterMoneyMutation();
    showToast(`🗑 ₹${removedAmt.toLocaleString('en-IN')} फीस प्रविष्टि तुरंत हटा दी गई!`);
    syncFeeUpdateToClients(f.caseId, f.client, f.phone);
    return;
  } else if (kind === 'expense_rec') {
    const oldE = expenseLedger.find(x => Number(x.id) === Number(id));
    if (oldE) softDeleteToTrash('expense', oldE);
    expenseLedger = expenseLedger.filter(x => Number(x.id) !== Number(id));
    storeSet('asr_v5_expenses', expenseLedger);
    recordPrincipalAudit('finance', `🗑 खर्चा प्राप्ति डिलीट की: ${oldE ? oldE.head : ''} (−₹${oldE ? oldE.amount : 0})`, oldE?.caseId, oldE?.client || '');
  } else if (kind === 'cb_in' || kind === 'cb_out') {
    const oldC = cashbook.find(x => Number(x.id) === Number(id));
    cashbook = cashbook.filter(x => Number(x.id) !== Number(id));
    storeSet('asr_v8_cashbook', cashbook);
    recordPrincipalAudit('finance', `🗑 कैशबुक प्रविष्टि डिलीट की: ${oldC ? oldC.title : ''} (₹${oldC ? oldC.amount : 0})`, oldC?.caseId, oldC?.caseTitle || '');
  } else if (kind === 'promise') {
    const oldP = (feePromises || []).find(x => String(x.id) === String(id));
    feePromises = (feePromises || []).filter(x => String(x.id) !== String(id));
    storeSet('asr_v43_promises', feePromises);
    recordPrincipalAudit('finance', `🗑 बकाया आश्वासन हटाया: ${oldP ? (oldP.caseTitle || oldP.client) : ''}`, oldP?.caseId, oldP?.caseTitle || '');
  }

  closeModal('quickMoneyEditModal');
  refreshAllAfterMoneyMutation();
  autoSyncToCloud();
  showToast('🗑 प्रविष्टि तुरंत हटा दी गई!');
}

function deleteActiveQuickMoneyEntry() {
  if (!_qmeCtx) return;
  deleteQuickMoneyEntry(_qmeCtx.kind, _qmeCtx.id, _qmeCtx.payIdx);
}

// 0ms INSTANT LIVE REFRESH ACROSS EVERY OPEN VIEW & MODAL (NEVER NEEDS CLOSE-AND-REOPEN!)
function refreshAllAfterMoneyMutation() {
  reconcileLedgerIntegrity(false);
  renderAccountsAll();
  renderDashboard();
  renderDiary();
  refreshClientDropdowns();
  if (document.getElementById('chamberCashDetailModal')?.classList.contains('open')) renderChamberCashDetailBody();
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) refreshEihUiState();
  if (document.getElementById('caseLedgerModal')?.classList.contains('open') && _activeCaseLedgerId) openCaseFinancialLedgerModal(_activeCaseLedgerId);
  if (document.getElementById('analyticsModal')?.classList.contains('open')) renderAnalyticsModal();
  if (document.getElementById('acc-sub-statement')?.style.display !== 'none') renderClientStatement();
}

// ==================== CASE PROCEEDING & STAGE PROGRESSION TIMELINE MODAL ====================
function openCaseProceedingModal(caseId, editHistIdx = -1) {
  const t = tasks.find(x => Number(x.id) === Number(caseId)); if (!t) return;
  hapticTap(10);
  _activeProcCaseId = t.id;
  _editingProcHistIdx = Number(editHistIdx);
  document.getElementById('cpmCaseTitle').textContent = `${t.title}${t.court ? ' (' + t.court + ')' : ''}${t.caseNo ? ' • ' + t.caseNo : ''}`;
  renderCaseProceedingModalBody();
  if (_editingProcHistIdx >= 0 && Array.isArray(t.history) && t.history[_editingProcHistIdx]) {
    loadCpmEditForm(_editingProcHistIdx);
  } else {
    resetCpmForm();
  }
  openModal('caseProceedingModal');
}

function resetCpmForm() {
  _editingProcHistIdx = -1;
  const t = tasks.find(x => Number(x.id) === Number(_activeProcCaseId));
  document.getElementById('cpmFormHeading').textContent = '➕ नई कार्यवाही व स्टेज अपडेट जोड़ें';
  document.getElementById('cpmCancelEditBtn').style.display = 'none';
  document.getElementById('cpmSaveBtn').textContent = '✔ कार्यवाही व नई स्टेज सेव करें';
  document.getElementById('cpmDateInput').value = todayStr(0);
  document.getElementById('cpmNextDateInput').value = '';
  document.getElementById('cpmWorkInput').value = '';
  document.getElementById('cpmStageInput').value = t ? suggestNextLegalStage(t.stage || '') : '';
}

function loadCpmEditForm(histIdx) {
  const t = tasks.find(x => Number(x.id) === Number(_activeProcCaseId));
  if (!t || !Array.isArray(t.history) || !t.history[histIdx]) return;
  const h = t.history[histIdx];
  _editingProcHistIdx = histIdx;
  document.getElementById('cpmFormHeading').textContent = `✏️ कार्यवाही एडिट करें (${niceDate(h.date)})`;
  document.getElementById('cpmCancelEditBtn').style.display = 'inline-flex';
  document.getElementById('cpmSaveBtn').textContent = '✔ संशोधित कार्यवाही सेव करें';
  document.getElementById('cpmDateInput').value = h.date || todayStr(0);
  document.getElementById('cpmNextDateInput').value = h.nextDate || '';
  document.getElementById('cpmWorkInput').value = h.todayWork || h.orderSummary || '';
  document.getElementById('cpmStageInput').value = h.stage || '';
  document.getElementById('cpmWorkInput')?.focus();
}

function saveCaseProceedingEntry() {
  const t = tasks.find(x => Number(x.id) === Number(_activeProcCaseId)); if (!t) return;
  const dt = document.getElementById('cpmDateInput')?.value || todayStr(0);
  const nextDt = (document.getElementById('cpmNextDateInput')?.value || '').trim();
  const work = (document.getElementById('cpmWorkInput')?.value || '').trim();
  const newStage = (document.getElementById('cpmStageInput')?.value || '').trim();
  if (!work && !newStage) { showToast('कृपया कार्यवाही विवरण या नई स्टेज लिखें।'); return; }

  hapticTap(14);
  ensureCaseSecurityKeys(t);
  t.history = Array.isArray(t.history) ? t.history : [];
  const prevStage = t.stage || '';
  const finalStage = newStage || prevStage || 'पेशी';
  const finalWork = work || `स्टेज अपडेट: ${finalStage}`;

  if (_editingProcHistIdx >= 0 && t.history[_editingProcHistIdx]) {
    const oldH = t.history[_editingProcHistIdx];
    t.history[_editingProcHistIdx] = {
      ...oldH,
      isProceeding: true,
      date: dt,
      stage: finalStage,
      todayWork: finalWork,
      orderSummary: finalWork,
      nextDate: nextDt || oldH.nextDate || '',
      updatedAt: new Date().toISOString()
    };
  } else {
    t.history.push({
      id: 'h_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      isProceeding: true,
      date: dt,
      prevStage,
      stage: finalStage,
      todayWork: finalWork,
      orderSummary: finalWork,
      nextDate: nextDt || '',
      updatedAt: new Date().toISOString()
    });
  }

  // Always keep case's current stage, summary, and next date aligned with the latest proceeding!
  const sortedHist = [...t.history].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const latest = sortedHist[0];
  if (latest) {
    if (latest.stage) t.stage = latest.stage;
    if (latest.todayWork || latest.orderSummary) t.lastOrderSummary = latest.todayWork || latest.orderSummary;
    t.lastProceedingDate = latest.date || dt;
  }
  if (nextDt) { t.date = nextDt; t.status = 'pending'; }

  storeSet('sarthi_v3_tasks', tasks);
  resetCpmForm();
  renderCaseProceedingModalBody();
  renderDashboard(); renderDemandAndQueues(); renderDiary(); render7DayCourtPreview();
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) refreshEihUiState();
  syncRemindersToSW();
  recordPrincipalAudit('case', `📜 कार्यवाही इतिहास अपडेट: ${t.title} (${niceDate(dt)}) — ${finalWork} [${finalStage}]`, t.id, t.title);
  autoSyncToCloud(t.id, null, { type: 'date_update', caseTitle: t.title, date: t.date, stage: t.stage, at: new Date().toISOString() });
  showToast('✔ कार्यवाही व नई स्टेज सफलतापूर्वक सेव हो गई!');
}

function deleteProceedingHistoryItem(caseId, histIdx) {
  if (!confirm('क्या आप इस तारीख की कार्यवाही प्रविष्टि को डिलीट करना चाहते हैं?')) return;
  const t = tasks.find(x => Number(x.id) === Number(caseId));
  if (!t || !Array.isArray(t.history) || !t.history[histIdx]) return;
  hapticTap(12);
  const removed = t.history.splice(histIdx, 1)[0];
  const latest = [...t.history].sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0];
  if (latest) {
    t.lastOrderSummary = latest.todayWork || latest.orderSummary || '';
    if (latest.stage) t.stage = latest.stage;
  } else {
    t.lastOrderSummary = '';
  }
  storeSet('sarthi_v3_tasks', tasks);
  if (document.getElementById('caseProceedingModal')?.classList.contains('open') && Number(_activeProcCaseId) === Number(caseId)) {
    renderCaseProceedingModalBody();
  }
  if (document.getElementById('eveningIncomeHoldOverlay')?.classList.contains('open')) refreshEihUiState();
  renderDashboard(); renderDiary();
  recordPrincipalAudit('case', `🗑 कार्यवाही प्रविष्टि हटाई: ${t.title} (${niceDate(removed.date)})`, t.id, t.title);
  autoSyncToCloud(t.id);
  showToast('🗑 कार्यवाही प्रविष्टि डिलीट हो गई!');
}

function renderCaseProceedingModalBody() {
  const t = tasks.find(x => Number(x.id) === Number(_activeProcCaseId)); if (!t) return;
  const curEl = document.getElementById('cpmCurrentCard');
  if (curEl) {
    curEl.innerHTML = `<b>वर्तमान स्थिति:</b> अगली नियत तिथि: <b>${niceDate(t.date)}</b> • वर्तमान स्टेज: <b style="color:var(--primary);">${escapeHtml(t.stage || 'दर्ज नहीं')}</b>`
      + (t.lastOrderSummary ? `<br><b>नवीनतम कार्यवाही अपडेट:</b> ${escapeHtml(t.lastOrderSummary)}` : '');
  }
  const listEl = document.getElementById('cpmTimelineList');
  const hist = Array.isArray(t.history) ? t.history : [];
  if (!hist.length) {
    listEl.innerHTML = '<p class="sub-note">अभी इस मुकदमे का कोई कार्यवाही इतिहास दर्ज नहीं है। ऊपर से पहली कार्यवाही जोड़ें।</p>';
    return;
  }
  const indexed = hist.map((h, origIdx) => ({ h, origIdx })).reverse();
  listEl.innerHTML = indexed.map(({ h, origIdx }) => `
    <div class="v44-proc-row">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div style="flex:1; min-width:0;">
          <div style="font-weight:800; color:var(--text-strong);">📅 ${niceHindiFullDate(h.date || '')}</div>
          <div style="margin-top:3px; line-height:1.45;">${escapeHtml(h.todayWork || h.orderSummary || h.stage || 'कार्यवाही दर्ज')}</div>
          <div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:5px; align-items:center;">
            ${h.prevStage && h.stage && h.prevStage !== h.stage
              ? `<span class="v44-stage-arrow">स्टेज: ${escapeHtml(h.prevStage)} → ${escapeHtml(h.stage)}</span>`
              : (h.stage ? `<span class="v44-stage-arrow">स्टेज: ${escapeHtml(h.stage)}</span>` : '')}
            ${h.nextDate ? `<span class="pill-tag" style="font-size:0.72rem; padding:2px 7px;">अगली तिथि: ${niceDate(h.nextDate)}</span>` : ''}
          </div>
        </div>
        <div class="v43-entry-actions">
          <button type="button" class="v44-mini-ico-btn" title="एडिट" onclick="loadCpmEditForm(${origIdx})">✏️</button>
          <button type="button" class="v44-mini-ico-btn del" title="डिलीट" onclick="deleteProceedingHistoryItem(${t.id}, ${origIdx})">🗑</button>
        </div>
      </div>
    </div>`).join('');
}


// -------------------- 24I. SUPER-INTELLIGENT AI RICH RENDERER & DEEP LEGAL STRATEGIST ENGINE --------------------
function formatAiRichHtml(rawText) {
  const safe = escapeHtml(String(rawText || ''));
  const lines = safe.split('\n');
  let out = [], inList = false;
  for (let ln of lines) {
    const trimmed = ln.trim();
    if (/^###\s+(.+)$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<div class="ai-rich-h">${trimmed.replace(/^###\s+/, '')}</div>`);
    } else if (/^##\s+(.+)$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<div class="ai-rich-h" style="font-size:1.01rem;">${trimmed.replace(/^##\s+/, '')}</div>`);
    } else if (/^[\*\-•]\s+(.+)$/.test(trimmed)) {
      if (!inList) { out.push('<ul class="ai-rich-ul">'); inList = true; }
      out.push(`<li>${trimmed.replace(/^[\*\-•]\s+/, '')}</li>`);
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(trimmed ? ln + '<br>' : '<br>');
    }
  }
  if (inList) out.push('</ul>');
  return out.join('')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<span class="ai-rich-code">$1</span>');
}

async function tryV41SuperLocalCommand(text) {
  const raw = (text || '').trim();
  const low = raw.toLowerCase();
  const isMutation = /(नया केस|जोड़ो|जोड़ दो|डाल दो|अपडेट करो|बदलो|भर दो|सेव करो|डिस्पोज करो|अगली तारीख.*कर दो|रिमाइंडर लगा|हाजिरी माफी.*बना|हाजिरी माफी.*लिख|स्थगन.*लिख|add case|create case|update date|remind me)/i.test(raw);
  const isDeepLaw = /(जिरह|cross[\s\-]?exam|रणनीति|strategy|सुप्रीम कोर्ट|हाईकोर्ट|citation|नज़ीर|judgment|जमानत आधार|bail ground|482|528|173\(4\)|156\(3\)|धारा.*कन्वर्जन|bns|bnss|bsa|ipc|crpc)/i.test(raw);
  if (!isMutation && !isDeepLaw && !extractQueryDatesFromText(raw).length) {
    const asksCaseOrDateOrMoney = /(मुकदमे|मुकदमा|मुकदमों|केस|डेट|तारीख|पेशी|पैसा|पैसे|फीस|हिसाब|बकाया|कितने|कितनी|कितना|कौन|रिपोर्ट|विवरण|स्टेटस|इतिहास|cases?|dates?|hearings?|money|fee|fees|paid|received|due|history|status|details?)/i.test(raw);
    if (asksCaseOrDateOrMoney) {
      const dossier = buildPersonMultiCaseDossierResponse(raw);
      if (dossier && dossier.handled) return dossier;
    }
  }

  // 0A. Pending Fee Promises / Payment Commitments Query
  if (/(आश्वासन|प्रॉमिस|promise|बकाया वादा|देने का वादा|किस पर बकाया रह|बकाया क्लाइंट)/i.test(raw)) {
    const pend = (feePromises || []).filter(p => p && p.status === 'pending');
    if (!pend.length) {
      return { handled: true, html: '<b>🤝 अभी कोई लंबित भुगतान आश्वासन (Fee Promise) दर्ज नहीं है।</b><br>दैनिक आय-व्यय मिलान डेस्क से किसी भी मुवक्किल का आश्वासन दर्ज कर सकते हैं।', reply: 'No pending fee promises' };
    }
    const totP = pend.reduce((s, p) => s + Number(p.amount || 0), 0);
    const html = `<b>🤝 लंबित बकाया भुगतान आश्वासन (${pend.length} • कुल ₹${totP.toLocaleString('en-IN')}):</b><br>` +
      pend.map((p, i) => `• <b>${i + 1}. ${escapeHtml(p.caseTitle || p.client)}</b> — <b style="color:var(--danger);">₹${Number(p.amount || 0).toLocaleString('en-IN')}</b> (${escapeHtml(p.client || '')}) • रिमाइंडर: <b>${niceDate(p.remindDate)}</b>${p.note ? ' • ' + escapeHtml(p.note) : ''}`).join('<br>');
    return { handled: true, html, reply: `${pend.length} pending promises totalling Rs ${totP}` };
  }

  // 0B. Case-Specific Money / Income / Fee / Expense History Query ("रामलाल केस में कितने पैसे आए?")
  if (/(कितने पैसे|कितनी फीस|कितना पैसा|कुल पैसे|हिसाब|खर्चा|payment|received|paid|ledger|income)/i.test(raw)) {
    const matchedCase = findBestCaseInQuery(raw);
    if (matchedCase) {
      const fh = getCaseFinancialHistory(matchedCase);
      const recentRecs = [
        ...fh.feeLogs.map(x => `• ${niceDate(x.date)}: <b>₹${x.amt.toLocaleString('en-IN')}</b> (फीस • ${escapeHtml(x.mode || 'Cash')})`),
        ...fh.expLogs.map(x => `• ${niceDate(x.date)}: <b>₹${x.amt.toLocaleString('en-IN')}</b> (${escapeHtml(x.head)})`),
        ...fh.cbInLogs.map(x => `• ${niceDate(x.date)}: <b>₹${x.amt.toLocaleString('en-IN')}</b> (${escapeHtml(x.title)})`)
      ];
      const promStr = fh.pendingPromises.length
        ? `<br><b>🤝 बकाया आश्वासन:</b> ` + fh.pendingPromises.map(p => `₹${Number(p.amount).toLocaleString('en-IN')} (${niceDate(p.remindDate)})`).join(', ')
        : '';
      const html = `<b>📒 ${escapeHtml(matchedCase.title)} — संपूर्ण वित्तीय रिकॉर्ड:</b><br>`
        + `• <b>कुल प्राप्त राशि:</b> <b style="color:var(--ok);">₹${fh.grandReceived.toLocaleString('en-IN')}</b> (फीस ₹${fh.feeRec.toLocaleString('en-IN')} + खर्चा प्राप्ति ₹${fh.expRecTotal.toLocaleString('en-IN')}${fh.cbInTotal ? ' + अन्य ₹' + fh.cbInTotal.toLocaleString('en-IN') : ''})<br>`
        + `• <b>तय फीस / बकाया फीस:</b> ₹${fh.feeTotal.toLocaleString('en-IN')} / <b style="color:${fh.feeDue > 0 ? 'var(--danger)' : 'var(--ok)'};">₹${fh.feeDue.toLocaleString('en-IN')}</b>`
        + (fh.cbOutTotal > 0 ? `<br>• <b>मुकदमे पर व्यय:</b> ₹${fh.cbOutTotal.toLocaleString('en-IN')}` : '')
        + promStr
        + (recentRecs.length ? `<br><br><b>तिथिवार प्राप्ति विवरण:</b><br>${recentRecs.slice(0, 12).join('<br>')}` : '<br><small>अभी इस मुकदमे में कोई भुगतान दर्ज नहीं है।</small>')
        + `<div class="ai-mini-actions"><button type="button" class="btn btn-primary btn-sm" onclick="closeChatSheet(); openCaseFinancialLedgerModal(${matchedCase.id})">📒 पूरा केस खाता खोलें</button></div>`;
      return { handled: true, html, reply: `${matchedCase.title}: Total Received Rs ${fh.grandReceived}, Fee Due Rs ${fh.feeDue}` };
    }
  }

  // 0C. Case Proceeding History & Stage Progression Query ("पिछली तारीख पर क्या हुआ / अब क्या स्टेज है?")
  if (/(क्या हुआ|कार्यवाही|स्टेज|stage|history|इतिहास|नया अपडेट|अब क्या है)/i.test(raw)) {
    const matchedCase = findBestCaseInQuery(raw);
    if (matchedCase) {
      const hist = Array.isArray(matchedCase.history) ? [...matchedCase.history].reverse() : [];
      const hLines = hist.slice(0, 10).map(h =>
        `• <b>${niceDate(h.date)}</b>: ${escapeHtml(h.todayWork || h.orderSummary || h.stage || '-')}${h.prevStage && h.stage && h.prevStage !== h.stage ? ` <b>[${escapeHtml(h.prevStage)} → ${escapeHtml(h.stage)}]</b>` : (h.stage ? ` [${escapeHtml(h.stage)}]` : '')}${h.nextDate ? ` → अगली तिथि: ${niceDate(h.nextDate)}` : ''}`
      );
      const html = `<b>📜 ${escapeHtml(matchedCase.title)} — कार्यवाही व स्टेज प्रगति:</b><br>`
        + `• <b>वर्तमान स्टेज:</b> <b style="color:var(--primary);">${escapeHtml(matchedCase.stage || 'दर्ज नहीं')}</b> | <b>अगली नियत तिथि:</b> ${niceDate(matchedCase.date)}<br>`
        + (matchedCase.lastOrderSummary ? `• <b>नवीनतम कार्यवाही:</b> ${escapeHtml(matchedCase.lastOrderSummary)}<br>` : '')
        + (hLines.length ? `<br><b>तिथिवार इतिहास:</b><br>${hLines.join('<br>')}` : '<br><small>अभी कार्यवाही इतिहास दर्ज नहीं है।</small>')
        + `<div class="ai-mini-actions"><button type="button" class="btn btn-primary btn-sm" onclick="closeChatSheet(); openCaseProceedingModal(${matchedCase.id})">📜 कार्यवाही/स्टेज खोलें</button><button type="button" class="btn btn-soft btn-sm" onclick="closeChatSheet(); openCaseFinancialLedgerModal(${matchedCase.id})">📒 केस हिसाब</button></div>`;
      return { handled: true, html, reply: `${matchedCase.title} Stage: ${matchedCase.stage}, Last update: ${matchedCase.lastOrderSummary || '-'}` };
    }
  }

  // 1. Incomplete Files Query
  if (/(अधूरी फाइल|गायब विवरण|incomplete file|missing cnr|missing fir|अधूरे केस)/i.test(raw)) {
    const activeCourt = tasks.filter(t => t.type === 'court' && t.status === 'pending');
    let docsSet = new Set();
    try { docsSet = new Set((await dbGetAll('case_docs')).map(d => Number(d.caseId))); } catch (e) {}
    const bad = activeCourt.map(c => {
      const m = [];
      if (!c.caseNo) m.push('CNR/केस नं.');
      if (!c.crimeNo) m.push('FIR/अपराध सं.');
      if (!c.policeStation) m.push('थाना');
      if (!docsSet.has(Number(c.id))) m.push('फाइल प्रति');
      if (!cleanPhone(c.phone)) m.push('WhatsApp');
      return { c, m };
    }).filter(x => x.m.length);
    if (!bad.length) return { handled: true, html: '<b>✔ सभी सक्रिय फाइलें 100% पूर्ण हैं!</b> किसी केस में कोई विवरण अधूरा नहीं।', reply: 'All files complete' };
    return {
      handled: true,
      html: `<b>🔍 अधूरी फाइलें (${bad.length}):</b>` + bad.slice(0, 10).map(x => buildAiInteractiveCaseCardHtml(x.c, 'गायब: ' + x.m.join(', '))).join(''),
      reply: `${bad.length} incomplete files`
    };
  }

  // 2. Visitor Consultation Leads Query
  if (/(परामर्श लीड|विज़िटर|visitor lead|नए परामर्श|leads)/i.test(raw)) {
    if (!visitorLeads.length) return { handled: true, html: '<b>🤝 अभी कोई परामर्श लीड दर्ज नहीं है।</b> होम पेज के लीड बॉक्स से नए आगंतुक जोड़ें।', reply: 'No leads' };
    const html = `<b>🤝 कुल परामर्श लीड्स (${visitorLeads.length}):</b><br>` + visitorLeads.slice(0, 12).map((l, i) => `• <b>${i + 1}. ${escapeHtml(l.name)}</b>${l.phone ? ' (' + escapeHtml(l.phone) + ')' : ''} — ${escapeHtml(l.problem || 'सलाह')} • फॉलो-अप: ${niceDate(l.followDate)}${l.fee ? ` • ₹${l.fee}` : ''}`).join('<br>');
    return { handled: true, html, reply: `${visitorLeads.length} leads` };
  }

  // 3. Instant Land Conversion directly inside AI Chat ("5 कच्चा बीघा में कितने हेक्टेयर", "0.45 हेक्टेयर में कितने बीघा")
  const landM = convertDevanagariDigits(raw).match(/(\d+(?:\.\d+)?)\s*(हेक्टेयर|hectare|कच्चा\s*बीघा|कच्चे\s*बीघे|kaccha\s*bigha|पक्का\s*बीघा|पक्के\s*बीघे|pucca\s*bigha|बीघा|bigha|एकड़|acre|वर्ग\s*मीटर|sq\.?\s*m|वर्ग\s*गज|गज|sq\.?\s*yd|वर्ग\s*फुट|sq\.?\s*ft)/i);
  if (landM && /(कितन|बदल|convert|रकबा|हेक्टेयर|बीघा|बिस्वा|गज|फुट|मीटर|एकड़)/i.test(raw)) {
    const num = Number(landM[1]);
    const uRaw = landM[2].toLowerCase();
    const cfg = settings.landConfig || { kacchaSqm: 843.09, puccaRatio: 3, biswaPerBigha: 20 };
    const kSqm = Number(cfg.kacchaSqm || 843.09), pSqm = kSqm * Number(cfg.puccaRatio || 3);
    let sqm = num * 10000;
    if (/कच्च|kaccha/.test(uRaw)) sqm = num * kSqm;
    else if (/पक्क|pucca/.test(uRaw)) sqm = num * pSqm;
    else if (/बीघा|bigha/.test(uRaw)) sqm = num * kSqm;
    else if (/एकड़|acre/.test(uRaw)) sqm = num * 4046.8564224;
    else if (/मीटर|sq\.?\s*m/.test(uRaw)) sqm = num;
    else if (/गज|sq\.?\s*yd/.test(uRaw)) sqm = num * 0.83612736;
    else if (/फुट|sq\.?\s*ft/.test(uRaw)) sqm = num * 0.09290304;
    const html = `<b>📏 सटीक राजस्व रकबा गणना (आपका पैरामीटर: 1 कच्चा बीघा = ${kSqm.toFixed(2)} m²):</b><br>`
      + `• <b>हेक्टेयर:</b> ${(sqm / 10000).toFixed(4)} हे.<br>`
      + `• <b>कच्चा बीघा:</b> ${(sqm / kSqm).toFixed(3)} (${formatLandBighaBreakdown(sqm / kSqm, cfg.biswaPerBigha || 20)})<br>`
      + `• <b>पक्का बीघा:</b> ${(sqm / pSqm).toFixed(3)} (${formatLandBighaBreakdown(sqm / pSqm, cfg.biswaPerBigha || 20)})<br>`
      + `• <b>एकड़:</b> ${(sqm / 4046.8564224).toFixed(4)} | <b>वर्ग मीटर:</b> ${sqm.toFixed(2)} m² | <b>वर्ग गज:</b> ${(sqm / 0.83612736).toFixed(2)} | <b>वर्ग फुट:</b> ${(sqm / 0.09290304).toFixed(1)}`;
    return { handled: true, html, reply: `Land conversion for ${num}` };
  }

  // 4. Instant Court Application Drafting inside AI Chat ("रामलाल की हाजिरी माफी लिखो")
  if (/(हाजिरी माफी|स्थगन|नकल सवाल|adjournment|haziri mafi).*(बना|लिख|ड्राफ्ट|draft|तैयार)/i.test(raw) || /(बना|लिख|ड्राफ्ट|draft).*(हाजिरी माफी|स्थगन|नकल सवाल)/i.test(raw)) {
    const c = findBestCaseInQuery(raw);
    const kind = /स्थगन|adjourn/i.test(raw) ? 'adjournment' : (/नकल|inspection/i.test(raw) ? 'nakal' : 'haziri');
    const draft = buildCourtApplicationDraftText(c, kind, '');
    return {
      handled: true,
      html: `<b>📜 तैयार कोर्ट प्रार्थना पत्र:</b><div class="court-draft-paper" style="margin-top:8px; max-height:240px;">${escapeHtml(draft)}</div>`,
      reply: draft
    };
  }

  // 5. Instant Peshi Parchi Launch from AI Chat
  if (/(पेशी पर्ची|peshi parchi|hearing slip).*(बना|खोल|भेज|दिखा)/i.test(raw)) {
    const c = findBestCaseInQuery(raw);
    if (c) {
      setTimeout(() => { closeChatSheet(); openPeshiParchiModal(c.id); }, 250);
      return { handled: true, html: `<b>🎫 ${escapeHtml(c.title)}</b> की 3D एम्बॉस्ड पेशी पर्ची खोली जा रही है...`, reply: `Opening Peshi Parchi for ${c.title}` };
    }
  }

  // 6. Victory / Disposal Summary
  if (/(कितने केस जीते|दोषमुक्त|विक्ट्री|victory|गौरव बोर्ड|डिस्पोज़ल रिपोर्ट)/i.test(raw)) {
    const disp = tasks.filter(t => t.type === 'court' && (t.status === 'disposed' || t.disposed));
    const acq = disp.filter(t => /acquit|दोषमुक्त|बरी/i.test(t.disposalType || '')).length;
    const dec = disp.filter(t => /decreed|allowed|स्वीकृत|डिक्री/i.test(t.disposalType || '')).length;
    const comp = disp.filter(t => /compromise|समझौता/i.test(t.disposalType || '')).length;
    return {
      handled: true,
      html: `<b>⚖️ चैंबर निस्तारण (Disposal) रिपोर्ट:</b><br>• कुल निस्तारित मुकदमे: <b>${disp.length}</b><br>• दोषमुक्त / बरी: <b style="color:var(--ok);">${acq}</b> | डिक्री / स्वीकृत: <b>${dec}</b> | समझौता: <b>${comp}</b>`,
      reply: `Disposed: ${disp.length}, Acquitted: ${acq}`
    };
  }

  return null;
}

// SUPER-INTELLIGENT OFFLINE LEGAL STRATEGIST (WHEN NO CLOUD KEY IS SAVED — REAL TRIAL COURT DEPTH!)
function buildSuperIntelligentOfflineLegalReply(text) {
  const raw = String(text || '').trim();
  if (/(जिरह|cross[\s\-]?exam|विरोधाभास|contradiction)/i.test(raw)) {
    return formatAiRichHtml(
      `### ⚔️ सीनियर एडवोकेट जिरह रणनीति (Trial Court Blueprint)\n`
      + `* **1. FIR देरी व पूर्व-परामर्श (Delay & Consultation):** घटना समय, थाने की दूरी और तहरीर किसने-कहाँ बैठकर लिखी — हर मिनट का अंतर उजागर करें।\n`
      + `* **2. धारा 180 BNSS (161 CrPC) विरोधाभास — धारा 148 BSA (145 IEA):** गवाह के नए सुधार (Improvement) को पिछले बयान से Confront कराएँ और IO से Omission सिद्ध कराएँ।\n`
      + `* **3. घटनास्थल नक्शा नज़री व रोशनी (Site Plan & Visibility):** गवाह के खड़े होने की दूरी, प्रकाश का स्रोत और आसपास के स्वतंत्र गवाहों की अनुपस्थिति पर सवाल दागें।\n`
      + `* **4. मेडिकल बनाम मौखिक साक्ष्य (Medical vs Ocular):** चोट की अवधि, हथियार की प्रकृति (Blunt vs Sharp) और डॉक्टर की राय से गवाह को काटें।\n`
      + `* **5. इलेक्ट्रॉनिक साक्ष्य (धारा 63(4) BSA):** बिना वैध प्रमाण-पत्र के CDR/CCTV/मोबाइल फोटो की अग्राह्यता (Arjun Panditrao Khotkar) दर्ज कराएँ।`
    );
  }
  if (/(जमानत|bail|480|482|483|437|438|439|डिफ़ॉल्ट बेल|187 bnss|167\(2\))/i.test(raw)) {
    return formatAiRichHtml(
      `### ⚖️ जमानत व अग्रिम जमानत अचूक आधार (BNSS 480 / 482 / 483 / 187)\n`
      + `* **Arnesh Kumar & Satender Kumar Antil (SC):** 7 वर्ष तक सज़ा वाले अपराधों में धारा 35(3) BNSS (41A CrPC) नोटिस अनिवार्य; बिना कारण गिरफ्तारी अवैध।\n`
      + `* **डिफ़ॉल्ट बेल (धारा 187(3) BNSS / 167(2) CrPC):** 60 दिन (10 वर्ष से कम सज़ा) या 90 दिन (मृत्युदंड/आजीवन/10+ वर्ष) में चार्जशीट दाखिल न होने पर अभियुक्त का **अपरिहार्य अधिकार (Indefeasible Right)**।\n`
      + `* **मुख्य तर्क बिंदु:** (1) कोई पूर्व आपराधिक इतिहास नहीं, (2) स्थायी निवासी — भागने की संभावना नहीं, (3) विवेचना पूर्ण/चार्जशीट दाखिल — साक्ष्य से छेड़छाड़ का खतरा नहीं, (4) सह-अभियुक्त को समान भूमिका पर जमानत (Parity)।`
    );
  }
  if (/(173\(4\)|156\(3\)|175\(3\)|एफआईआर आदेश|fir order)/i.test(raw)) {
    return formatAiRichHtml(
      `### 📜 धारा 173(4) / 175(3) BNSS (पूर्व 156(3) CrPC) प्रमुख विधिक बिंदु\n`
      + `* **अनिवार्य पूर्व शर्त:** पहले थानाध्यक्ष को सूचना, फिर SP/SSP को डाक/लिखित प्रार्थना पत्र (शपथ-पत्र सहित — **Priyanka Srivastava** नियम) अनिवार्य।\n`
      + `* **संज्ञेय अपराध (Lalita Kumari):** यदि प्रार्थना पत्र से प्रथम दृष्टया संज्ञेय अपराध बनता है और पुलिस विवेचना/बरामदगी आवश्यक है (**Gulabchand Upadhyay** की शर्तें), तो परिवाद (Complaint) में न बदलकर FIR दर्ज कराने का आदेश होना चाहिए।\n`
      + `* **BNSS में नया नियम:** मजिस्ट्रेट आदेश से पूर्व पुलिस अधिकारी से रिपोर्ट/स्पष्टीकरण पर विचार कर सकते हैं।`
    );
  }
  if (/(138|चेक बाउंस|cheque bounce|ni act)/i.test(raw)) {
    return formatAiRichHtml(
      `### 💳 धारा 138 NI Act — समय-सीमा व बचाव रणनीति\n`
      + `* **कठोर समय-चक्र:** चेक वैधता 3 माह → बाउंस मेमो से **30 दिन** के भीतर कानूनी नोटिस → नोटिस प्राप्ति से **15 दिन** भुगतान अवधि → 15 दिन बाद **30 दिन** के भीतर परिवाद।\n`
      + `* **मज़बूत बचाव बिंदु:** (1) विधिक रूप से प्रवर्तनीय ऋण (Legally Enforceable Debt) का अभाव — सुरक्षा चेक (Security Cheque), (2) परिवादी की वित्तीय क्षमता (Financial Capacity / ITR), (3) नोटिस तामीला न होना, (4) समय-बाधित ऋण (Time-Barred Debt)।`
    );
  }
  if (/(राजस्व|revenue|खतौनी|धारा 24|धारा 34|धारा 116|धारा 67|बँटवारा|मेड़बंदी)/i.test(raw)) {
    return formatAiRichHtml(
      `### 🌾 उ.प्र. राजस्व संहिता, 2006 (UP Revenue Code) त्वरित संदर्भ\n`
      + `* **धारा 24 (मेड़बंदी / सीमांकन):** SDM कोर्ट; 3 माह में निस्तारण अपेक्षित; स्थायी बिंदु (Fixed Point) से पैमाइश अनिवार्य।\n`
      + `* **धारा 34 / 35 (दाखिल-खारिज / नामांतरण):** तहसीलदार कोर्ट; अविवादित में 45 दिन, विवादित में 90 दिन लक्ष्य।\n`
      + `* **धारा 116 (सहमति/अंश विभाजन — बंटवारा):** SDM कोर्ट; कुर्रा फाट (UP Revenue Code Rules 2016 नियम 109) के अनुसार सड़क/सिंचाई व कब्जे का ध्यान अनिवार्य।\n`
      + `* **धारा 67 (ग्राम सभा भूमि बेदखली):** तहसीलदार कोर्ट; बिना समुचित पैमाइश व सुनवाई (ऋषिपाल सिंह इलाहाबाद हाईकोर्ट) के बेदखली आदेश अवैध।`
    );
  }
  if (/(63\(4\)|65b|इलेक्ट्रॉनिक|electronic|cctv|cdr|whatsapp proof)/i.test(raw)) {
    return formatAiRichHtml(
      `### 📱 इलेक्ट्रॉनिक साक्ष्य — धारा 63(4) BSA (पूर्व 65B IEA)\n`
      + `* **Arjun Panditrao Khotkar (SC):** द्वितीयक इलेक्ट्रॉनिक साक्ष्य (CDR, CCTV पेनड्राइव, WhatsApp प्रिंटआउट) बिना वैध **धारा 63(4) BSA प्रमाण-पत्र** (जिसमें डिवाइस विवरण, हैश वैल्यू व विशेषज्ञ हस्ताक्षर हों) के साक्ष्य में **ग्राह्य नहीं**।\n`
      + `* **मूल डिवाइस (Primary Evidence):** यदि मूल फोन/DVR ही न्यायालय में पेश हो, तो अलग प्रमाण-पत्र आवश्यक नहीं।`
    );
  }
  return '';
}

// ==================== 25. v42 UNIFIED ZERO-CRASH BOOTSTRAP (ALL DECLARATIONS ALREADY INITIALIZED!) ====================
function safeBootStep(label, fn) {
  try { fn(); } catch (err) { console.error('[ASR Boot Warning]', label, err); }
}

function setValSafe(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}


// ==================== v53 SCREEN WAKE LOCK ENGINE (PREVENT MOBILE SCREEN DIMMING WHILE APP IS OPEN) ====================
let _asrWakeLock = null;
let _asrWakeLockBound = false;

function updateWakeLockBadge(isActive) {
  const el = document.getElementById('telWakeState');
  if (!el) return;
  if (isActive) {
    el.textContent = '☀ Screen On';
    el.className = 'tel-chip awake';
    el.title = 'स्क्रीन वेक-लॉक सक्रिय — ऐप खुला रहने तक मोबाइल डिम नहीं होगा';
  } else {
    el.textContent = '☀ Auto';
    el.className = 'tel-chip';
  }
}

async function requestAsrScreenWakeLock() {
  if (document.hidden || document.visibilityState !== 'visible') return false;
  if (!('wakeLock' in navigator) || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
    updateWakeLockBadge(false);
    return false;
  }
  if (_asrWakeLock && !_asrWakeLock.released) {
    updateWakeLockBadge(true);
    return true;
  }
  try {
    const sentinel = await navigator.wakeLock.request('screen');
    _asrWakeLock = sentinel;
    updateWakeLockBadge(true);
    sentinel.addEventListener('release', () => {
      if (_asrWakeLock === sentinel) _asrWakeLock = null;
      if (document.hidden) updateWakeLockBadge(false);
    });
    return true;
  } catch (e) {
    updateWakeLockBadge(false);
    return false;
  }
}

function initKeepScreenAwakeEngine() {
  requestAsrScreenWakeLock();
  if (_asrWakeLockBound) return;
  _asrWakeLockBound = true;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      requestAsrScreenWakeLock();
    }
  });
  window.addEventListener('focus', () => {
    if (!document.hidden) requestAsrScreenWakeLock();
  });
  // Re-acquire on user interaction in case browser requires transient user activation or OS dropped it
  const onUserTouch = () => {
    if (!document.hidden && (!_asrWakeLock || _asrWakeLock.released)) {
      requestAsrScreenWakeLock();
    }
  };
  document.addEventListener('pointerdown', onUserTouch, { passive: true });
  document.addEventListener('touchstart', onUserTouch, { passive: true });
  document.addEventListener('click', onUserTouch, { passive: true });
}

function bootAsrSmartJunior() {
  // 0. Zero-Leak Associate/Principal Mode Detection (sync wipe runs before any render!)
  safeBootStep('bootstrapAssociateOrPrincipalMode', () => { bootstrapAssociateOrPrincipalMode(); });

  // 1. Visual Theme, Font & Profile Controls
  safeBootStep('applyTheme', applyTheme);
  safeBootStep('applyAppFont', applyAppFont);
  safeBootStep('applyHomeModuleVisibility', applyHomeModuleVisibility);
  safeBootStep('applyFontSize', applyFontSize);
  safeBootStep('initCalMonthSelect', initCalMonthSelect);
  safeBootStep('populateModelDropdown', () => populateModelDropdown(settings.discoveredModels || []));
  safeBootStep('populateGroqDropdown', () => populateGroqDropdown(settings.groqDiscovered || []));

  // 2. Default Dates & Saved Settings Inputs
  safeBootStep('hydrateDateAndSettingsInputs', () => {
    const t0 = todayStr(0);
    setValSafe('feeDate', t0);
    setValSafe('expDate', t0);
    setValSafe('cbDate', t0);
    setValSafe('limDate', t0);
    setValSafe('ageTo', t0);
    const vlDt = document.getElementById('vlFollowDate');
    if (vlDt && !vlDt.value) vlDt.value = todayStr(3);
    setValSafe('brandInput', settings.brandName || 'ASR Smart Junior');
    setValSafe('providerSelect', settings.provider || 'auto');
    setValSafe('apiKeyInput', settings.apiKey || '');
    setValSafe('groqKeyInput', settings.groqKey || '');
    setValSafe('orKeyInput', settings.orKey || '');
    setValSafe('customModelInput', settings.customModel || '');
    setValSafe('courtBriefTime', settings.courtBriefTime || '17:00');
    setValSafe('vcAdvName', settings.vcAdvName || 'Adv. Ankur S. Rajvardhan');
    setValSafe('vcRole', settings.vcRole || 'Advocate • Criminal, Civil & Revenue Law');
    setValSafe('vcPhone', settings.vcPhone || '');
    setValSafe('vcUpi', settings.vcUpi || '');
    setValSafe('vcAddr', settings.vcAddr || '');
    setValSafe('reminderSoundSelect', settings.reminderSound || 'bell');
    setValSafe('ghTokenInput', settings.ghToken || '');
    setValSafe('waWebhookInput', settings.waWebhookUrl || '');
  });

  // 3. Smart Typing, Chat Sheet, Lock & Header
  safeBootStep('initKeepScreenAwakeEngine', initKeepScreenAwakeEngine);
  safeBootStep('initSmartTypingEngine', initSmartTypingEngine);
  safeBootStep('ensureV35ChatSheetDOM', ensureV35ChatSheetDOM);
  safeBootStep('syncSmartTypingBadges', syncSmartTypingBadges);
  safeBootStep('refreshSmartDatalists', refreshSmartDatalists);
  safeBootStep('toggleCustomModel', toggleCustomModel);
  safeBootStep('renderLockState', renderLockState);
  safeBootStep('updateHeader', updateHeader);

  // 4. Live Telemetry, Safety Vault, Home Command Desk & All Tabs
  safeBootStep('telemetryInterval', () => setInterval(updateTelemetryStrip, 1000));
  safeBootStep('updateCloudBadge', updateCloudBadge);
  safeBootStep('updateTelemetryStrip', updateTelemetryStrip);
  safeBootStep('renderBackupStatus', renderBackupStatus);
  safeBootStep('refreshClientDropdowns', refreshClientDropdowns);
  safeBootStep('reconcileLedgerIntegrity', () => reconcileLedgerIntegrity(true));
  safeBootStep('attachNumberInputSafetyGuards', attachNumberInputSafetyGuards);
  safeBootStep('purgeExpiredTrash', purgeExpiredTrash);
  safeBootStep('hydrateGoogleDriveAndHoldInputs', hydrateGoogleDriveAndHoldInputs);
  safeBootStep('renderDashboard', renderDashboard);
  safeBootStep('renderClientActionBanner', renderClientActionBanner);
  safeBootStep('renderClientInboxBanner', renderClientInboxBanner);
  safeBootStep('renderDemandAndQueues', renderDemandAndQueues);
  safeBootStep('render7DayCourtPreview', render7DayCourtPreview);
  safeBootStep('renderDiary', renderDiary);
  safeBootStep('renderAccountsAll', renderAccountsAll);
  safeBootStep('renderBareActs', renderBareActs);
  safeBootStep('renderSectionTable', renderSectionTable);
  safeBootStep('render2027Calendar', render2027Calendar);
  safeBootStep('runLimCalc', runLimCalc);
  safeBootStep('checkIncomingShare', checkIncomingShare);
  safeBootStep('syncRemindersToSW', syncRemindersToSW);
  safeBootStep('updateAdvNotifBar', updateAdvNotifBar);
  safeBootStep('connectAdvocateLiveInboxStream', connectAdvocateLiveInboxStream);
  safeBootStep('hydratePermanentAuditFromIDB', hydratePermanentAuditFromIDB);
  safeBootStep('pollAllClientInboxesTimer', () => setTimeout(pollAllClientInboxes, 2000));
  safeBootStep('bgDriveAutoSyncTimer', () => {
    setInterval(() => {
      if (!document.hidden && !isSharedAssociateMode() && (settings.gdScriptUrl || '').trim() && _gdDirtySinceLastSync) {
        triggerGoogleDriveBackupNow(true, false);
      }
    }, 90000);
  });
  safeBootStep('markPrincipalDeviceForPortal', () => {
    if (!isSharedAssociateMode()) {
      try { localStorage.setItem('asr_v50_principal_device', JSON.stringify({ isPrincipal: true, advName: getActiveAdvName(), at: Date.now() })); } catch (e) {}
    }
  });
  safeBootStep('restoreSavedNavOnBoot', restoreSavedNavOnBoot);
    safeBootStep('independentWhiteLabel', () => {
    if (isIndependentChamber()) {
      const _subTxt = document.getElementById('brandSubText');
      if (_subTxt) _subTxt.textContent = settings.vcRole || `${getActiveAdvName()} • स्वतंत्र चैंबर`;
      const _bTitle = document.getElementById('brandTitle');
      if (_bTitle) _bTitle.textContent = getActiveFirmEn();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootAsrSmartJunior, { once: true });
} else {
  bootAsrSmartJunior();
}

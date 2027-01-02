// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Adaptive Spaced Repetition + Interleaving Learning Engine (Szakma Sztar)
(function (root) {
  const STORAGE_KEY = 'szakmasztar_srs_v1';
  const CORRUPT_BACKUP_KEY = 'szakmasztar_srs_v1_corrupt_backup';
  const TIP_DISMISSED_KEY = 'szakmasztar_tip_dismissed_v1';
  const FOCUS_MODE_KEY = 'szakmasztar_focus_v1';
  const BREAK_CUE_KEY = 'szakmasztar_break_cue_v1';
  const SHORTCUTS_KEY = 'szakmasztar_shortcuts_v1';
  const DAILY_KEY = 'szakmasztar_daily_v1';
  const GOAL_KEY = 'szakmasztar_goal_v1';
  const TRACK_KEY = 'szakmasztar_track_v1';
  const MIN_MS = 60 * 1000;
  const EYE_BREAK_MS = 20 * 60 * 1000;
  const MAX_INTERVAL_MIN = 45 * 24 * 60;
  const DEFAULT_DAILY_GOAL = 20;
  const MIN_DAILY_GOAL = 10;
  const MAX_DAILY_GOAL = 100;
  const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
  const MAX_IMPORT_KEYS = 100000;
  const MAX_IMPORT_ENTRIES = 5000;
  const MAX_IMPORT_KEY_LEN = 256;
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  const EXAM_TRACKS = {
    infokomm: {
      id: 'infokomm',
      label: 'Infokommunikációs hálózatépítő és -üzemeltető',
      shortLabel: 'Infokomm. hálózatépítő',
      searchPlaceholder: 'Pl. OSPF, VLAN, Kirchhoff, dióda...',
    },
    rendszeruzemelteto: {
      id: 'rendszeruzemelteto',
      label: 'Informatikai rendszer- és alkalmazás-üzemeltető technikus',
      shortLabel: 'Informatikai rendszerüzemeltető',
      searchPlaceholder: 'Pl. VLAN, Active Directory, Linux, felhő, SQL...',
    },
  };

  function hasOwn(obj, key) {
    return Boolean(obj && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key));
  }

  function normalizeTrackId(id) {
    return hasOwn(EXAM_TRACKS, id) ? id : 'infokomm';
  }

  function isWeakRecord(rec) {
    if (!rec || typeof rec !== 'object') return false;
    const reps = Number.isFinite(Number(rec.reps)) ? Number(rec.reps) : 0;
    const lapses = Number.isFinite(Number(rec.lapses)) ? Number(rec.lapses) : 0;
    return Boolean((lapses > 0 && reps < 2) || rec.lastCorrect === false || rec.lastConf === 'low');
  }

  function localDateKey(now = new Date()) {
    const d = now instanceof Date ? now : new Date(now);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function clampDailyGoal(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return DEFAULT_DAILY_GOAL;
    return Math.min(MAX_DAILY_GOAL, Math.max(MIN_DAILY_GOAL, Math.round(n)));
  }

  function parseDateKeyUtc(str) {
    if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
    const [y, m, d] = str.split('-').map(Number);
    const utc = Date.UTC(y, m - 1, d);
    const check = new Date(utc);
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
    return utc;
  }

  function computeDailyPacing(unmasteredCount, examDateStr, todayKey = localDateKey()) {
    const targetMs = parseDateKeyUtc(examDateStr);
    const todayMs = parseDateKeyUtc(todayKey);
    if (targetMs === null || todayMs === null) return null;
    const daysLeft = Math.round((targetMs - todayMs) / (24 * 60 * 60 * 1000));
    if (daysLeft <= 0) return null;
    const remaining = Math.max(0, Number(unmasteredCount) || 0);
    const perDay = remaining === 0 ? 0 : Math.ceil(remaining / daysLeft);
    return {
      daysLeft,
      perDay,
      suggestedGoal: clampDailyGoal(Math.max(MIN_DAILY_GOAL, perDay)),
    };
  }

  function gradeAnswer(question, selectedIndices) {
    if (!question || typeof question !== 'object' || !Array.isArray(question.correct)) {
      return { isCorrect: false, correctSelected: [], wrong: [], missed: [] };
    }
    const validCorrect = question.correct.filter((i) => Number.isInteger(i) && i >= 0);
    const validSelected = Array.isArray(selectedIndices)
      ? selectedIndices.filter((i) => Number.isInteger(i) && i >= 0)
      : [];
    const correctSet = new Set(validCorrect);
    const selectedSet = new Set(validSelected);
    const correctSelected = [];
    const wrong = [];
    const missed = [];

    for (const idx of selectedSet) {
      if (correctSet.has(idx)) {
        correctSelected.push(idx);
      } else {
        wrong.push(idx);
      }
    }
    for (const idx of correctSet) {
      if (!selectedSet.has(idx)) {
        missed.push(idx);
      }
    }

    const isCorrect = wrong.length === 0 && missed.length === 0 && correctSet.size > 0;
    return { isCorrect, correctSelected, wrong, missed };
  }

  function scheduleReview(prevRecord, isCorrect, confidence = 'high', now = Date.now()) {
    const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
    const prev = prevRecord && typeof prevRecord === 'object' ? prevRecord : {};
    const prevRepsRaw = Number(prev.reps);
    const prevReps = Number.isFinite(prevRepsRaw) && prevRepsRaw >= 0 ? Math.round(prevRepsRaw) : 0;
    const prevIntervalRaw = Number(prev.intervalMin);
    const prevInterval = Number.isFinite(prevIntervalRaw) && prevIntervalRaw >= 0
      ? Math.min(MAX_INTERVAL_MIN, Math.round(prevIntervalRaw))
      : 0;
    const prevEaseRaw = Number(prev.ease);
    let ease = Number.isFinite(prevEaseRaw) ? Math.min(3.0, Math.max(1.3, prevEaseRaw)) : 2.5;
    const prevLapsesRaw = Number(prev.lapses);
    let lapses = Number.isFinite(prevLapsesRaw) && prevLapsesRaw >= 0 ? Math.round(prevLapsesRaw) : 0;
    const prevSeenRaw = Number(prev.seen);
    const prevSeen = Number.isFinite(prevSeenRaw) && prevSeenRaw >= 0 ? Math.round(prevSeenRaw) : 0;

    let reps = prevReps;
    let intervalMin = prevInterval;
    const conf = confidence === 'low' ? 'low' : 'high';
    const correct = Boolean(isCorrect);

    if (!correct) {
      reps = 0;
      lapses += 1;
      ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
      // Hypercorrection priority: high-confidence errors return in 2 min, low-confidence in 5 min
      intervalMin = conf === 'high' ? 2 : 5;
    } else if (conf === 'low') {
      reps += 1;
      ease = Math.max(1.3, Number((ease - 0.05).toFixed(2)));
      intervalMin = prevReps === 0
        ? 30
        : Math.min(MAX_INTERVAL_MIN, Math.max(30, Math.round(prevInterval * 1.25)));
    } else {
      reps += 1;
      ease = Math.min(3.0, Number((ease + 0.1).toFixed(2)));
      if (prevReps === 0) {
        intervalMin = 12 * 60;
      } else if (prevReps === 1) {
        intervalMin = 2 * 24 * 60;
      } else {
        intervalMin = Math.min(MAX_INTERVAL_MIN, Math.max(12 * 60, Math.round(prevInterval * ease)));
      }
    }

    const safeInterval = Number.isFinite(intervalMin)
      ? Math.min(MAX_INTERVAL_MIN, Math.max(1, Math.round(intervalMin)))
      : 5;

    return {
      reps,
      intervalMin: safeInterval,
      ease,
      dueAt: safeNow + safeInterval * MIN_MS,
      lastConf: conf,
      lastCorrect: correct,
      lapses,
      seen: prevSeen + 1,
    };
  }

  function filterQuestions(questions, opts = {}) {
    if (!Array.isArray(questions)) return [];
    const safeOpts = opts && typeof opts === 'object' ? opts : {};
    const {
      mode = 'interleaved',
      topic = 'all',
      source = 'all',
      query = '',
      progress = {},
    } = safeOpts;
    const safeProgress = progress && typeof progress === 'object' ? progress : {};
    const qLower = typeof query === 'string' ? query.trim().toLowerCase() : '';

    return questions.filter((q) => {
      if (!q || typeof q !== 'object') return false;
      if (topic !== 'all' && q.topic !== topic) return false;

      if (source === 'predicted' && q.source !== 'predicted') return false;
      if (source === 'exam' && q.source !== 'exam') return false;
      if (source === 'recent') {
        const isRecent = q.source === 'predicted' ||
          (q.source === 'exam' && Array.isArray(q.years) && q.years.some((y) => typeof y === 'number' && y >= 2025));
        if (!isRecent) return false;
      }
      if (source === 'archive') {
        const isArch = q.source === 'exam' && Array.isArray(q.years) && q.years.some((y) => typeof y === 'number' && y <= 2024);
        if (!isArch) return false;
      }

      if (mode === 'recent') {
        const isRecent = q.source === 'predicted' ||
          (q.source === 'exam' && Array.isArray(q.years) && q.years.some((y) => typeof y === 'number' && y >= 2025));
        if (!isRecent) return false;
      } else if (mode === 'weak') {
        const rec = hasOwn(safeProgress, q.id) ? safeProgress[q.id] : null;
        if (!isWeakRecord(rec)) {
          return false;
        }
      }

      if (qLower) {
        const inPrompt = typeof q.prompt === 'string' && q.prompt.toLowerCase().includes(qLower);
        const inTopic = typeof q.topic === 'string' && q.topic.toLowerCase().includes(qLower);
        const inExp = typeof q.explanation === 'string' && q.explanation.toLowerCase().includes(qLower);
        const inOpts = Array.isArray(q.options) && q.options.some((opt) => typeof opt === 'string' && opt.toLowerCase().includes(qLower));
        if (!inPrompt && !inTopic && !inExp && !inOpts) return false;
      }

      return true;
    });
  }

  function parseImportedProgress(rawText, validIdsSet = null) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'A fájl üres.' };
    }
    if (rawText.length > MAX_IMPORT_BYTES) {
      return { ok: false, error: 'A fájl túl nagy (maximum 5 MB).' };
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Érvénytelen JSON formátum.' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'A fájl szerkezete nem megfelelő.' };
    }
    const sourceMap = (hasOwn(parsed, 'progress') && parsed.progress && typeof parsed.progress === 'object' && !Array.isArray(parsed.progress))
      ? parsed.progress
      : parsed;

    const keys = Object.keys(sourceMap);
    if (keys.length > MAX_IMPORT_KEYS) {
      return { ok: false, error: 'Túl sok bejegyzés található a fájlban.' };
    }

    const cleaned = Object.create(null);
    let importedCount = 0;
    let skippedCount = 0;

    for (const id of keys) {
      if (FORBIDDEN_KEYS.has(id) || id.length === 0 || id.length > MAX_IMPORT_KEY_LEN) {
        skippedCount += 1;
        continue;
      }
      if (importedCount >= MAX_IMPORT_ENTRIES) {
        skippedCount += 1;
        continue;
      }
      if (validIdsSet && !validIdsSet.has(id)) {
        skippedCount += 1;
        continue;
      }
      const rec = sourceMap[id];
      if (!rec || typeof rec !== 'object' || Array.isArray(rec)) {
        skippedCount += 1;
        continue;
      }
      const reps = Number(rec.reps);
      const intervalMin = Number(rec.intervalMin);
      const ease = Number(rec.ease);
      const dueAt = Number(rec.dueAt);
      const lapses = Number(rec.lapses);
      const seen = Number(rec.seen);
      const validNumbers = [reps, intervalMin, ease, dueAt, lapses, seen].every((n) => Number.isFinite(n));
      if (!validNumbers || reps < 0 || intervalMin < 0 || ease <= 0 || seen < 0 || lapses < 0) {
        skippedCount += 1;
        continue;
      }
      const lastConf = rec.lastConf === 'low' || rec.lastConf === 'high' ? rec.lastConf : null;
      const lastCorrect = typeof rec.lastCorrect === 'boolean' ? rec.lastCorrect : null;
      cleaned[id] = {
        reps: Math.round(reps),
        intervalMin: Math.min(MAX_INTERVAL_MIN, Math.round(intervalMin)),
        ease: Math.min(3.0, Math.max(1.3, Number(ease.toFixed(2)))),
        dueAt: Math.round(dueAt),
        lastConf,
        lastCorrect,
        lapses: Math.round(lapses),
        seen: Math.round(seen),
      };
      importedCount += 1;
    }

    if (importedCount === 0) {
      return { ok: false, error: 'Nem található érvényes tanulási bejegyzés a fájlban.' };
    }
    let importedGoal = null;
    if (hasOwn(parsed, 'goal') && parsed.goal && typeof parsed.goal === 'object' && !Array.isArray(parsed.goal)) {
      const dg = clampDailyGoal(parsed.goal.dailyGoal);
      const ed = parseDateKeyUtc(parsed.goal.examDate) !== null ? parsed.goal.examDate : '';
      importedGoal = { dailyGoal: dg, examDate: ed };
    }
    const importedTrack = hasOwn(parsed, 'track') && typeof parsed.track === 'string' && hasOwn(EXAM_TRACKS, parsed.track)
      ? parsed.track
      : null;
    return { ok: true, progress: cleaned, importedCount, skippedCount, goal: importedGoal, track: importedTrack };
  }

  function getQuestionPriority(q, progress, now) {
    if (!q || typeof q !== 'object') return 0.0;
    const safeProgress = progress && typeof progress === 'object' ? progress : {};
    const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
    const rec = hasOwn(safeProgress, q.id) ? safeProgress[q.id] : null;
    if (!rec || typeof rec !== 'object' || !rec.seen) return 1.5;
    const dueAt = Number.isFinite(Number(rec.dueAt)) ? Number(rec.dueAt) : safeNow;
    if (dueAt <= safeNow) {
      if (!rec.lastCorrect && rec.lastConf === 'high') return 4.0;
      if (!rec.lastCorrect) return 3.0;
      if (rec.lastConf === 'low') return 2.5;
      return 2.0;
    }
    return 0.0;
  }

  function selectNextQuestion(pool, progress = {}, opts = {}, randomFn = Math.random) {
    if (!Array.isArray(pool) || pool.length === 0) return null;
    const validPool = pool.filter((q) => q && typeof q === 'object');
    if (validPool.length === 0) return null;

    const safeProgress = progress && typeof progress === 'object' ? progress : {};
    const safeOpts = opts && typeof opts === 'object' ? opts : {};
    const {
      now = Date.now(),
      lastQuestionId = null,
      lastTopic = null,
      interleave = true,
    } = safeOpts;
    const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();

    const getDueAt = (q) => {
      const rec = hasOwn(safeProgress, q.id) ? safeProgress[q.id] : null;
      return rec && typeof rec === 'object' && Number.isFinite(Number(rec.dueAt)) ? Number(rec.dueAt) : safeNow;
    };

    const filtered = validPool.length > 1 && lastQuestionId
      ? validPool.filter((q) => q.id !== lastQuestionId)
      : validPool;
    const candidates = filtered.length > 0 ? filtered : validPool;

    let bestPriority = -1;
    const scored = candidates.map((q) => {
      const p = getQuestionPriority(q, safeProgress, safeNow);
      if (p > bestPriority) bestPriority = p;
      return { q, p };
    });

    let topGroup;
    if (bestPriority > 0) {
      topGroup = scored.filter((item) => item.p === bestPriority).map((item) => item.q);
    } else {
      const minDue = Math.min(...candidates.map(getDueAt));
      const windowEnd = minDue + 5 * MIN_MS;
      topGroup = candidates.filter((q) => getDueAt(q) <= windowEnd);
    }

    if (topGroup.length === 0) {
      topGroup = candidates;
    }

    if (interleave && lastTopic) {
      const otherTopic = topGroup.filter((q) => q.topic !== lastTopic);
      if (otherTopic.length > 0) {
        topGroup = otherTopic;
      }
    }

    const r = typeof randomFn === 'function' ? Number(randomFn()) : Math.random();
    const clamped = Number.isFinite(r) ? Math.min(0.999999999, Math.max(0, r)) : 0;
    const idx = Math.floor(clamped * topGroup.length);
    return topGroup[idx] || topGroup[0] || candidates[0] || null;
  }

  function formatIntervalHu(intervalMin) {
    const num = Number(intervalMin);
    const safe = Number.isFinite(num) && num >= 1 ? Math.round(num) : 1;
    if (safe < 60) return `${safe} perc múlva`;
    if (safe < 24 * 60) {
      const hrs = Math.round(safe / 60);
      return `${hrs} óra múlva`;
    }
    const days = Math.round(safe / (24 * 60));
    return `${days} nap múlva`;
  }

  function computeStats(allQuestions, progress = {}, now = Date.now()) {
    const safeQuestions = Array.isArray(allQuestions) ? allQuestions : [];
    const safeProgress = progress && typeof progress === 'object' ? progress : {};
    const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
    const topicMap = new Map();
    let total = 0;
    let mastered = 0;
    let dueCount = 0;
    let unseenCount = 0;
    let weakCount = 0;

    for (const q of safeQuestions) {
      if (!q || typeof q !== 'object') continue;
      total += 1;
      if (!topicMap.has(q.topic)) {
        topicMap.set(q.topic, { topic: q.topic, total: 0, mastered: 0, due: 0, seen: 0 });
      }
      const t = topicMap.get(q.topic);
      t.total += 1;

      const rec = hasOwn(safeProgress, q.id) ? safeProgress[q.id] : null;
      if (!rec || typeof rec !== 'object' || !rec.seen) {
        unseenCount += 1;
      } else {
        t.seen += 1;
        const weak = isWeakRecord(rec);
        const reps = Number.isFinite(Number(rec.reps)) ? Number(rec.reps) : 0;
        const dueAt = Number.isFinite(Number(rec.dueAt)) ? Number(rec.dueAt) : safeNow;
        if (reps >= 2 && rec.lastCorrect === true && !weak) {
          mastered += 1;
          t.mastered += 1;
        }
        if (dueAt <= safeNow) {
          dueCount += 1;
          t.due += 1;
        }
        if (weak) {
          weakCount += 1;
        }
      }
    }

    const perTopic = Array.from(topicMap.values()).sort((a, b) => String(a.topic).localeCompare(String(b.topic), 'hu'));
    return {
      total,
      mastered,
      dueCount,
      unseenCount,
      weakCount,
      perTopic,
    };
  }

  function shouldSuggestEyeBreak(studyStartMs, nowMs = Date.now(), enabled = true) {
    return Boolean(
      enabled &&
      Number.isFinite(studyStartMs) &&
      Number.isFinite(nowMs) &&
      (nowMs - studyStartMs) >= EYE_BREAK_MS
    );
  }

  const LearnCore = {
    STORAGE_KEY,
    DAILY_KEY,
    GOAL_KEY,
    TRACK_KEY,
    SHORTCUTS_KEY,
    EXAM_TRACKS,
    EYE_BREAK_MS,
    DEFAULT_DAILY_GOAL,
    MIN_DAILY_GOAL,
    MAX_DAILY_GOAL,
    MAX_IMPORT_BYTES,
    MAX_IMPORT_KEYS,
    MAX_IMPORT_ENTRIES,
    normalizeTrackId,
    isWeakRecord,
    localDateKey,
    clampDailyGoal,
    computeDailyPacing,
    gradeAnswer,
    scheduleReview,
    filterQuestions,
    parseImportedProgress,
    getQuestionPriority,
    selectNextQuestion,
    formatIntervalHu,
    computeStats,
    shouldSuggestEyeBreak,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LearnCore;
  }
  if (root) {
    root.LearnCore = LearnCore;
  }

  if (typeof document === 'undefined') return;

  document.addEventListener('DOMContentLoaded', () => {
    const trackBanks = {
      infokomm: Array.isArray(root.SZAKMASZTAR_QUESTIONS) ? root.SZAKMASZTAR_QUESTIONS : [],
      rendszeruzemelteto: Array.isArray(root.SZAKMASZTAR_RENDSZER_QUESTIONS) ? root.SZAKMASZTAR_RENDSZER_QUESTIONS : [],
    };
    const validIds = new Set();
    for (const bank of Object.values(trackBanks)) {
      for (const q of bank) validIds.add(q.id);
    }

    function readTrackPref() {
      try {
        return normalizeTrackId(localStorage.getItem(TRACK_KEY));
      } catch {
        return 'infokomm';
      }
    }

    function writeTrackPref(id) {
      try {
        localStorage.setItem(TRACK_KEY, id);
      } catch {
        // Storage unavailable; keep selection in memory only.
      }
    }

    let activeTrack = readTrackPref();
    let allQuestions = trackBanks[activeTrack] || [];

    const VALID_VIEWS = new Set(['practice', 'topics', 'progress', 'settings']);
    const viewSections = {
      practice: document.getElementById('view-practice'),
      topics: document.getElementById('view-topics'),
      progress: document.getElementById('view-progress'),
      settings: document.getElementById('view-settings'),
    };
    const navButtons = Array.from(document.querySelectorAll('[data-nav-view]'));
    const trackSwitcherBar = document.getElementById('trackSwitcherBar');
    const trackButtons = Array.from(document.querySelectorAll('.track-btn[data-track]'));
    const practiceActionBar = document.getElementById('practiceActionBar');
    const siteFooter = document.getElementById('siteFooter');
    const desktopDueBadge = document.getElementById('desktopDueBadge');
    const navDueDot = document.getElementById('navDueDot');
    const navDueSrText = document.getElementById('navDueSrText');

    const practiceDeckTag = document.getElementById('practiceDeckTag');
    const focusToggleBtn = document.getElementById('focusToggleBtn');
    const focusExitBar = document.getElementById('focusExitBar');
    const focusExitBtn = document.getElementById('focusExitBtn');
    const eyeBreakBanner = document.getElementById('eyeBreakBanner');
    const dismissBreakBtn = document.getElementById('dismissBreakBtn');
    const breakCueToggle = document.getElementById('breakCueToggle');
    const shortcutsToggle = document.getElementById('shortcutsToggle');
    const controlsHint = document.getElementById('controlsHint');
    const modeButtons = Array.from(document.querySelectorAll('.seg-btn[data-mode]'));
    const weakCountBadge = document.getElementById('weakCountBadge');
    const activeFilters = document.getElementById('activeFilters');
    const activeFilterChips = document.getElementById('activeFilterChips');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');

    const starterTip = document.getElementById('starterTip');
    const dismissTipBtn = document.getElementById('dismissTipBtn');
    const emptyBanner = document.getElementById('emptyBanner');
    const emptyBannerText = document.getElementById('emptyBannerText');
    const emptyActionBtn = document.getElementById('emptyActionBtn');

    const quizCard = document.getElementById('quizCard');
    const quizForm = document.getElementById('quizForm');
    const quizMetaLine = document.getElementById('quizMetaLine');
    const quizMeta = document.getElementById('quizMeta');
    const quizPrompt = document.getElementById('quizPrompt');
    const quizOptions = document.getElementById('quizOptions');
    const quizFeedback = document.getElementById('quizFeedback');
    const quizFeedbackTitle = document.getElementById('quizFeedbackTitle');
    const quizExplanationBox = document.getElementById('quizExplanationBox');
    const quizExplanationText = document.getElementById('quizExplanationText');
    const quizExplanationDetails = document.getElementById('quizExplanationDetails');
    const quizExplanationDetailsText = document.getElementById('quizExplanationDetailsText');
    const quizFeedbackSchedule = document.getElementById('quizFeedbackSchedule');

    const barDeckTitle = document.getElementById('barDeckTitle');
    const barDeckSub = document.getElementById('barDeckSub');
    const btnSubmitHigh = document.getElementById('btnSubmitHigh');
    const btnSubmitLow = document.getElementById('btnSubmitLow');
    const btnDontKnow = document.getElementById('btnDontKnow');
    const btnNextQuestion = document.getElementById('btnNextQuestion');

    const searchLabel = document.getElementById('searchLabel');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const sourcePills = Array.from(document.querySelectorAll('.chip-btn[data-source]'));
    const searchResultsPanel = document.getElementById('searchResultsPanel');
    const searchResultsCount = document.getElementById('searchResultsCount');
    const startSearchDeckBtn = document.getElementById('startSearchDeckBtn');
    const searchPreviewList = document.getElementById('searchPreviewList');
    const topicsGrid = document.getElementById('topicsGrid');

    const statMastered = document.getElementById('statMastered');
    const statMasteredSub = document.getElementById('statMasteredSub');
    const statDue = document.getElementById('statDue');
    const statDueSub = document.getElementById('statDueSub');
    const statSession = document.getElementById('statSession');
    const statAccuracy = document.getElementById('statAccuracy');
    const statAccuracySub = document.getElementById('statAccuracySub');
    const goalProgressText = document.getElementById('goalProgressText');
    const goalProgressBar = document.getElementById('goalProgressBar');
    const goalDecBtn = document.getElementById('goalDecBtn');
    const goalIncBtn = document.getElementById('goalIncBtn');
    const dailyGoalInput = document.getElementById('dailyGoalInput');
    const examDateInput = document.getElementById('examDateInput');
    const clearExamDateBtn = document.getElementById('clearExamDateBtn');
    const examPacingNote = document.getElementById('examPacingNote');
    const examPacingText = document.getElementById('examPacingText');
    const applyPacingBtn = document.getElementById('applyPacingBtn');
    const practiceWeakBtn = document.getElementById('practiceWeakBtn');
    const progressTopicList = document.getElementById('progressTopicList');

    const exportButtons = Array.from(document.querySelectorAll('[data-export-progress]'));
    const importBtn = document.getElementById('importProgressBtn');
    const importFileInput = document.getElementById('importFileInput');
    const resetConfirmBtn = document.getElementById('confirmResetBtn');
    const resetDialog = document.getElementById('resetDialog');
    const aboutSummary = document.getElementById('aboutSummary');
    const statusNotice = document.getElementById('statusNotice');
    const liveAnnouncer = document.getElementById('liveAnnouncer');
    const alertAnnouncer = document.getElementById('alertAnnouncer');

    let saveWarnShown = false;
    let corruptRecovered = false;
    let progress = loadProgress();
    let daily = loadDailyState();
    let goalSettings = loadGoalSettings();
    let lastQuestionId = null;
    let lastTopic = null;
    let activeQuestion = null;
    let graded = false;
    let activeMode = 'interleaved';
    let activeTopic = 'all';
    let activeSource = 'all';
    let searchQuery = '';
    let searchTimer = null;
    let activeView = 'practice';
    let noticeTimer = null;
    let focusMode = getFlag(FOCUS_MODE_KEY);
    let breakCueEnabled = readBreakPref();
    let shortcutsEnabled = readShortcutsPref();
    let studyStartMs = Date.now();

    function readBreakPref() {
      try {
        return localStorage.getItem(BREAK_CUE_KEY) !== '0';
      } catch {
        return true;
      }
    }

    function writeBreakPref(enabled) {
      try {
        localStorage.setItem(BREAK_CUE_KEY, enabled ? '1' : '0');
      } catch {
        // Storage unavailable; keep state in memory only.
      }
    }

    function readShortcutsPref() {
      try {
        return localStorage.getItem(SHORTCUTS_KEY) !== '0';
      } catch {
        return true;
      }
    }

    function writeShortcutsPref(enabled) {
      try {
        localStorage.setItem(SHORTCUTS_KEY, enabled ? '1' : '0');
      } catch {
        // Storage unavailable; keep state in memory only.
      }
    }

    function getFlag(key) {
      try {
        return localStorage.getItem(key) === '1';
      } catch {
        return false;
      }
    }

    function setFlag(key, value) {
      try {
        if (value) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
      } catch {
        // Storage unavailable; keep state in memory only.
      }
    }

    function loadProgress() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw || raw.trim() === '{}') return Object.create(null);
        const res = parseImportedProgress(raw, validIds);
        if (res.ok) return res.progress;
        try {
          localStorage.setItem(CORRUPT_BACKUP_KEY, raw);
        } catch {
          // Best-effort backup; proceed with empty clean state.
        }
        corruptRecovered = true;
        return Object.create(null);
      } catch {
        return Object.create(null);
      }
    }

    function warnStorageFailure() {
      if (saveWarnShown) return;
      saveWarnShown = true;
      showNotice('Nem sikerült elmenteni a haladást (megtelt vagy tiltott böngésző tárhely).', 'error');
    }

    function saveProgress() {
      const serialized = JSON.stringify(progress);
      try {
        localStorage.setItem(STORAGE_KEY, serialized);
      } catch {
        try {
          localStorage.removeItem(CORRUPT_BACKUP_KEY);
          localStorage.setItem(STORAGE_KEY, serialized);
        } catch {
          warnStorageFailure();
        }
      }
    }

    function freshDailyState(dayKey = localDateKey()) {
      return { day: dayKey, answered: 0, correct: 0, celebratedDay: '' };
    }

    function loadDailyState() {
      const today = localDateKey();
      try {
        const raw = localStorage.getItem(DAILY_KEY);
        if (!raw) return freshDailyState(today);
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || parsed.day !== today) {
          return freshDailyState(today);
        }
        const answered = Number.isFinite(Number(parsed.answered)) && Number(parsed.answered) >= 0
          ? Math.round(Number(parsed.answered)) : 0;
        const correct = Number.isFinite(Number(parsed.correct)) && Number(parsed.correct) >= 0
          ? Math.round(Number(parsed.correct)) : 0;
        const celebratedDay = typeof parsed.celebratedDay === 'string' ? parsed.celebratedDay : '';
        return { day: today, answered, correct, celebratedDay };
      } catch {
        return freshDailyState(today);
      }
    }

    function ensureCurrentDay() {
      const today = localDateKey();
      if (daily.day !== today) {
        daily = freshDailyState(today);
        saveDailyState();
      }
    }

    function saveDailyState() {
      try {
        localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
      } catch {
        warnStorageFailure();
      }
    }

    function loadGoalSettings() {
      try {
        const raw = localStorage.getItem(GOAL_KEY);
        if (!raw) return { dailyGoal: DEFAULT_DAILY_GOAL, examDate: '' };
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
          return { dailyGoal: DEFAULT_DAILY_GOAL, examDate: '' };
        }
        const dailyGoal = clampDailyGoal(parsed.dailyGoal);
        const examDate = parseDateKeyUtc(parsed.examDate) !== null ? parsed.examDate : '';
        return { dailyGoal, examDate };
      } catch {
        return { dailyGoal: DEFAULT_DAILY_GOAL, examDate: '' };
      }
    }

    function saveGoalSettings() {
      try {
        localStorage.setItem(GOAL_KEY, JSON.stringify(goalSettings));
      } catch {
        warnStorageFailure();
      }
    }

    function isNativeAndroid() {
      const cap = root.Capacitor;
      return Boolean(
        cap &&
        typeof cap.isNativePlatform === 'function' &&
        cap.isNativePlatform() &&
        typeof cap.getPlatform === 'function' &&
        cap.getPlatform() === 'android'
      );
    }

    function announce(msg, urgency = 'polite') {
      const target = urgency === 'assertive' ? alertAnnouncer : liveAnnouncer;
      if (!target) return;
      target.textContent = '';
      requestAnimationFrame(() => {
        target.textContent = msg;
      });
    }

    function showNotice(msg, kind = 'ok') {
      if (noticeTimer) clearTimeout(noticeTimer);
      if (statusNotice) {
        statusNotice.textContent = msg;
        statusNotice.className = `status-toast ${kind === 'error' ? 'is-error' : 'is-ok'}`;
        statusNotice.hidden = false;
      }
      announce(msg, kind === 'error' ? 'assertive' : 'polite');
      noticeTimer = setTimeout(() => {
        if (statusNotice) statusNotice.hidden = true;
      }, 4500);
    }

    function makeIconSvg(kind, size = 16) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', String(size));
      svg.setAttribute('height', String(size));
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2.5');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (kind === 'check') {
        path.setAttribute('d', 'M20 6L9 17l-5-5');
      } else if (kind === 'cross') {
        path.setAttribute('d', 'M18 6L6 18M6 6l12 12');
      } else {
        path.setAttribute('d', 'M12 8v5M12 16h.01');
      }
      svg.appendChild(path);
      return svg;
    }

    function makeTag(text, variant = '') {
      const span = document.createElement('span');
      span.className = variant ? `meta-tag meta-tag-${variant}` : 'meta-tag';
      span.textContent = text;
      return span;
    }

    function sourceLabel(src) {
      if (src === 'exam') return 'Vizsgák';
      if (src === 'recent') return '2025-2026 + Várható';
      if (src === 'predicted') return 'Várható (2027+)';
      return 'Összes';
    }

    function describeDeckTitle() {
      if (activeTopic !== 'all') return activeTopic;
      if (activeMode === 'weak') return 'Gyenge pontok';
      if (activeMode === 'recent') return 'Friss (2025+)';
      return 'Vegyes gyakorlás';
    }

    function syncActionBarVisibility() {
      const show = activeView === 'practice' && activeQuestion !== null;
      if (practiceActionBar) practiceActionBar.hidden = !show;
      if (siteFooter) siteFooter.classList.toggle('has-action-bar', show);
      if (viewSections.practice) {
        viewSections.practice.classList.toggle('no-action-bar', !show);
      }
      if (trackSwitcherBar) {
        trackSwitcherBar.hidden = activeView === 'settings';
        trackSwitcherBar.classList.toggle('is-wide', activeView === 'topics' || activeView === 'progress');
      }
    }

    function updateAboutSummary() {
      if (!aboutSummary) return;
      const infoCount = trackBanks.infokomm.length;
      const ruCount = trackBanks.rendszeruzemelteto.length;
      const total = infoCount + ruCount;
      aboutSummary.textContent = `Készítette: Erdővölgyi Bendegúz. Összesen ${total} kérdés két vizsgasorban: Infokommunikációs hálózatépítő (${infoCount}) és Informatikai rendszer- és alkalmazás-üzemeltető technikus (${ruCount}), mindegyikhez magyar magyarázattal.`;
    }

    function formatViewTitle(view) {
      const base = VIEW_TITLES[view] || VIEW_TITLES.practice;
      const track = EXAM_TRACKS[activeTrack];
      return track ? `${base} | ${track.shortLabel}` : base;
    }

    function syncTrackUi() {
      const track = EXAM_TRACKS[activeTrack] || EXAM_TRACKS.infokomm;
      for (const btn of trackButtons) {
        btn.setAttribute('aria-pressed', btn.dataset.track === activeTrack ? 'true' : 'false');
      }
      if (searchLabel) {
        searchLabel.textContent = `Keresés a ${allQuestions.length} kérdésben`;
      }
      if (searchInput && track.searchPlaceholder) {
        searchInput.placeholder = track.searchPlaceholder;
      }
      document.title = formatViewTitle(activeView);
    }

    function switchTrack(nextTrackId, opts = {}) {
      const { announceChange = true } = opts;
      const normalized = normalizeTrackId(nextTrackId);
      if (normalized === activeTrack) return;
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      activeTrack = normalized;
      writeTrackPref(activeTrack);
      allQuestions = trackBanks[activeTrack] || [];
      activeTopic = 'all';
      activeMode = 'interleaved';
      activeSource = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      lastQuestionId = null;
      lastTopic = null;
      syncTrackUi();
      syncFilterControls();
      showNextQuestion();
      renderTopicsView();
      if (announceChange) {
        const track = EXAM_TRACKS[activeTrack];
        announce(`Vizsgasor váltva: ${track.label} (${allQuestions.length} kérdés).`);
      }
    }

    function applyFocusMode(on) {
      focusMode = Boolean(on);
      setFlag(FOCUS_MODE_KEY, focusMode);
      const active = focusMode && activeView === 'practice';
      if (active) {
        document.documentElement.dataset.focus = 'true';
      } else {
        delete document.documentElement.dataset.focus;
      }
      if (focusToggleBtn) {
        focusToggleBtn.setAttribute('aria-pressed', focusMode ? 'true' : 'false');
      }
      if (focusExitBar) {
        focusExitBar.hidden = !active;
      }
    }

    const VIEW_TITLES = {
      practice: 'Gyakorlás | Szakma Sztár Gyakorló',
      topics: 'Témakörök | Szakma Sztár Gyakorló',
      progress: 'Haladás | Szakma Sztár Gyakorló',
      settings: 'Beállítások | Szakma Sztár Gyakorló',
    };

    const VIEW_HEADING_IDS = {
      practice: 'practiceTitle',
      topics: 'topicsTitle',
      progress: 'progressTitle',
      settings: 'settingsTitle',
    };

    function startTopic(topic) {
      activeTopic = topic;
      activeMode = 'topic';
      activeSource = 'all';
      searchQuery = '';
      searchInput.value = '';
      syncFilterControls();
      showNextQuestion();
      switchView('practice', { push: true, focusHeading: true });
    }

    function switchView(nextView, opts = {}) {
      const { push = true, focusHeading = false } = opts;
      const target = VALID_VIEWS.has(nextView) ? nextView : 'practice';
      activeView = target;
      for (const [name, section] of Object.entries(viewSections)) {
        if (section) section.hidden = name !== target;
      }
      for (const btn of navButtons) {
        if (btn.classList.contains('brand-btn')) continue;
        if (btn.dataset.navView === target) {
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.removeAttribute('aria-current');
        }
      }
      document.title = formatViewTitle(target);
      if (target === 'topics') {
        renderTopicsView();
      } else if (target === 'progress') {
        renderTelemetry();
      }
      syncActionBarVisibility();
      applyFocusMode(focusMode);
      if (typeof window.history !== 'undefined' && window.history.replaceState) {
        const hash = target === 'practice' ? '' : `#${target}`;
        const nextUrl = hash || (window.location.pathname + window.location.search);
        if (window.location.hash !== hash) {
          if (push && window.history.pushState) {
            window.history.pushState({ view: target }, '', nextUrl);
          } else {
            window.history.replaceState({ view: target }, '', nextUrl);
          }
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (focusHeading) {
        const heading = document.getElementById(VIEW_HEADING_IDS[target]);
        if (heading) heading.focus({ preventScroll: true });
      }
    }

    function syncFilterControls() {
      for (const btn of modeButtons) {
        const isCurrent = btn.dataset.mode === activeMode && activeTopic === 'all';
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      }
      for (const pill of sourcePills) {
        pill.setAttribute('aria-pressed', pill.dataset.source === activeSource ? 'true' : 'false');
      }
      clearSearchBtn.hidden = searchQuery.length === 0;

      activeFilterChips.textContent = '';
      if (activeTopic !== 'all') {
        activeFilterChips.appendChild(makeTag(`Témakör: ${activeTopic}`, 'info'));
      }
      if (activeSource !== 'all') {
        activeFilterChips.appendChild(makeTag(`Forrás: ${sourceLabel(activeSource)}`, 'info'));
      }
      if (searchQuery.trim()) {
        activeFilterChips.appendChild(makeTag(`Keresés: "${searchQuery.trim()}"`, 'info'));
      }
      activeFilters.hidden = activeFilterChips.children.length === 0;
    }

    function resetAllFilters() {
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      activeMode = 'interleaved';
      activeTopic = 'all';
      activeSource = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      syncFilterControls();
      renderTopicsView();
      showNextQuestion();
    }

    function renderTopicsView() {
      const stats = computeStats(allQuestions, progress, Date.now());
      const pool = filterQuestions(allQuestions, {
        mode: 'interleaved',
        topic: 'all',
        source: activeSource,
        query: searchQuery,
        progress,
      });

      const hasQueryOrSource = searchQuery.trim().length > 0 || activeSource !== 'all';
      if (hasQueryOrSource) {
        searchResultsPanel.hidden = false;
        searchResultsCount.textContent = `${pool.length} találat`;
        startSearchDeckBtn.disabled = pool.length === 0;
        startSearchDeckBtn.textContent = pool.length > 0 ? 'Találatok gyakorlása' : 'Nincs találat';

        searchPreviewList.textContent = '';
        for (const q of pool.slice(0, 8)) {
          const li = document.createElement('li');
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'search-preview-btn';

          const promptEl = document.createElement('span');
          promptEl.className = 'search-preview-prompt';
          promptEl.textContent = q.prompt;

          const metaEl = document.createElement('span');
          metaEl.className = 'search-preview-meta';
          const srcTxt = q.source === 'predicted'
            ? 'Várható (2027+)'
            : `OSZTV ${Array.isArray(q.years) ? q.years.slice().sort((a, b) => b - a).join(', ') : ''}`;
          metaEl.textContent = `${q.topic} | ${srcTxt}`;

          btn.appendChild(promptEl);
          btn.appendChild(metaEl);
          btn.addEventListener('click', () => {
            activeMode = 'interleaved';
            activeTopic = 'all';
            syncFilterControls();
            renderQuestion(q);
            updateDeckLabels(pool.length);
            switchView('practice', { push: true, focusHeading: true });
          });

          li.appendChild(btn);
          searchPreviewList.appendChild(li);
        }
      } else {
        searchResultsPanel.hidden = true;
      }

      topicsGrid.textContent = '';
      for (const item of stats.perTopic) {
        const card = document.createElement('article');
        card.className = 'm3-card topic-card';

        const head = document.createElement('div');
        head.className = 'topic-card-head';

        const titleWrap = document.createElement('div');
        const h3 = document.createElement('h3');
        h3.className = 'type-title topic-card-title';
        h3.textContent = item.topic;
        const sub = document.createElement('p');
        sub.className = 'topic-card-sub';
        sub.textContent = `${item.mastered} / ${item.total} elsajátítva`;
        titleWrap.appendChild(h3);
        titleWrap.appendChild(sub);
        head.appendChild(titleWrap);

        if (item.due > 0) {
          head.appendChild(makeTag(`${item.due} esedékes`, 'warn'));
        }

        const bar = document.createElement('progress');
        bar.className = 'm3-progress';
        bar.max = item.total;
        bar.value = item.mastered;
        bar.setAttribute('aria-label', `${item.topic}: ${item.mastered} / ${item.total}`);

        const foot = document.createElement('div');
        foot.className = 'topic-card-foot';
        const pct = item.total > 0 ? Math.round((item.mastered / item.total) * 100) : 0;
        const pctEl = document.createElement('span');
        pctEl.className = 'type-mono';
        pctEl.style.color = 'var(--ink-subtle)';
        pctEl.textContent = `${pct}% kész`;

        const practiceBtn = document.createElement('button');
        practiceBtn.type = 'button';
        practiceBtn.className = 'btn-tonal';
        practiceBtn.textContent = 'Gyakorlás';
        practiceBtn.addEventListener('click', () => startTopic(item.topic));

        foot.appendChild(pctEl);
        foot.appendChild(practiceBtn);

        card.appendChild(head);
        card.appendChild(bar);
        card.appendChild(foot);
        topicsGrid.appendChild(card);
      }
    }

    function updateDeckLabels(poolCount) {
      const title = describeDeckTitle();
      if (practiceDeckTag) practiceDeckTag.textContent = `${poolCount} kérdés`;
      if (barDeckTitle) barDeckTitle.textContent = title;
      if (barDeckSub) barDeckSub.textContent = `${poolCount} kérdés`;
    }

    function renderGoalCard(stats) {
      if (!goalProgressText || !goalProgressBar) return;
      const goal = goalSettings.dailyGoal;
      const done = daily.answered;
      const remainingGoal = Math.max(0, goal - done);
      goalProgressText.textContent = done >= goal
        ? `${done} / ${goal} kérdés ma (kész)`
        : `${done} / ${goal} kérdés ma`;
      goalProgressBar.max = goal;
      goalProgressBar.value = Math.min(done, goal);
      goalProgressBar.setAttribute('aria-label', `Napi cél: ${done} / ${goal} kérdés`);

      if (dailyGoalInput && document.activeElement !== dailyGoalInput) {
        dailyGoalInput.value = String(goal);
      }
      if (goalDecBtn) goalDecBtn.disabled = goal <= MIN_DAILY_GOAL;
      if (goalIncBtn) goalIncBtn.disabled = goal >= MAX_DAILY_GOAL;
      if (examDateInput && document.activeElement !== examDateInput) {
        examDateInput.value = goalSettings.examDate;
      }
      if (clearExamDateBtn) clearExamDateBtn.hidden = !goalSettings.examDate;

      if (!examPacingNote || !examPacingText || !applyPacingBtn) return;
      if (!goalSettings.examDate) {
        examPacingNote.hidden = true;
        return;
      }
      const unmastered = Math.max(0, stats.total - stats.mastered);
      const pacing = computeDailyPacing(unmastered, goalSettings.examDate, daily.day);
      examPacingNote.hidden = false;
      if (!pacing) {
        examPacingText.textContent = 'A megadott vizsgadátum már elmúlt vagy mai.';
        applyPacingBtn.hidden = true;
        return;
      }
      if (unmastered === 0) {
        examPacingText.textContent = `${pacing.daysLeft} nap van hátra. Minden kérdést elsajátítottál, elég a napi ${goal} ismétlés.`;
        applyPacingBtn.hidden = true;
        return;
      }
      const capNote = pacing.perDay > MAX_DAILY_GOAL ? ` (napi maximum: ${MAX_DAILY_GOAL})` : '';
      examPacingText.textContent = `${pacing.daysLeft} nap van hátra · ${unmastered} nem elsajátított kérdéshez ajánlott: ${pacing.perDay} kérdés/nap${capNote}.` + (remainingGoal > 0 ? '' : ' Mai cél kész.');
      applyPacingBtn.hidden = pacing.suggestedGoal === goal;
      applyPacingBtn.textContent = `Beállítás: ${pacing.suggestedGoal} / nap`;
      applyPacingBtn.dataset.suggestedGoal = String(pacing.suggestedGoal);
    }

    function renderTelemetry() {
      ensureCurrentDay();
      const stats = computeStats(allQuestions, progress, Date.now());
      const pct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
      const acc = daily.answered > 0 ? Math.round((daily.correct / daily.answered) * 100) : 0;

      statMastered.textContent = `${stats.mastered} / ${stats.total}`;
      statMasteredSub.textContent = `${pct}% kész`;
      statDue.textContent = String(stats.dueCount);
      statDueSub.textContent = `${stats.weakCount} gyenge pont`;
      statSession.textContent = String(daily.answered);
      statAccuracy.textContent = `${acc}%`;
      statAccuracySub.textContent = `${daily.correct} helyes ma`;
      renderGoalCard(stats);

      weakCountBadge.textContent = String(stats.weakCount);
      weakCountBadge.hidden = stats.weakCount === 0;
      weakCountBadge.classList.toggle('has-weak', stats.weakCount > 0);

      if (desktopDueBadge) {
        desktopDueBadge.textContent = String(stats.dueCount);
        desktopDueBadge.hidden = stats.dueCount === 0;
      }
      if (navDueDot) navDueDot.hidden = stats.dueCount === 0;
      if (navDueSrText) {
        navDueSrText.textContent = stats.dueCount > 0 ? ` (${stats.dueCount} esedékes)` : '';
      }

      practiceWeakBtn.disabled = stats.weakCount === 0;
      practiceWeakBtn.textContent = stats.weakCount > 0
        ? `Gyenge pontok gyakorlása (${stats.weakCount})`
        : 'Nincs gyenge pont még';

      progressTopicList.textContent = '';
      for (const item of stats.perTopic) {
        const li = document.createElement('li');
        li.className = 'mastery-row';

        const head = document.createElement('div');
        head.className = 'mastery-row-head';

        const nameWrap = document.createElement('div');
        const name = document.createElement('p');
        name.className = 'type-subtitle';
        name.textContent = item.topic;
        const meta = document.createElement('p');
        meta.className = 'mastery-row-meta';
        meta.textContent = `${item.mastered} / ${item.total} elsajátítva` + (item.due > 0 ? ` | ${item.due} esedékes` : '');
        nameWrap.appendChild(name);
        nameWrap.appendChild(meta);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secondary';
        btn.textContent = 'Gyakorlás';
        btn.addEventListener('click', () => startTopic(item.topic));

        head.appendChild(nameWrap);
        head.appendChild(btn);

        const bar = document.createElement('progress');
        bar.className = 'm3-progress';
        bar.max = item.total;
        bar.value = item.mastered;
        bar.setAttribute('aria-label', `${item.topic}: ${item.mastered} / ${item.total}`);

        li.appendChild(head);
        li.appendChild(bar);
        progressTopicList.appendChild(li);
      }
    }

    function getActivePool() {
      return filterQuestions(allQuestions, {
        mode: activeMode,
        topic: activeTopic,
        source: activeSource,
        query: searchQuery,
        progress,
      });
    }

    function showNextQuestion(opts = {}) {
      const { moveFocus = false } = opts && typeof opts === 'object' ? opts : {};
      syncFilterControls();
      renderTelemetry();

      if (allQuestions.length === 0) {
        activeQuestion = null;
        if (quizCard) quizCard.hidden = true;
        if (emptyBanner) emptyBanner.hidden = false;
        if (emptyBannerText) emptyBannerText.textContent = 'A kiválasztott kérdésbank nem töltődött be.';
        if (emptyActionBtn) emptyActionBtn.hidden = true;
        updateDeckLabels(0);
        syncActionBarVisibility();
        return;
      }

      if (eyeBreakBanner) {
        eyeBreakBanner.hidden = !shouldSuggestEyeBreak(studyStartMs, Date.now(), breakCueEnabled);
      }

      const pool = getActivePool();
      updateDeckLabels(pool.length);

      if (pool.length === 0) {
        activeQuestion = null;
        if (quizCard) quizCard.hidden = true;
        if (emptyBanner) emptyBanner.hidden = false;
        if (emptyBannerText) {
          if (searchQuery.trim()) {
            emptyBannerText.textContent = `Nincs találat erre a keresésre: "${searchQuery.trim()}".`;
          } else if (activeMode === 'weak') {
            emptyBannerText.textContent = 'Még nincs elrontott vagy tippelt kérdésed. Kezdd a Vegyes móddal!';
          } else {
            emptyBannerText.textContent = 'Ezzel a szűrőkombinációval nincs kérdés.';
          }
        }
        if (emptyActionBtn) {
          emptyActionBtn.hidden = false;
          if (moveFocus) emptyActionBtn.focus({ preventScroll: true });
        }
        syncActionBarVisibility();
        return;
      }

      if (emptyBanner) emptyBanner.hidden = true;
      if (quizCard) quizCard.hidden = false;

      const q = selectNextQuestion(pool, progress, {
        now: Date.now(),
        lastQuestionId,
        lastTopic,
        interleave: activeMode !== 'topic',
      });
      if (!q) {
        activeQuestion = null;
        if (quizCard) quizCard.hidden = true;
        if (emptyBanner) emptyBanner.hidden = false;
        if (emptyBannerText) emptyBannerText.textContent = 'Nem sikerült kérdést kiválasztani.';
        if (emptyActionBtn) emptyActionBtn.hidden = false;
        syncActionBarVisibility();
        return;
      }
      renderQuestion(q);
      syncActionBarVisibility();
      if (moveFocus && quizPrompt) {
        quizPrompt.focus({ preventScroll: true });
      }
    }

    function renderQuestion(q) {
      if (!q || !quizOptions || !quizPrompt) return;
      activeQuestion = q;
      graded = false;
      lastQuestionId = q.id;
      lastTopic = q.topic;
      if (quizCard) quizCard.hidden = false;
      if (emptyBanner) emptyBanner.hidden = true;

      const rec = hasOwn(progress, q.id) ? progress[q.id] : null;
      const yrs = Array.isArray(q.years) ? q.years.slice().sort((a, b) => b - a).join(', ') : '';
      const sourceText = q.source === 'predicted' ? 'Várható kérdés (2027+)' : `OSZTV ${yrs}`;
      const hasWarningPill = Boolean(rec && rec.seen && (!rec.lastCorrect || rec.lastConf === 'low'));
      const statusText = !rec || !rec.seen
        ? 'Új kérdés'
        : hasWarningPill
          ? ''
          : `Ismétlés #${rec.reps}`;

      if (quizMetaLine) {
        quizMetaLine.textContent = statusText
          ? [sourceText, q.topic, statusText].join(' · ')
          : [sourceText, q.topic].join(' · ');
      }

      quizMeta.textContent = '';
      if (q.multi) {
        quizMeta.appendChild(makeTag('Több válasz is helyes', 'info'));
      }
      if (rec && rec.seen && !rec.lastCorrect) {
        quizMeta.appendChild(makeTag('Korábbi hiba', 'warn'));
      } else if (rec && rec.seen && rec.lastConf === 'low') {
        quizMeta.appendChild(makeTag('Korábban tippelt', 'warn'));
      }
      quizMeta.hidden = quizMeta.children.length === 0;

      quizPrompt.textContent = q.prompt;
      quizOptions.textContent = '';
      const legend = document.createElement('legend');
      legend.className = 'visually-hidden';
      legend.textContent = q.multi ? 'Jelöld be az összes helyes választ' : 'Válassz egy választ';
      quizOptions.appendChild(legend);

      const inputType = q.multi ? 'checkbox' : 'radio';
      q.options.forEach((optText, idx) => {
        const label = document.createElement('label');
        label.className = 'option-card';
        label.dataset.index = String(idx);

        const input = document.createElement('input');
        input.type = inputType;
        input.name = 'quizOption';
        input.value = String(idx);
        input.id = `opt-${idx}`;
        input.className = 'visually-hidden';

        const controlBox = document.createElement('span');
        controlBox.className = q.multi ? 'm3-control-box' : 'm3-control-box is-radio';
        controlBox.setAttribute('aria-hidden', 'true');
        if (q.multi) {
          const checkSvg = makeIconSvg('check', 14);
          checkSvg.classList.add('m3-control-check');
          controlBox.appendChild(checkSvg);
        } else {
          const dot = document.createElement('span');
          dot.className = 'm3-control-dot';
          controlBox.appendChild(dot);
        }

        const content = document.createElement('span');
        content.className = 'option-content';

        const textRow = document.createElement('span');
        const keySpan = document.createElement('span');
        keySpan.className = 'option-key';
        keySpan.textContent = `${idx + 1}.`;
        textRow.appendChild(keySpan);
        textRow.appendChild(document.createTextNode(optText));
        content.appendChild(textRow);

        label.appendChild(input);
        label.appendChild(controlBox);
        label.appendChild(content);
        quizOptions.appendChild(label);
      });

      quizFeedback.hidden = true;
      quizFeedback.className = 'quiz-feedback';
      quizFeedbackTitle.textContent = '';
      quizExplanationBox.hidden = true;
      quizExplanationText.textContent = '';
      quizExplanationDetails.hidden = true;
      quizExplanationDetails.open = false;
      quizExplanationDetailsText.textContent = '';
      quizFeedbackSchedule.hidden = true;
      quizFeedbackSchedule.textContent = '';

      btnSubmitHigh.hidden = false;
      btnSubmitLow.hidden = false;
      btnDontKnow.hidden = false;
      btnNextQuestion.hidden = true;
    }

    function submitAnswer(confidence, skipSelection = false) {
      if (!activeQuestion || graded) return;

      const checked = skipSelection
        ? []
        : Array.from(quizOptions.querySelectorAll('input:checked')).map((el) => parseInt(el.value, 10));

      if (!skipSelection && checked.length === 0) {
        quizFeedbackTitle.textContent = '';
        quizFeedbackTitle.appendChild(makeIconSvg('warn'));
        quizFeedbackTitle.appendChild(document.createTextNode('Válassz legalább egy opciót, vagy nyomd meg a Nem tudom gombot.'));
        quizExplanationBox.hidden = true;
        quizExplanationDetails.hidden = true;
        quizFeedbackSchedule.hidden = true;
        quizFeedback.className = 'quiz-feedback is-wrong';
        quizFeedback.hidden = false;
        showNotice('Válassz legalább egy opciót, vagy nyomd meg a Nem tudom gombot.', 'error');
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        quizFeedback.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
        return;
      }

      graded = true;
      const res = gradeAnswer(activeQuestion, checked);
      const updatedRec = scheduleReview(progress[activeQuestion.id], res.isCorrect, confidence, Date.now());
      progress[activeQuestion.id] = updatedRec;
      saveProgress();

      ensureCurrentDay();
      daily.answered += 1;
      if (res.isCorrect) daily.correct += 1;
      const hitGoalNow = daily.answered >= goalSettings.dailyGoal && daily.celebratedDay !== daily.day;
      if (hitGoalNow) {
        daily.celebratedDay = daily.day;
      }
      saveDailyState();
      renderTelemetry();
      if (hitGoalNow) {
        showNotice(`Elérted a mai tanulási célt (${goalSettings.dailyGoal} kérdés)!`, 'ok');
      }
      updateDeckLabels(getActivePool().length);

      const cards = quizOptions.querySelectorAll('.option-card');
      cards.forEach((card) => {
        const idx = parseInt(card.dataset.index, 10);
        const input = card.querySelector('input');
        input.disabled = true;
        card.classList.add('is-locked');

        const content = card.querySelector('.option-content');
        let badgeText = '';
        let badgeKind = '';
        if (res.correctSelected.includes(idx)) {
          card.classList.add('is-correct');
          badgeText = 'Helyes';
          badgeKind = 'check';
        } else if (res.wrong.includes(idx)) {
          card.classList.add('is-wrong');
          badgeText = 'Hibás választás';
          badgeKind = 'cross';
        } else if (res.missed.includes(idx)) {
          card.classList.add('is-missed');
          badgeText = 'Helyes megoldás';
          badgeKind = 'warn';
        }
        if (badgeText) {
          const status = document.createElement('span');
          status.className = 'option-status';
          status.appendChild(makeIconSvg(badgeKind, 14));
          status.appendChild(document.createTextNode(badgeText));
          content.appendChild(status);
        }
      });

      quizFeedbackTitle.textContent = '';
      quizFeedbackTitle.appendChild(makeIconSvg(res.isCorrect ? 'check' : 'cross'));

      const correctLabels = activeQuestion.correct.map((i) => `${i + 1}.`).join(', ');
      let announceLabel = '';
      if (res.isCorrect) {
        announceLabel = confidence === 'low' ? 'Helyes válasz (tippként jelölve, hamarabb visszakérdezzük).' : 'Helyes válasz!';
      } else if (skipSelection) {
        announceLabel = `Megoldás megmutatva. Helyes: ${correctLabels}`;
      } else {
        announceLabel = confidence === 'high'
          ? `Hibás válasz. Helyes: ${correctLabels} (hamarosan újra kérdezzük).`
          : `Hibás válasz. Helyes: ${correctLabels}`;
      }
      quizFeedbackTitle.appendChild(document.createTextNode(announceLabel));

      if (activeQuestion.explanation) {
        if (res.isCorrect) {
          quizExplanationBox.hidden = true;
          quizExplanationDetailsText.textContent = activeQuestion.explanation;
          quizExplanationDetails.open = false;
          quizExplanationDetails.hidden = false;
        } else {
          quizExplanationDetails.hidden = true;
          quizExplanationText.textContent = activeQuestion.explanation;
          quizExplanationBox.hidden = false;
        }
      } else {
        quizExplanationBox.hidden = true;
        quizExplanationDetails.hidden = true;
      }

      quizFeedbackSchedule.textContent = `Következő ismétlés: ${formatIntervalHu(updatedRec.intervalMin)}`;
      quizFeedbackSchedule.hidden = false;

      quizFeedback.className = res.isCorrect ? 'quiz-feedback is-correct' : 'quiz-feedback is-wrong';
      quizFeedback.hidden = false;
      announce(announceLabel);

      btnSubmitHigh.hidden = true;
      btnSubmitLow.hidden = true;
      btnDontKnow.hidden = true;
      btnNextQuestion.hidden = false;
      btnNextQuestion.focus({ preventScroll: true });

      if (!res.isCorrect || skipSelection) {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        quizFeedback.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    }

    async function exportProgressJson() {
      const payload = JSON.stringify({
        exportedAt: new Date().toISOString(),
        track: activeTrack,
        progress,
        goal: goalSettings,
      }, null, 2);
      const cap = root.Capacitor;
      const plugins = cap && cap.Plugins ? cap.Plugins : null;
      if (isNativeAndroid() && plugins && plugins.Filesystem && plugins.Share) {
        try {
          const written = await plugins.Filesystem.writeFile({
            path: 'exports/szakmasztar-haladas.json',
            data: payload,
            directory: 'CACHE',
            encoding: 'utf8',
            recursive: true,
          });
          await plugins.Share.share({
            title: 'Szakma Sztár haladás',
            text: 'Elmentett tanulási haladás (JSON).',
            url: written.uri,
            dialogTitle: 'Haladás mentése vagy megosztása',
          });
          showNotice('Haladás előkészítve megosztásra.', 'ok');
          return;
        } catch (err) {
          const msg = err && err.message ? String(err.message).toLowerCase() : '';
          if (msg.includes('cancel')) return;
          // Fall through to standard download if plugin share fails.
        }
      }
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'szakmasztar-haladas.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showNotice('Haladás exportálva a szakmasztar-haladas.json fájlba.', 'ok');
    }

    // Event bindings
    for (const btn of navButtons) {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.navView, { push: true, focusHeading: true });
      });
    }

    function updateDailyGoal(nextVal) {
      goalSettings.dailyGoal = clampDailyGoal(nextVal);
      if (daily.answered < goalSettings.dailyGoal) {
        daily.celebratedDay = '';
        saveDailyState();
      }
      saveGoalSettings();
      if (dailyGoalInput) dailyGoalInput.value = String(goalSettings.dailyGoal);
      renderTelemetry();
    }

    if (goalDecBtn) {
      goalDecBtn.addEventListener('click', () => updateDailyGoal(goalSettings.dailyGoal - 5));
    }
    if (goalIncBtn) {
      goalIncBtn.addEventListener('click', () => updateDailyGoal(goalSettings.dailyGoal + 5));
    }
    if (dailyGoalInput) {
      dailyGoalInput.addEventListener('change', () => updateDailyGoal(dailyGoalInput.value));
    }
    if (examDateInput) {
      examDateInput.addEventListener('change', () => {
        const val = examDateInput.value;
        goalSettings.examDate = parseDateKeyUtc(val) !== null ? val : '';
        saveGoalSettings();
        renderTelemetry();
      });
    }
    if (clearExamDateBtn) {
      clearExamDateBtn.addEventListener('click', () => {
        goalSettings.examDate = '';
        if (examDateInput) examDateInput.value = '';
        saveGoalSettings();
        renderTelemetry();
      });
    }
    if (applyPacingBtn) {
      applyPacingBtn.addEventListener('click', () => {
        const suggested = Number(applyPacingBtn.dataset.suggestedGoal);
        if (Number.isFinite(suggested)) updateDailyGoal(suggested);
      });
    }

    if (getFlag(TIP_DISMISSED_KEY)) {
      starterTip.hidden = true;
    }
    dismissTipBtn.addEventListener('click', () => {
      starterTip.hidden = true;
      setFlag(TIP_DISMISSED_KEY, true);
    });

    if (focusToggleBtn) {
      focusToggleBtn.addEventListener('click', () => {
        applyFocusMode(!focusMode);
        if (focusMode && focusExitBtn) focusExitBtn.focus({ preventScroll: true });
      });
    }
    if (focusExitBtn) {
      focusExitBtn.addEventListener('click', () => {
        applyFocusMode(false);
        if (focusToggleBtn) focusToggleBtn.focus({ preventScroll: true });
      });
    }
    function syncShortcutsUi() {
      if (shortcutsToggle) {
        shortcutsToggle.checked = shortcutsEnabled;
        shortcutsToggle.setAttribute('aria-checked', shortcutsEnabled ? 'true' : 'false');
      }
      if (controlsHint) {
        controlsHint.hidden = !shortcutsEnabled;
      }
    }

    if (breakCueToggle) {
      breakCueToggle.checked = breakCueEnabled;
      breakCueToggle.setAttribute('aria-checked', breakCueEnabled ? 'true' : 'false');
      breakCueToggle.addEventListener('change', () => {
        breakCueEnabled = breakCueToggle.checked;
        breakCueToggle.setAttribute('aria-checked', breakCueEnabled ? 'true' : 'false');
        writeBreakPref(breakCueEnabled);
        studyStartMs = Date.now();
        if (!breakCueEnabled && eyeBreakBanner) eyeBreakBanner.hidden = true;
      });
    }
    syncShortcutsUi();
    if (shortcutsToggle) {
      shortcutsToggle.addEventListener('change', () => {
        shortcutsEnabled = shortcutsToggle.checked;
        writeShortcutsPref(shortcutsEnabled);
        syncShortcutsUi();
      });
    }
    if (dismissBreakBtn) {
      dismissBreakBtn.addEventListener('click', () => {
        studyStartMs = Date.now();
        if (eyeBreakBanner) eyeBreakBanner.hidden = true;
      });
    }

    for (const btn of modeButtons) {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.mode;
        activeTopic = 'all';
        syncFilterControls();
        showNextQuestion();
      });
    }

    for (const pill of sourcePills) {
      pill.addEventListener('click', () => {
        activeSource = pill.dataset.source;
        syncFilterControls();
        renderTopicsView();
        showNextQuestion();
      });
    }

    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      clearSearchBtn.hidden = searchQuery.length === 0;
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchTimer = null;
        syncFilterControls();
        renderTopicsView();
      }, 150);
    });

    clearSearchBtn.addEventListener('click', () => {
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      searchQuery = '';
      searchInput.value = '';
      syncFilterControls();
      renderTopicsView();
      searchInput.focus();
    });

    startSearchDeckBtn.addEventListener('click', () => {
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      activeTopic = 'all';
      activeMode = 'interleaved';
      syncFilterControls();
      showNextQuestion();
      switchView('practice', { push: true, focusHeading: true });
    });

    practiceWeakBtn.addEventListener('click', () => {
      activeMode = 'weak';
      activeTopic = 'all';
      syncFilterControls();
      showNextQuestion();
      switchView('practice', { push: true, focusHeading: true });
    });

    clearFiltersBtn.addEventListener('click', resetAllFilters);
    emptyActionBtn.addEventListener('click', resetAllFilters);

    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitAnswer('high', false);
    });
    btnSubmitLow.addEventListener('click', () => submitAnswer('low', false));
    btnDontKnow.addEventListener('click', () => submitAnswer('low', true));
    btnNextQuestion.addEventListener('click', () => showNextQuestion({ moveFocus: true }));

    for (const btn of exportButtons) {
      btn.addEventListener('click', exportProgressJson);
    }

    importBtn.addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });

    importFileInput.addEventListener('change', async () => {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file) return;
      if (file.size > MAX_IMPORT_BYTES) {
        showNotice('Sikertelen importálás: a fájl túl nagy (maximum 5 MB).', 'error');
        return;
      }
      try {
        const text = await file.text();
        const res = parseImportedProgress(text, validIds);
        if (!res.ok) {
          showNotice(`Sikertelen importálás: ${res.error}`, 'error');
          return;
        }
        progress = res.progress;
        saveProgress();
        if (res.goal) {
          goalSettings = res.goal;
          saveGoalSettings();
        }
        if (res.track && res.track !== activeTrack) {
          switchTrack(res.track, { announceChange: false });
        } else {
          showNextQuestion();
          if (activeView === 'topics') renderTopicsView();
        }
        const extra = res.skippedCount > 0 ? ` (${res.skippedCount} ismeretlen bejegyzés kihagyva)` : '';
        showNotice(`Betöltve: ${res.importedCount} kérdés haladása${extra}.`, 'ok');
      } catch {
        showNotice('Sikertelen importálás: a fájl nem olvasható.', 'error');
      }
    });

    resetConfirmBtn.addEventListener('click', () => {
      progress = Object.create(null);
      daily = freshDailyState();
      saveProgress();
      saveDailyState();
      if (resetDialog && resetDialog.open) resetDialog.close();
      resetAllFilters();
      showNotice('A tanulási haladás törölve lett ebből a böngészőből.', 'ok');
    });

    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (activeView !== 'practice' || document.querySelector('dialog[open]')) return;

      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toUpperCase() : '';
      const role = target && typeof target.getAttribute === 'function' ? String(target.getAttribute('role') || '').toLowerCase() : '';
      const inputType = target && target.type ? String(target.type).toLowerCase() : '';
      const isTextField = tag === 'TEXTAREA' || tag === 'SELECT' || role === 'textbox' || role === 'searchbox' ||
        (tag === 'INPUT' && inputType !== 'radio' && inputType !== 'checkbox');
      if (isTextField || (target && target.isContentEditable)) return;

      if (e.key === 'Escape' && focusMode) {
        e.preventDefault();
        applyFocusMode(false);
        if (focusToggleBtn) focusToggleBtn.focus({ preventScroll: true });
        return;
      }

      if (!shortcutsEnabled) return;

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        applyFocusMode(!focusMode);
        if (focusMode && focusExitBtn) focusExitBtn.focus({ preventScroll: true });
        else if (!focusMode && focusToggleBtn) focusToggleBtn.focus({ preventScroll: true });
        return;
      }

      if (!graded && e.key >= '1' && e.key <= '6') {
        const idx = parseInt(e.key, 10) - 1;
        const input = document.getElementById(`opt-${idx}`);
        if (input && !input.disabled) {
          e.preventDefault();
          input.checked = input.type === 'checkbox' ? !input.checked : true;
          input.focus();
        }
        return;
      }

      if (!graded && e.key === '0') {
        e.preventDefault();
        submitAnswer('low', true);
      } else if (!graded && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        submitAnswer('low', false);
      } else if (graded && (e.key === 'n' || e.key === 'N' || (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A' && tag !== 'SUMMARY'))) {
        e.preventDefault();
        showNextQuestion({ moveFocus: true });
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        progress = loadProgress();
        renderTelemetry();
        if (activeView === 'topics') renderTopicsView();
        if (activeQuestion) updateDeckLabels(getActivePool().length);
      } else if (e.key === DAILY_KEY) {
        daily = loadDailyState();
        renderTelemetry();
      } else if (e.key === GOAL_KEY) {
        goalSettings = loadGoalSettings();
        renderTelemetry();
      } else if (e.key === TRACK_KEY) {
        const nextTrack = readTrackPref();
        if (nextTrack !== activeTrack) {
          switchTrack(nextTrack, { announceChange: false });
        }
      } else if (e.key === SHORTCUTS_KEY) {
        shortcutsEnabled = readShortcutsPref();
        syncShortcutsUi();
      } else if (e.key === BREAK_CUE_KEY) {
        breakCueEnabled = readBreakPref();
        if (breakCueToggle) {
          breakCueToggle.checked = breakCueEnabled;
          breakCueToggle.setAttribute('aria-checked', breakCueEnabled ? 'true' : 'false');
        }
        if (!breakCueEnabled && eyeBreakBanner) eyeBreakBanner.hidden = true;
      }
    });

    window.addEventListener('error', (e) => {
      console.error('Váratlan hiba:', e.error || e.message);
    });
    window.addEventListener('unhandledrejection', (e) => {
      console.error('Kezeletlen ígéret hiba:', e.reason);
    });

    function handleHistoryChange() {
      const h = window.location.hash.replace(/^#/, '');
      const next = VALID_VIEWS.has(h) ? h : 'practice';
      if (next !== activeView) {
        switchView(next, { push: false, focusHeading: true });
      }
    }
    window.addEventListener('popstate', handleHistoryChange);
    window.addEventListener('hashchange', handleHistoryChange);

    if (isNativeAndroid() && root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.App) {
      root.Capacitor.Plugins.App.addListener('backButton', () => {
        const openDialog = document.querySelector('dialog[open]');
        if (openDialog && typeof openDialog.close === 'function') {
          openDialog.close();
          return;
        }
        if (activeView === 'practice' && focusMode) {
          applyFocusMode(false);
          if (focusToggleBtn) focusToggleBtn.focus({ preventScroll: true });
          return;
        }
        if (activeView !== 'practice') {
          switchView('practice', { push: false, focusHeading: true });
          return;
        }
        root.Capacitor.Plugins.App.exitApp();
      });
    }

    if ('serviceWorker' in navigator && !isNativeAndroid() && /^https?:$/.test(window.location.protocol)) {
      const registerSw = () => navigator.serviceWorker.register('./sw.js')
        .catch((err) => console.warn('Service Worker regisztráció sikertelen:', err));
      if (document.readyState === 'complete') registerSw();
      else window.addEventListener('load', registerSw, { once: true });
    }

    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persist().catch(() => {});
    }

    const initialHash = window.location.hash.replace(/^#/, '');
    for (const btn of trackButtons) {
      btn.addEventListener('click', () => {
        switchTrack(btn.dataset.track, { announceChange: true });
      });
    }
    updateAboutSummary();
    syncTrackUi();
    showNextQuestion();
    renderTopicsView();
    if (VALID_VIEWS.has(initialHash)) {
      switchView(initialHash, { push: false, focusHeading: false });
    } else {
      document.title = formatViewTitle('practice');
      syncActionBarVisibility();
      applyFocusMode(focusMode);
    }
    if (corruptRecovered) {
      showNotice('A mentett haladás sérült volt, biztonsági másolat készült róla a böngészőben.', 'error');
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

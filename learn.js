// Adaptive Spaced Repetition + Interleaving Learning Engine (Szakma Sztar)
(function (root) {
  const STORAGE_KEY = 'szakmasztar_srs_v1';
  const TIP_DISMISSED_KEY = 'szakmasztar_tip_dismissed_v1';
  const FOCUS_KEY = 'szakmasztar_focus_v1';
  const MIN_MS = 60 * 1000;
  const MAX_INTERVAL_MIN = 45 * 24 * 60;

  function gradeAnswer(question, selectedIndices) {
    const correctSet = new Set(question.correct || []);
    const selectedSet = new Set(selectedIndices || []);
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
    const prev = prevRecord || {
      reps: 0,
      intervalMin: 0,
      ease: 2.5,
      dueAt: 0,
      lastConf: null,
      lastCorrect: null,
      lapses: 0,
      seen: 0,
    };

    let reps = prev.reps || 0;
    let intervalMin = prev.intervalMin || 0;
    let ease = typeof prev.ease === 'number' ? prev.ease : 2.5;
    let lapses = prev.lapses || 0;
    const conf = confidence === 'low' ? 'low' : 'high';

    if (!isCorrect) {
      reps = 0;
      lapses += 1;
      ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
      // Hypercorrection priority: high-confidence errors return in 2 min, low-confidence in 5 min
      intervalMin = conf === 'high' ? 2 : 5;
    } else if (conf === 'low') {
      reps += 1;
      ease = Math.max(1.3, Number((ease - 0.05).toFixed(2)));
      intervalMin = prev.reps === 0
        ? 30
        : Math.min(MAX_INTERVAL_MIN, Math.max(30, Math.round(intervalMin * 1.25)));
    } else {
      reps += 1;
      ease = Math.min(3.0, Number((ease + 0.1).toFixed(2)));
      if (prev.reps === 0) {
        intervalMin = 12 * 60;
      } else if (prev.reps === 1) {
        intervalMin = 2 * 24 * 60;
      } else {
        intervalMin = Math.min(MAX_INTERVAL_MIN, Math.round(intervalMin * ease));
      }
    }

    return {
      reps,
      intervalMin,
      ease,
      dueAt: now + intervalMin * MIN_MS,
      lastConf: conf,
      lastCorrect: Boolean(isCorrect),
      lapses,
      seen: (prev.seen || 0) + 1,
    };
  }

  function filterQuestions(questions, opts = {}) {
    if (!Array.isArray(questions)) return [];
    const {
      mode = 'interleaved',
      topic = 'all',
      source = 'all',
      query = '',
      progress = {},
    } = opts;

    const qLower = typeof query === 'string' ? query.trim().toLowerCase() : '';

    return questions.filter((q) => {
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
        const rec = progress[q.id];
        if (!rec) return false;
        if (!(rec.lapses > 0 || rec.lastCorrect === false || rec.lastConf === 'low')) {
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
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Érvénytelen JSON formátum.' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'A fájl szerkezete nem megfelelő.' };
    }
    const sourceMap = (parsed.progress && typeof parsed.progress === 'object' && !Array.isArray(parsed.progress))
      ? parsed.progress
      : parsed;

    const cleaned = {};
    let importedCount = 0;
    let skippedCount = 0;

    for (const [id, rec] of Object.entries(sourceMap)) {
      if (validIdsSet && !validIdsSet.has(id)) {
        skippedCount += 1;
        continue;
      }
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
    return { ok: true, progress: cleaned, importedCount, skippedCount };
  }

  function getQuestionPriority(q, progress, now) {
    const rec = progress[q.id];
    if (!rec || !rec.seen) return 1.5; // New item
    if (rec.dueAt <= now) {
      if (!rec.lastCorrect && rec.lastConf === 'high') return 4.0; // Hypercorrection priority
      if (!rec.lastCorrect) return 3.0; // Low-confidence error
      if (rec.lastConf === 'low') return 2.5; // Uncertain correct recall
      return 2.0; // Due spaced review
    }
    return 0.0; // Not due yet
  }

  function selectNextQuestion(pool, progress = {}, opts = {}, randomFn = Math.random) {
    if (!Array.isArray(pool) || pool.length === 0) return null;
    const {
      now = Date.now(),
      lastQuestionId = null,
      lastTopic = null,
      interleave = true,
    } = opts;

    const candidates = pool.length > 1 && lastQuestionId
      ? pool.filter((q) => q.id !== lastQuestionId)
      : pool.slice();

    let bestPriority = -1;
    const scored = candidates.map((q) => {
      const p = getQuestionPriority(q, progress, now);
      if (p > bestPriority) bestPriority = p;
      return { q, p };
    });

    let topGroup;
    if (bestPriority > 0) {
      topGroup = scored.filter((item) => item.p === bestPriority).map((item) => item.q);
    } else {
      const minDue = Math.min(...candidates.map((q) => (progress[q.id] ? progress[q.id].dueAt : now)));
      const windowEnd = minDue + 5 * MIN_MS;
      topGroup = candidates.filter((q) => (progress[q.id] ? progress[q.id].dueAt : now) <= windowEnd);
    }

    if (interleave && lastTopic) {
      const otherTopic = topGroup.filter((q) => q.topic !== lastTopic);
      if (otherTopic.length > 0) {
        topGroup = otherTopic;
      }
    }

    const idx = Math.floor(randomFn() * topGroup.length);
    return topGroup[idx] || topGroup[0];
  }

  function formatIntervalHu(intervalMin) {
    if (intervalMin < 60) return `${intervalMin} perc múlva`;
    if (intervalMin < 24 * 60) {
      const hrs = Math.round(intervalMin / 60);
      return `${hrs} óra múlva`;
    }
    const days = Math.round(intervalMin / (24 * 60));
    return `${days} nap múlva`;
  }

  function computeStats(allQuestions, progress = {}, now = Date.now()) {
    const topicMap = new Map();
    let mastered = 0;
    let dueCount = 0;
    let unseenCount = 0;
    let weakCount = 0;

    for (const q of allQuestions) {
      if (!topicMap.has(q.topic)) {
        topicMap.set(q.topic, { topic: q.topic, total: 0, mastered: 0, due: 0, seen: 0 });
      }
      const t = topicMap.get(q.topic);
      t.total += 1;

      const rec = progress[q.id];
      if (!rec || !rec.seen) {
        unseenCount += 1;
      } else {
        t.seen += 1;
        if (rec.reps >= 2 && rec.lastCorrect) {
          mastered += 1;
          t.mastered += 1;
        }
        if (rec.dueAt <= now) {
          dueCount += 1;
          t.due += 1;
        }
        if (rec.lapses > 0 || rec.lastCorrect === false || rec.lastConf === 'low') {
          weakCount += 1;
        }
      }
    }

    const perTopic = Array.from(topicMap.values()).sort((a, b) => a.topic.localeCompare(b.topic, 'hu'));
    return {
      total: allQuestions.length,
      mastered,
      dueCount,
      unseenCount,
      weakCount,
      perTopic,
    };
  }

  const LearnCore = {
    STORAGE_KEY,
    gradeAnswer,
    scheduleReview,
    filterQuestions,
    parseImportedProgress,
    getQuestionPriority,
    selectNextQuestion,
    formatIntervalHu,
    computeStats,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LearnCore;
  }
  if (root) {
    root.LearnCore = LearnCore;
  }

  if (typeof document === 'undefined') return;

  document.addEventListener('DOMContentLoaded', () => {
    const allQuestions = Array.isArray(root.SZAKMASZTAR_QUESTIONS) ? root.SZAKMASZTAR_QUESTIONS : [];
    const validIds = new Set(allQuestions.map((q) => q.id));

    const appShell = document.getElementById('appShell');
    const appSidebar = document.getElementById('appSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const mobileTopbar = document.querySelector('.mobile-topbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const focusToggleBtn = document.getElementById('focusToggleBtn');
    const mainContent = document.getElementById('main-content');

    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const modeButtons = Array.from(document.querySelectorAll('.mode-btn[data-mode]'));
    const weakCountBadge = document.getElementById('weakCountBadge');
    const sourcePills = Array.from(document.querySelectorAll('.source-pill[data-source]'));
    const topicAllBtn = document.getElementById('topicAllBtn');
    const topicNavList = document.getElementById('topicNavList');

    const statMastered = document.getElementById('statMastered');
    const statDue = document.getElementById('statDue');
    const statSession = document.getElementById('statSession');
    const statAccuracy = document.getElementById('statAccuracy');

    const starterTip = document.getElementById('starterTip');
    const dismissTipBtn = document.getElementById('dismissTipBtn');
    const deckStatus = document.getElementById('deckStatus');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const statusNotice = document.getElementById('statusNotice');

    const emptyBanner = document.getElementById('emptyBanner');
    const emptyBannerText = document.getElementById('emptyBannerText');
    const emptyActionBtn = document.getElementById('emptyActionBtn');

    const quizCard = document.getElementById('quizCard');
    const quizForm = document.getElementById('quizForm');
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

    const btnSubmitHigh = document.getElementById('btnSubmitHigh');
    const btnSubmitLow = document.getElementById('btnSubmitLow');
    const btnDontKnow = document.getElementById('btnDontKnow');
    const btnNextQuestion = document.getElementById('btnNextQuestion');

    const exportBtn = document.getElementById('exportProgressBtn');
    const importBtn = document.getElementById('importProgressBtn');
    const importFileInput = document.getElementById('importFileInput');
    const resetConfirmBtn = document.getElementById('confirmResetBtn');
    const resetDialog = document.getElementById('resetDialog');
    const liveAnnouncer = document.getElementById('liveAnnouncer');

    const mobileMql = window.matchMedia('(max-width: 895px)');

    let progress = loadProgress();
    let sessionAnswered = 0;
    let sessionCorrect = 0;
    let lastQuestionId = null;
    let lastTopic = null;
    let activeQuestion = null;
    let graded = false;
    let activeMode = 'interleaved';
    let activeTopic = 'all';
    let activeSource = 'all';
    let searchQuery = '';
    let drawerOpen = false;
    let noticeTimer = null;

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
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
      } catch {
        return {};
      }
    }

    function saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch {
        // Storage unavailable; keep progress in memory for this session.
      }
    }

    function announce(msg) {
      liveAnnouncer.textContent = '';
      requestAnimationFrame(() => {
        liveAnnouncer.textContent = msg;
      });
    }

    function showNotice(msg, kind = 'ok') {
      if (noticeTimer) clearTimeout(noticeTimer);
      statusNotice.textContent = msg;
      statusNotice.className = `status-notice ${kind === 'error' ? 'is-error' : 'is-ok'}`;
      statusNotice.hidden = false;
      announce(msg);
      noticeTimer = setTimeout(() => {
        statusNotice.hidden = true;
      }, 6000);
    }

    function makeIconSvg(kind) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '16');
      svg.setAttribute('height', '16');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2.5');
      svg.setAttribute('stroke-linecap', 'round');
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

    // Drawer and desktop focus mode
    function setFocusMode(enabled) {
      appShell.classList.toggle('is-focus', enabled);
      focusToggleBtn.setAttribute('aria-expanded', enabled ? 'false' : 'true');
      focusToggleBtn.textContent = enabled ? 'Menü mutatása' : 'Fókusz mód';
      setFlag(FOCUS_KEY, enabled);
    }

    function openDrawer() {
      if (!mobileMql.matches || drawerOpen) return;
      drawerOpen = true;
      appSidebar.classList.add('is-open');
      appSidebar.setAttribute('role', 'dialog');
      appSidebar.setAttribute('aria-modal', 'true');
      sidebarBackdrop.hidden = false;
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      mainContent.inert = true;
      mobileTopbar.inert = true;
      mobileCloseBtn.focus();
    }

    function closeDrawer(restoreFocus = true) {
      if (!drawerOpen) return;
      drawerOpen = false;
      appSidebar.classList.remove('is-open');
      appSidebar.removeAttribute('role');
      appSidebar.removeAttribute('aria-modal');
      sidebarBackdrop.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mainContent.inert = false;
      mobileTopbar.inert = false;
      if (restoreFocus && mobileMql.matches) {
        mobileMenuBtn.focus();
      }
    }

    mobileMql.addEventListener('change', (e) => {
      if (!e.matches && drawerOpen) {
        closeDrawer(false);
      }
    });

    function syncFilterControls() {
      for (const btn of modeButtons) {
        const isCurrent = btn.dataset.mode === activeMode && activeTopic === 'all';
        if (isCurrent) {
          btn.setAttribute('aria-current', 'true');
        } else {
          btn.removeAttribute('aria-current');
        }
      }
      for (const pill of sourcePills) {
        pill.setAttribute('aria-pressed', pill.dataset.source === activeSource ? 'true' : 'false');
      }
      topicAllBtn.hidden = activeTopic === 'all';
      clearSearchBtn.hidden = searchQuery.length === 0;
      const hasCustomFilters = activeMode !== 'interleaved' || activeTopic !== 'all' || activeSource !== 'all' || searchQuery.trim().length > 0;
      resetFiltersBtn.hidden = !hasCustomFilters;
    }

    function resetAllFilters() {
      activeMode = 'interleaved';
      activeTopic = 'all';
      activeSource = 'all';
      searchQuery = '';
      searchInput.value = '';
      syncFilterControls();
      showNextQuestion();
    }

    function renderTelemetry() {
      const stats = computeStats(allQuestions, progress, Date.now());

      statMastered.textContent = `${stats.mastered} / ${stats.total}`;
      statDue.textContent = String(stats.dueCount);
      statSession.textContent = String(sessionAnswered);
      statAccuracy.textContent = sessionAnswered > 0
        ? `${Math.round((sessionCorrect / sessionAnswered) * 100)}%`
        : '0%';

      weakCountBadge.textContent = String(stats.weakCount);
      weakCountBadge.classList.toggle('has-weak', stats.weakCount > 0);

      topicNavList.textContent = '';
      for (const item of stats.perTopic) {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'topic-nav-btn';
        btn.dataset.topic = item.topic;
        if (activeTopic === item.topic) {
          btn.setAttribute('aria-current', 'true');
        }

        const head = document.createElement('span');
        head.className = 'topic-nav-head';
        const name = document.createElement('span');
        name.className = 'topic-nav-name';
        name.textContent = item.topic;
        const count = document.createElement('span');
        count.className = 'topic-nav-count';
        count.textContent = `${item.mastered}/${item.total}`;
        head.appendChild(name);
        head.appendChild(count);

        const bar = document.createElement('progress');
        bar.className = 'topic-progress-bar';
        bar.max = item.total;
        bar.value = item.mastered;
        bar.setAttribute('aria-hidden', 'true');

        btn.appendChild(head);
        btn.appendChild(bar);
        btn.addEventListener('click', () => {
          activeTopic = item.topic;
          activeMode = 'topic';
          syncFilterControls();
          showNextQuestion();
          if (mobileMql.matches) closeDrawer(false);
        });

        li.appendChild(btn);
        topicNavList.appendChild(li);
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

    function describeDeckContext() {
      const parts = [];
      if (activeTopic !== 'all') parts.push(activeTopic);
      else if (activeMode === 'weak') parts.push('Gyenge pontok');
      else if (activeMode === 'recent') parts.push('Friss kérdések');
      else parts.push('Vegyes gyakorlás');

      if (activeSource === 'exam') parts.push('Vizsgák');
      else if (activeSource === 'recent') parts.push('2025-2026');
      else if (activeSource === 'predicted') parts.push('Várható');

      if (searchQuery.trim()) parts.push(`"${searchQuery.trim()}"`);
      return parts.join(', ');
    }

    function showNextQuestion() {
      syncFilterControls();
      renderTelemetry();

      if (allQuestions.length === 0) {
        quizCard.hidden = true;
        emptyBanner.hidden = false;
        emptyBannerText.textContent = 'A kérdésbank (questions.js) nem töltődött be.';
        emptyActionBtn.hidden = true;
        deckStatus.textContent = '0 elérhető kérdés';
        return;
      }

      const pool = getActivePool();
      deckStatus.textContent = `${pool.length} kérdés (${describeDeckContext()})`;

      if (pool.length === 0) {
        activeQuestion = null;
        quizCard.hidden = true;
        emptyBanner.hidden = false;
        if (searchQuery.trim()) {
          emptyBannerText.textContent = `Nincs találat erre a keresésre: "${searchQuery.trim()}".`;
        } else if (activeMode === 'weak') {
          emptyBannerText.textContent = 'Még nincs elrontott vagy tippelt kérdésed. Kezdd a Vegyes gyakorlással!';
        } else {
          emptyBannerText.textContent = 'Ezzel a szűrőkombinációval nincs kérdés.';
        }
        emptyActionBtn.hidden = false;
        return;
      }

      emptyBanner.hidden = true;
      quizCard.hidden = false;

      const q = selectNextQuestion(pool, progress, {
        now: Date.now(),
        lastQuestionId,
        lastTopic,
        interleave: activeMode !== 'topic',
      });
      renderQuestion(q);
    }

    function renderQuestion(q) {
      activeQuestion = q;
      graded = false;
      lastQuestionId = q.id;
      lastTopic = q.topic;

      const rec = progress[q.id];
      quizMeta.textContent = '';
      if (q.source === 'predicted') {
        quizMeta.appendChild(makeTag('Várható kérdés (2027+)', 'source'));
      } else {
        const yrs = Array.isArray(q.years) ? q.years.slice().sort((a, b) => b - a).join(', ') : '';
        quizMeta.appendChild(makeTag(`OSZTV ${yrs}`, 'source'));
      }
      quizMeta.appendChild(makeTag(q.topic));
      if (q.multi) {
        quizMeta.appendChild(makeTag('Több válasz is helyes', 'info'));
      }
      if (!rec || !rec.seen) {
        quizMeta.appendChild(makeTag('Új kérdés'));
      } else if (!rec.lastCorrect) {
        quizMeta.appendChild(makeTag('Korábbi hiba, kiemelt ismétlés'));
      } else if (rec.lastConf === 'low') {
        quizMeta.appendChild(makeTag('Korábban tippelt'));
      } else {
        quizMeta.appendChild(makeTag(`Ismétlés #${rec.reps}`));
      }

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

      const firstInput = quizOptions.querySelector('input');
      const activeEl = document.activeElement;
      const keepFocusWhereItIs = !activeEl || activeEl === document.body || activeEl === searchInput || drawerOpen;
      if (firstInput && !keepFocusWhereItIs) {
        firstInput.focus();
      }
    }

    function submitAnswer(confidence, skipSelection = false) {
      if (!activeQuestion || graded) return;

      const checked = skipSelection
        ? []
        : Array.from(quizOptions.querySelectorAll('input:checked')).map((el) => parseInt(el.value, 10));

      if (!skipSelection && checked.length === 0) {
        quizFeedback.hidden = false;
        quizFeedback.className = 'quiz-feedback is-wrong';
        quizFeedbackTitle.textContent = '';
        quizFeedbackTitle.appendChild(makeIconSvg('warn'));
        quizFeedbackTitle.appendChild(document.createTextNode('Válassz legalább egy opciót, vagy nyomd meg a Nem tudom gombot.'));
        quizExplanationBox.hidden = true;
        quizExplanationDetails.hidden = true;
        quizFeedbackSchedule.hidden = true;
        announce('Válassz legalább egy opciót.');
        return;
      }

      graded = true;
      const res = gradeAnswer(activeQuestion, checked);
      const updatedRec = scheduleReview(progress[activeQuestion.id], res.isCorrect, confidence, Date.now());
      progress[activeQuestion.id] = updatedRec;
      saveProgress();

      sessionAnswered += 1;
      if (res.isCorrect) sessionCorrect += 1;
      renderTelemetry();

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
          status.appendChild(makeIconSvg(badgeKind));
          status.appendChild(document.createTextNode(badgeText));
          content.appendChild(status);
        }
      });

      quizFeedback.hidden = false;
      quizFeedback.className = res.isCorrect ? 'quiz-feedback is-correct' : 'quiz-feedback is-wrong';
      quizFeedbackTitle.textContent = '';
      quizFeedbackTitle.appendChild(makeIconSvg(res.isCorrect ? 'check' : 'cross'));

      const correctLabels = activeQuestion.correct.map((i) => `${i + 1}.`).join(', ');
      if (res.isCorrect) {
        const label = confidence === 'low' ? 'Helyes válasz (tippként jelölve, hamarabb visszakérdezzük).' : 'Helyes válasz!';
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      } else if (skipSelection) {
        const label = `Megoldás megmutatva. Helyes: ${correctLabels}`;
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      } else {
        const label = confidence === 'high'
          ? `Hibás válasz. Helyes: ${correctLabels} (hamarosan újra kérdezzük).`
          : `Hibás válasz. Helyes: ${correctLabels}`;
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      }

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

      btnSubmitHigh.hidden = true;
      btnSubmitLow.hidden = true;
      btnDontKnow.hidden = true;
      btnNextQuestion.hidden = false;
      btnNextQuestion.focus();
    }

    // Event bindings
    mobileMenuBtn.addEventListener('click', openDrawer);
    mobileCloseBtn.addEventListener('click', () => closeDrawer(true));
    sidebarBackdrop.addEventListener('click', () => closeDrawer(true));

    focusToggleBtn.addEventListener('click', () => {
      setFocusMode(!appShell.classList.contains('is-focus'));
    });

    if (getFlag(TIP_DISMISSED_KEY)) {
      starterTip.hidden = true;
    }
    dismissTipBtn.addEventListener('click', () => {
      starterTip.hidden = true;
      setFlag(TIP_DISMISSED_KEY, true);
    });

    if (getFlag(FOCUS_KEY)) {
      setFocusMode(true);
    }

    for (const btn of modeButtons) {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.mode;
        activeTopic = 'all';
        syncFilterControls();
        showNextQuestion();
        if (mobileMql.matches) closeDrawer(false);
      });
    }

    for (const pill of sourcePills) {
      pill.addEventListener('click', () => {
        activeSource = pill.dataset.source;
        syncFilterControls();
        showNextQuestion();
      });
    }

    topicAllBtn.addEventListener('click', () => {
      activeTopic = 'all';
      if (activeMode === 'topic') activeMode = 'interleaved';
      syncFilterControls();
      showNextQuestion();
    });

    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      showNextQuestion();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      showNextQuestion();
      searchInput.focus();
    });

    resetFiltersBtn.addEventListener('click', resetAllFilters);
    emptyActionBtn.addEventListener('click', resetAllFilters);

    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitAnswer('high', false);
    });
    btnSubmitLow.addEventListener('click', () => submitAnswer('low', false));
    btnDontKnow.addEventListener('click', () => submitAnswer('low', true));
    btnNextQuestion.addEventListener('click', showNextQuestion);

    exportBtn.addEventListener('click', () => {
      const payload = JSON.stringify({
        exportedAt: new Date().toISOString(),
        progress,
      }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'szakmasztar-haladas.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showNotice('Haladás exportálva a szakmasztar-haladas.json fájlba.', 'ok');
    });

    importBtn.addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });

    importFileInput.addEventListener('change', async () => {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const res = parseImportedProgress(text, validIds);
        if (!res.ok) {
          showNotice(`Sikertelen importálás: ${res.error}`, 'error');
          return;
        }
        progress = res.progress;
        saveProgress();
        showNextQuestion();
        const extra = res.skippedCount > 0 ? ` (${res.skippedCount} ismeretlen bejegyzés kihagyva)` : '';
        showNotice(`Betöltve: ${res.importedCount} kérdés haladása${extra}.`, 'ok');
      } catch {
        showNotice('Sikertelen importálás: a fájl nem olvasható.', 'error');
      }
    });

    resetConfirmBtn.addEventListener('click', () => {
      progress = {};
      sessionAnswered = 0;
      sessionCorrect = 0;
      saveProgress();
      if (resetDialog && resetDialog.open) resetDialog.close();
      resetAllFilters();
      showNotice('A tanulási haladás törölve lett ebből a böngészőből.', 'ok');
    });

    window.addEventListener('keydown', (e) => {
      if (drawerOpen && e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
        return;
      }
      if (drawerOpen || document.querySelector('dialog[open]')) return;

      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toUpperCase() : '';
      const inputType = target && target.type ? String(target.type).toLowerCase() : '';
      const isTextField = tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && inputType !== 'radio' && inputType !== 'checkbox');
      if (isTextField || (target && target.isContentEditable)) return;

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
        showNextQuestion();
      }
    });

    showNextQuestion();
  });
})(typeof window !== 'undefined' ? window : globalThis);

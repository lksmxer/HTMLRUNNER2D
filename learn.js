// Adaptive Spaced Repetition + Interleaving Learning Engine (Szakma Sztar)
(function (root) {
  const STORAGE_KEY = 'szakmasztar_srs_v1';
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
      progress = {},
    } = opts;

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

      return true;
    });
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
      // All questions scheduled in the future: pick earliest due items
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

    const modeFilter = document.getElementById('modeFilter');
    const topicFilter = document.getElementById('topicFilter');
    const sourceFilter = document.getElementById('sourceFilter');
    const deckStatus = document.getElementById('deckStatus');

    const statMastered = document.getElementById('statMastered');
    const statDue = document.getElementById('statDue');
    const statSession = document.getElementById('statSession');
    const statAccuracy = document.getElementById('statAccuracy');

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
    const quizFeedbackDetail = document.getElementById('quizFeedbackDetail');
    const quizFeedbackSchedule = document.getElementById('quizFeedbackSchedule');

    const btnSubmitHigh = document.getElementById('btnSubmitHigh');
    const btnSubmitLow = document.getElementById('btnSubmitLow');
    const btnDontKnow = document.getElementById('btnDontKnow');
    const btnNextQuestion = document.getElementById('btnNextQuestion');

    const topicProgressList = document.getElementById('topicProgressList');
    const exportBtn = document.getElementById('exportProgressBtn');
    const resetConfirmBtn = document.getElementById('confirmResetBtn');
    const resetDialog = document.getElementById('resetDialog');
    const liveAnnouncer = document.getElementById('liveAnnouncer');

    let progress = loadProgress();
    let sessionAnswered = 0;
    let sessionCorrect = 0;
    let lastQuestionId = null;
    let lastTopic = null;
    let activeQuestion = null;
    let graded = false;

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

    function makeIconSvg(kind) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '16');
      svg.setAttribute('height', '16');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2.5');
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

    function makeTag(text, accent = false) {
      const span = document.createElement('span');
      span.className = accent ? 'meta-tag meta-tag-accent' : 'meta-tag';
      span.textContent = text;
      return span;
    }

    function populateTopics() {
      const counts = new Map();
      for (const q of allQuestions) {
        counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
      }
      const sorted = Array.from(counts.keys()).sort((a, b) => a.localeCompare(b, 'hu'));
      for (const topic of sorted) {
        const opt = document.createElement('option');
        opt.value = topic;
        opt.textContent = `${topic} (${counts.get(topic)})`;
        topicFilter.appendChild(opt);
      }
    }

    function renderTelemetry() {
      const now = Date.now();
      const stats = computeStats(allQuestions, progress, now);

      statMastered.textContent = `${stats.mastered} / ${stats.total}`;
      statDue.textContent = String(stats.dueCount);
      statSession.textContent = String(sessionAnswered);
      statAccuracy.textContent = sessionAnswered > 0
        ? `${Math.round((sessionCorrect / sessionAnswered) * 100)}%`
        : '0%';

      topicProgressList.textContent = '';
      for (const item of stats.perTopic) {
        const row = document.createElement('li');
        row.className = 'topic-progress-row';

        const header = document.createElement('div');
        header.className = 'topic-progress-head';
        const name = document.createElement('span');
        name.className = 'topic-progress-name';
        name.textContent = item.topic;
        const counts = document.createElement('span');
        counts.className = 'topic-progress-counts';
        counts.textContent = `${item.mastered} / ${item.total} elsajátítva` + (item.due > 0 ? ` (${item.due} esedékes)` : '');
        header.appendChild(name);
        header.appendChild(counts);

        const bar = document.createElement('progress');
        bar.className = 'topic-progress-bar';
        bar.max = item.total;
        bar.value = item.mastered;
        bar.setAttribute('aria-label', `${item.topic}: ${item.mastered} / ${item.total}`);

        row.appendChild(header);
        row.appendChild(bar);
        topicProgressList.appendChild(row);
      }
    }

    function getActivePool() {
      return filterQuestions(allQuestions, {
        mode: modeFilter.value,
        topic: topicFilter.value,
        source: sourceFilter.value,
        progress,
      });
    }

    function showNextQuestion() {
      renderTelemetry();
      if (allQuestions.length === 0) {
        quizCard.hidden = true;
        emptyBanner.hidden = false;
        emptyBannerText.textContent = 'A kérdésbank (questions.js) nem töltődött be.';
        emptyActionBtn.hidden = true;
        deckStatus.textContent = 'Aktív pakli: 0 kérdés';
        return;
      }

      const pool = getActivePool();
      deckStatus.textContent = `Aktív pakli: ${pool.length} kérdés`;

      if (pool.length === 0) {
        activeQuestion = null;
        quizCard.hidden = true;
        emptyBanner.hidden = false;
        emptyBannerText.textContent = modeFilter.value === 'weak'
          ? 'Még nincs hibás vagy bizonytalan kérdésed ebben a nézetben. Válts Vegyes gyorsításra a gyakorláshoz.'
          : 'Ezzel a témakör- és forrásszűrővel nincs találat.';
        emptyActionBtn.hidden = false;
        return;
      }

      emptyBanner.hidden = true;
      quizCard.hidden = false;

      const q = selectNextQuestion(pool, progress, {
        now: Date.now(),
        lastQuestionId,
        lastTopic,
        interleave: modeFilter.value !== 'topic',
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
        quizMeta.appendChild(makeTag('Várható kérdés (2027+)', true));
      } else {
        const yrs = Array.isArray(q.years) ? q.years.slice().sort((a, b) => b - a).join(', ') : '';
        quizMeta.appendChild(makeTag(`OSZTV ${yrs}`, true));
      }
      quizMeta.appendChild(makeTag(q.topic));
      quizMeta.appendChild(makeTag(q.multi ? 'Több helyes válasz' : 'Egy helyes válasz'));
      if (!rec || !rec.seen) {
        quizMeta.appendChild(makeTag('Új kérdés'));
      } else if (!rec.lastCorrect) {
        quizMeta.appendChild(makeTag('Korábbi hiba - kiemelt ismétlés'));
      } else if (rec.lastConf === 'low') {
        quizMeta.appendChild(makeTag('Bizonytalan válasz - ismétlés'));
      } else {
        quizMeta.appendChild(makeTag(`Ismétlés (#${rec.reps})`));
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
      quizFeedbackDetail.hidden = true;
      quizFeedbackDetail.textContent = '';
      quizFeedbackSchedule.hidden = true;
      quizFeedbackSchedule.textContent = '';

      btnSubmitHigh.hidden = false;
      btnSubmitLow.hidden = false;
      btnDontKnow.hidden = false;
      btnNextQuestion.hidden = true;

      const firstInput = quizOptions.querySelector('input');
      if (firstInput && document.activeElement && document.activeElement !== document.body && document.activeElement.tagName !== 'SELECT') {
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
        quizFeedbackTitle.appendChild(document.createTextNode('Válassz legalább egy opciót, vagy kattints a Nem tudom gombra.'));
        quizFeedbackDetail.hidden = true;
        quizFeedbackSchedule.hidden = true;
        return;
      }

      graded = true;
      const res = gradeAnswer(activeQuestion, checked);
      const now = Date.now();
      const updatedRec = scheduleReview(progress[activeQuestion.id], res.isCorrect, confidence, now);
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
        const label = confidence === 'low' ? 'Helyes válasz (bizonytalan jelöléssel).' : 'Helyes válasz!';
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      } else if (skipSelection) {
        const label = `Megoldás megmutatva. Helyes válasz: ${correctLabels}`;
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      } else {
        const label = confidence === 'high'
          ? `Hibás válasz (magas magabiztosság: kiemelt ismétlésre téve). Helyes: ${correctLabels}`
          : `Hibás válasz. Helyes: ${correctLabels}`;
        quizFeedbackTitle.appendChild(document.createTextNode(label));
        announce(label);
      }

      if (activeQuestion.explanation) {
        quizFeedbackDetail.textContent = activeQuestion.explanation;
        quizFeedbackDetail.hidden = false;
      } else {
        quizFeedbackDetail.hidden = true;
      }

      quizFeedbackSchedule.textContent = `Következő ütemezett ismétlés: ${formatIntervalHu(updatedRec.intervalMin)}`;
      quizFeedbackSchedule.hidden = false;

      btnSubmitHigh.hidden = true;
      btnSubmitLow.hidden = true;
      btnDontKnow.hidden = true;
      btnNextQuestion.hidden = false;
      btnNextQuestion.focus();
    }

    // Event bindings
    modeFilter.addEventListener('change', () => {
      if (modeFilter.value !== 'topic' && topicFilter.value !== 'all' && modeFilter.value === 'interleaved') {
        topicFilter.value = 'all';
      }
      showNextQuestion();
    });
    topicFilter.addEventListener('change', () => {
      if (topicFilter.value !== 'all' && modeFilter.value === 'interleaved') {
        modeFilter.value = 'topic';
      }
      showNextQuestion();
    });
    sourceFilter.addEventListener('change', showNextQuestion);

    emptyActionBtn.addEventListener('click', () => {
      modeFilter.value = 'interleaved';
      topicFilter.value = 'all';
      sourceFilter.value = 'all';
      showNextQuestion();
    });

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
      announce('Haladás exportálva JSON fájlba.');
    });

    resetConfirmBtn.addEventListener('click', () => {
      progress = {};
      sessionAnswered = 0;
      sessionCorrect = 0;
      saveProgress();
      if (resetDialog && resetDialog.open) resetDialog.close();
      modeFilter.value = 'interleaved';
      topicFilter.value = 'all';
      sourceFilter.value = 'all';
      showNextQuestion();
      announce('A tanulási haladás törölve lett.');
    });

    window.addEventListener('keydown', (e) => {
      if (document.querySelector('dialog[open]')) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'SELECT' || tag === 'TEXTAREA') return;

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
      } else if (graded && (e.key === 'n' || e.key === 'N' || (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A'))) {
        e.preventDefault();
        showNextQuestion();
      }
    });

    populateTopics();
    showNextQuestion();
  });
})(typeof window !== 'undefined' ? window : globalThis);

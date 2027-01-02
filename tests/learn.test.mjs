import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const { SZAKMASZTAR_QUESTIONS } = require(path.join(repoRoot, 'questions.js'));
const { SZAKMASZTAR_RENDSZER_QUESTIONS } = require(path.join(repoRoot, 'questions-rendszer.js'));
const LearnCore = require(path.join(repoRoot, 'learn.js'));

test('question bank covers 2016-2026 past exams plus predicted 2027+ questions with unique options and explanations', () => {
  assert.ok(Array.isArray(SZAKMASZTAR_QUESTIONS));
  assert.equal(SZAKMASZTAR_QUESTIONS.length, 730, `expected 730 questions, got ${SZAKMASZTAR_QUESTIONS.length}`);

  const ids = new Set();
  const yearsFound = new Set();
  let predictedCount = 0;
  let examCount = 0;
  const legacyHtmlTerms = ['doctype', 'xml jelölő', 'thead', 'tfoot', '<caption>', '<tbody>'];

  for (const q of SZAKMASZTAR_QUESTIONS) {
    assert.ok(q.id && typeof q.id === 'string');
    assert.ok(!ids.has(q.id), `duplicate id: ${q.id}`);
    ids.add(q.id);

    assert.ok(typeof q.topic === 'string' && q.topic.length >= 3);
    assert.ok(typeof q.prompt === 'string' && q.prompt.length >= 10, `short prompt in ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `options missing in ${q.id}`);

    const seenOpts = new Set();
    for (const opt of q.options) {
      assert.ok(typeof opt === 'string' && opt.trim().length > 0);
      assert.ok(!opt.includes('—'));
      const norm = opt.trim().toLowerCase();
      assert.ok(!seenOpts.has(norm), `duplicate option in ${q.id}: ${opt}`);
      seenOpts.add(norm);
    }

    assert.ok(!q.prompt.includes('—'));
    assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length >= 25, `missing/short explanation in ${q.id}`);
    assert.ok(!q.explanation.includes('—'), `em dash in explanation for ${q.id}`);
    assert.ok(!q.explanation.includes('--'), `double hyphen in explanation for ${q.id}`);

    assert.ok(Array.isArray(q.correct) && q.correct.length > 0 && q.correct.length < q.options.length);
    for (const idx of q.correct) {
      assert.ok(Number.isInteger(idx) && idx >= 0 && idx < q.options.length);
    }
    assert.equal(q.multi, q.correct.length > 1);

    const blob = `${q.prompt} ${q.options.join(' ')}`.toLowerCase();
    for (const term of legacyHtmlTerms) {
      assert.ok(!blob.includes(term), `legacy HTML term "${term}" in ${q.id}`);
    }

    if (q.source === 'predicted') {
      predictedCount += 1;
    } else {
      assert.equal(q.source, 'exam');
      examCount += 1;
      for (const y of q.years) {
        if (typeof y === 'number') yearsFound.add(y);
      }
    }
  }

  for (const year of [2016, 2017, 2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026]) {
    assert.ok(yearsFound.has(year), `missing exam year ${year}`);
  }
  assert.equal(examCount, 593);
  assert.equal(predictedCount, 137);
  assertNoConflictingDuplicatePrompts(SZAKMASZTAR_QUESTIONS, 'infokomm');
});

function assertNoConflictingDuplicatePrompts(bank, label) {
  const byPrompt = new Map();
  for (const q of bank) {
    const key = q.prompt.trim().toLowerCase();
    if (!byPrompt.has(key)) byPrompt.set(key, []);
    byPrompt.get(key).push(q);
  }
  for (const group of byPrompt.values()) {
    if (group.length < 2) continue;
    const optionSets = group.map((q) => q.options.map((o) => o.trim().toLowerCase()).sort().join('||'));
    assert.ok(
      optionSets.every((s) => s === optionSets[0]),
      `conflicting duplicate prompt in ${label}: ${group.map((x) => x.id).join(', ')}`
    );
  }
}

test('rendszeruzemelteto question bank has 974 unique questions with valid schema, 9 exam years, 6 topics, and global ID uniqueness', () => {
  assert.ok(Array.isArray(SZAKMASZTAR_RENDSZER_QUESTIONS));
  assert.equal(SZAKMASZTAR_RENDSZER_QUESTIONS.length, 974, `expected 974 questions, got ${SZAKMASZTAR_RENDSZER_QUESTIONS.length}`);

  const globalIds = new Set(SZAKMASZTAR_QUESTIONS.map((q) => q.id));
  const yearsFound = new Set();
  const topicsFound = new Set();
  let predictedCount = 0;
  let examCount = 0;
  const legacyHtmlTerms = ['doctype', 'xml jelölő', 'thead', 'tfoot', '<caption>', '<tbody>'];

  for (const q of SZAKMASZTAR_RENDSZER_QUESTIONS) {
    assert.ok(q.id && typeof q.id === 'string');
    assert.ok(!globalIds.has(q.id), `duplicate/colliding id: ${q.id}`);
    globalIds.add(q.id);

    assert.ok(typeof q.topic === 'string' && q.topic.length >= 3);
    topicsFound.add(q.topic);
    assert.ok(typeof q.prompt === 'string' && q.prompt.length >= 10, `short prompt in ${q.id}`);
    assert.ok(!q.prompt.includes('—'), `em dash in prompt for ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `options missing in ${q.id}`);

    const seenOpts = new Set();
    for (const opt of q.options) {
      assert.ok(typeof opt === 'string' && opt.trim().length > 0, `empty option in ${q.id}`);
      assert.ok(!opt.includes('—'), `em dash in option for ${q.id}`);
      const norm = opt.trim().toLowerCase();
      assert.ok(!seenOpts.has(norm), `duplicate option in ${q.id}: ${opt}`);
      seenOpts.add(norm);
    }

    assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length >= 25, `missing/short explanation in ${q.id}`);
    assert.ok(!q.explanation.includes('—'), `em dash in explanation for ${q.id}`);
    assert.ok(!q.explanation.includes('--'), `double hyphen in explanation for ${q.id}`);

    assert.ok(Array.isArray(q.correct) && q.correct.length > 0 && q.correct.length < q.options.length, `bad correct array in ${q.id}`);
    for (const idx of q.correct) {
      assert.ok(Number.isInteger(idx) && idx >= 0 && idx < q.options.length, `bad index in ${q.id}`);
    }
    assert.equal(q.multi, q.correct.length > 1, `bad multi flag in ${q.id}`);

    const blob = `${q.prompt} ${q.options.join(' ')}`.toLowerCase();
    for (const term of legacyHtmlTerms) {
      assert.ok(!blob.includes(term), `legacy HTML term "${term}" in ${q.id}`);
    }

    if (q.source === 'predicted') {
      predictedCount += 1;
    } else {
      assert.equal(q.source, 'exam');
      examCount += 1;
      for (const y of q.years) {
        if (typeof y === 'number') yearsFound.add(y);
      }
    }
  }

  for (const year of [2016, 2017, 2019, 2020, 2022, 2023, 2024, 2025, 2026]) {
    assert.ok(yearsFound.has(year), `missing exam year ${year}`);
  }
  assert.equal(topicsFound.size, 6, `expected 6 topics, got ${topicsFound.size}`);
  assert.equal(examCount, 914);
  assert.equal(predictedCount, 60);
  assertNoConflictingDuplicatePrompts(SZAKMASZTAR_RENDSZER_QUESTIONS, 'rendszeruzemelteto');
});

test('LearnCore exam track helpers expose both tracks and normalize unknown IDs safely', () => {
  assert.equal(LearnCore.TRACK_KEY, 'szakmasztar_track_v1');
  assert.ok(LearnCore.EXAM_TRACKS.infokomm);
  assert.ok(LearnCore.EXAM_TRACKS.rendszeruzemelteto);
  assert.equal(LearnCore.normalizeTrackId('infokomm'), 'infokomm');
  assert.equal(LearnCore.normalizeTrackId('rendszeruzemelteto'), 'rendszeruzemelteto');
  assert.equal(LearnCore.normalizeTrackId('unknown-track'), 'infokomm');
  assert.equal(LearnCore.normalizeTrackId(null), 'infokomm');
});

test('scheduleReview implements confidence-weighted SRS and hypercorrection intervals', () => {
  const now = 1_700_000_000_000;

  const hcErr = LearnCore.scheduleReview(null, false, 'high', now);
  assert.equal(hcErr.intervalMin, 2);
  assert.equal(hcErr.reps, 0);
  assert.equal(hcErr.lapses, 1);

  const lcErr = LearnCore.scheduleReview(null, false, 'low', now);
  assert.equal(lcErr.intervalMin, 5);
  assert.equal(lcErr.reps, 0);

  const lcOk = LearnCore.scheduleReview(null, true, 'low', now);
  assert.equal(lcOk.intervalMin, 30);
  assert.equal(lcOk.reps, 1);

  const r1 = LearnCore.scheduleReview(null, true, 'high', now);
  assert.equal(r1.intervalMin, 720);
  const r2 = LearnCore.scheduleReview(r1, true, 'high', now);
  assert.equal(r2.intervalMin, 2880);
  const r3 = LearnCore.scheduleReview(r2, true, 'high', now);
  assert.ok(r3.intervalMin > 2880);
  assert.equal(r3.reps, 3);
});

test('isWeakRecord lets mastered cards exit weak queue after recovery', () => {
  assert.equal(LearnCore.isWeakRecord(null), false);
  assert.equal(LearnCore.isWeakRecord({ reps: 0, lapses: 1, lastCorrect: false, lastConf: 'high' }), true);
  assert.equal(LearnCore.isWeakRecord({ reps: 1, lapses: 1, lastCorrect: true, lastConf: 'high' }), true);
  assert.equal(LearnCore.isWeakRecord({ reps: 2, lapses: 1, lastCorrect: true, lastConf: 'high' }), false);
  assert.equal(LearnCore.isWeakRecord({ reps: 5, lapses: 2, lastCorrect: true, lastConf: 'high' }), false);
  assert.equal(LearnCore.isWeakRecord({ reps: 3, lapses: 0, lastCorrect: true, lastConf: 'low' }), true);

  const sample = SZAKMASZTAR_QUESTIONS.slice(0, 2);
  const now = 1_700_000_000_000;
  const progress = {
    [sample[0].id]: { reps: 5, intervalMin: 10000, ease: 2.9, dueAt: now + 60000, lastConf: 'high', lastCorrect: true, lapses: 1, seen: 6 },
    [sample[1].id]: { reps: 1, intervalMin: 720, ease: 2.4, dueAt: now + 60000, lastConf: 'high', lastCorrect: true, lapses: 1, seen: 2 },
  };
  const weakPool = LearnCore.filterQuestions(sample, { mode: 'weak', progress });
  assert.deepEqual(weakPool.map((q) => q.id), [sample[1].id]);
  const stats = LearnCore.computeStats(sample, progress, now);
  assert.equal(stats.weakCount, 1);
  assert.equal(stats.mastered, 1);
});

test('daily goal helpers clamp targets, format local dates, and compute DST-safe pacing', () => {
  assert.equal(LearnCore.DEFAULT_DAILY_GOAL, 20);
  assert.equal(LearnCore.clampDailyGoal(5), 10);
  assert.equal(LearnCore.clampDailyGoal(27.6), 28);
  assert.equal(LearnCore.clampDailyGoal(250), 100);
  assert.equal(LearnCore.clampDailyGoal('invalid'), 20);

  const localSample = new Date(2026, 2, 5, 23, 30);
  assert.equal(LearnCore.localDateKey(localSample), '2026-03-05');

  const spring = LearnCore.computeDailyPacing(100, '2026-03-31', '2026-03-21');
  assert.deepEqual(spring, { daysLeft: 10, perDay: 10, suggestedGoal: 10 });

  const heavy = LearnCore.computeDailyPacing(730, '2027-01-04', '2026-12-30');
  assert.deepEqual(heavy, { daysLeft: 5, perDay: 146, suggestedGoal: 100 });

  const zeroLeft = LearnCore.computeDailyPacing(0, '2027-01-10', '2026-12-30');
  assert.deepEqual(zeroLeft, { daysLeft: 11, perDay: 0, suggestedGoal: 10 });

  assert.equal(LearnCore.computeDailyPacing(50, '2026-12-30', '2026-12-30'), null);
  assert.equal(LearnCore.computeDailyPacing(50, '2026-12-20', '2026-12-30'), null);
  assert.equal(LearnCore.computeDailyPacing(50, '2026-02-31', '2026-02-01'), null);
});

test('selectNextQuestion prioritizes confident errors and interleaves topics', () => {
  const now = 1_700_000_000_000;
  const pool = [
    { id: 'q1', topic: 'Digitális technika', source: 'exam', years: [2026] },
    { id: 'q2', topic: 'Digitális technika', source: 'exam', years: [2026] },
    { id: 'q3', topic: 'Számítógép-hálózatok', source: 'exam', years: [2026] },
    { id: 'q4', topic: 'Egyenáramú hálózatok', source: 'predicted', years: ['Előrejelzés'] },
  ];

  const progress = {
    q2: { reps: 0, intervalMin: 2, ease: 2.3, dueAt: now - 1000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
    q3: { reps: 0, intervalMin: 5, ease: 2.3, dueAt: now - 1000, lastConf: 'low', lastCorrect: false, lapses: 1, seen: 1 },
  };
  const next = LearnCore.selectNextQuestion(pool, progress, { now, lastQuestionId: 'q1', lastTopic: 'Digitális technika', interleave: true }, () => 0);
  assert.equal(next.id, 'q2');

  const picked = LearnCore.selectNextQuestion(pool, {}, { now, lastQuestionId: 'q1', lastTopic: 'Digitális technika', interleave: true }, () => 0);
  assert.notEqual(picked.topic, 'Digitális technika');
});

test('filterQuestions supports keyword search across prompt, options, and explanation', () => {
  const mini = [
    { id: 'a', topic: 'Számítógép-hálózatok', source: 'exam', years: [2026], prompt: 'Melyik protokoll?', options: ['OSPF', 'ARP'], explanation: 'Dinamikus útválasztás.' },
    { id: 'b', topic: 'Egyenáramú hálózatok', source: 'predicted', years: ['Előrejelzés'], prompt: 'Feszültségosztó', options: ['3 V', '6 V'], explanation: 'Kirchhoff törvény alapján.' },
  ];
  assert.deepEqual(LearnCore.filterQuestions(mini, { query: 'ospf' }).map((q) => q.id), ['a']);
  assert.deepEqual(LearnCore.filterQuestions(mini, { query: 'kirchhoff' }).map((q) => q.id), ['b']);
  assert.deepEqual(LearnCore.filterQuestions(mini, { query: 'útválasztás' }).map((q) => q.id), ['a']);
  assert.equal(LearnCore.filterQuestions(mini, { query: 'nemletezokifejezes' }).length, 0);

  const recentPool = LearnCore.filterQuestions(SZAKMASZTAR_QUESTIONS, { mode: 'recent' });
  assert.ok(recentPool.length >= 160);
  assert.ok(recentPool.every((q) => q.source === 'predicted' || q.years.some((y) => y >= 2025)));
});

test('parseImportedProgress validates export envelopes, optional goal, raw maps, invalid JSON, and bad dueAt', () => {
  const validIds = new Set(['q1', 'q2']);
  const wrapped = JSON.stringify({
    exportedAt: '2026-12-30T00:00:00.000Z',
    goal: { dailyGoal: 35, examDate: '2027-04-20' },
    progress: {
      q1: { reps: 2, intervalMin: 2880, ease: 2.6, dueAt: 1700000000000, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 2 },
      q2: { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 'NaN', lastConf: 'high', lastCorrect: true, lapses: 0, seen: 1 },
      unknown: { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 1700000000000, lastConf: 'low', lastCorrect: true, lapses: 0, seen: 1 },
    },
  });
  const okWrapped = LearnCore.parseImportedProgress(wrapped, validIds);
  assert.equal(okWrapped.ok, true);
  assert.equal(okWrapped.importedCount, 1);
  assert.equal(okWrapped.skippedCount, 2);
  assert.equal(okWrapped.progress.q1.reps, 2);
  assert.equal(okWrapped.progress.q2, undefined);
  assert.equal(okWrapped.progress.unknown, undefined);
  assert.deepEqual(okWrapped.goal, { dailyGoal: 35, examDate: '2027-04-20' });

  const rawMap = JSON.stringify({
    q2: { reps: 0, intervalMin: 2, ease: 2.3, dueAt: 1700000000000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
  });
  const okRaw = LearnCore.parseImportedProgress(rawMap, validIds);
  assert.equal(okRaw.ok, true);
  assert.equal(okRaw.importedCount, 1);
  assert.equal(okRaw.goal, null);

  assert.equal(LearnCore.parseImportedProgress('not json', validIds).ok, false);
  assert.equal(LearnCore.parseImportedProgress('[]', validIds).ok, false);
  assert.equal(LearnCore.parseImportedProgress('', validIds).ok, false);
  assert.equal(LearnCore.parseImportedProgress(JSON.stringify({ q1: { reps: -1, intervalMin: 0, ease: 2.5, dueAt: 0, lapses: 0, seen: 1 } }), validIds).ok, false);
});

test('gradeAnswer and computeStats return accurate results', () => {
  const multi = { correct: [0, 2] };
  assert.equal(LearnCore.gradeAnswer(multi, [0, 2]).isCorrect, true);
  assert.equal(LearnCore.gradeAnswer(multi, [0]).isCorrect, false);
  assert.equal(LearnCore.gradeAnswer(multi, [0, 1, 2]).isCorrect, false);

  const now = 1_700_000_000_000;
  const sample = SZAKMASZTAR_QUESTIONS.slice(0, 3);
  const progress = {
    [sample[0].id]: { reps: 2, intervalMin: 2880, ease: 2.6, dueAt: now + 60000, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 2 },
    [sample[1].id]: { reps: 0, intervalMin: 2, ease: 2.3, dueAt: now - 1000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
  };
  const stats = LearnCore.computeStats(sample, progress, now);
  assert.equal(stats.total, 3);
  assert.equal(stats.mastered, 1);
  assert.equal(stats.dueCount, 1);
  assert.equal(stats.weakCount, 1);
  assert.equal(stats.unseenCount, 1);
});

test('shouldSuggestEyeBreak respects the 20-minute interval and enabled flag', () => {
  const start = 1_700_000_000_000;
  assert.equal(LearnCore.EYE_BREAK_MS, 20 * 60 * 1000);
  assert.equal(LearnCore.shouldSuggestEyeBreak(start, start + 19 * 60 * 1000, true), false);
  assert.equal(LearnCore.shouldSuggestEyeBreak(start, start + 20 * 60 * 1000, true), true);
  assert.equal(LearnCore.shouldSuggestEyeBreak(start, start + 30 * 60 * 1000, false), false);
  assert.equal(LearnCore.shouldSuggestEyeBreak(NaN, start + 30 * 60 * 1000, true), false);
});

test('parseImportedProgress blocks prototype pollution, enforces size/key/entry caps, and restores valid track', () => {
  const validIds = new Set(['q1', 'q2']);
  const polluted = '{"track":"rendszeruzemelteto","progress":{"__proto__":{"reps":1,"intervalMin":1,"ease":2.5,"dueAt":1,"lapses":0,"seen":1},"constructor":{"reps":1,"intervalMin":1,"ease":2.5,"dueAt":1,"lapses":0,"seen":1},"prototype":{"reps":1,"intervalMin":1,"ease":2.5,"dueAt":1,"lapses":0,"seen":1},"' + 'x'.repeat(260) + '":{"reps":1,"intervalMin":1,"ease":2.5,"dueAt":1,"lapses":0,"seen":1},"q1":{"reps":1,"intervalMin":60,"ease":2.5,"dueAt":1700000000000,"lastConf":"high","lastCorrect":true,"lapses":0,"seen":1}}}';
  const res = LearnCore.parseImportedProgress(polluted, null);
  assert.equal(res.ok, true);
  assert.equal(Object.getPrototypeOf(res.progress), null);
  assert.equal(res.importedCount, 1);
  assert.equal(res.skippedCount, 4);
  assert.equal(res.track, 'rendszeruzemelteto');
  assert.equal(({}).reps, undefined);

  const badTrack = JSON.stringify({
    track: 'not-a-track',
    progress: { q1: { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 1700000000000, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 1 } },
  });
  assert.equal(LearnCore.parseImportedProgress(badTrack, validIds).track, null);

  assert.equal(LearnCore.parseImportedProgress('x'.repeat(LearnCore.MAX_IMPORT_BYTES + 1), null).ok, false);

  const manyKeysObj = {};
  for (let i = 0; i < LearnCore.MAX_IMPORT_KEYS + 1; i++) manyKeysObj[`k${i}`] = 1;
  assert.equal(LearnCore.parseImportedProgress(JSON.stringify(manyKeysObj), null).ok, false);

  const overEntries = {};
  for (let i = 0; i < LearnCore.MAX_IMPORT_ENTRIES + 5; i++) {
    overEntries[`q${i}`] = { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 1700000000000, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 1 };
  }
  const capped = LearnCore.parseImportedProgress(JSON.stringify(overEntries), null);
  assert.equal(capped.ok, true);
  assert.equal(capped.importedCount, LearnCore.MAX_IMPORT_ENTRIES);
  assert.equal(capped.skippedCount, 5);
});

test('LearnCore handles null/NaN edge cases and keeps mastery consistent with weak state', () => {
  assert.deepEqual(LearnCore.gradeAnswer(null, [0]), { isCorrect: false, correctSelected: [], wrong: [], missed: [] });

  const badSched = LearnCore.scheduleReview({ reps: -3, intervalMin: NaN, ease: -5, lapses: NaN, seen: NaN }, true, 'high', NaN);
  assert.ok(Number.isFinite(badSched.intervalMin) && badSched.intervalMin >= 1);
  assert.ok(Number.isFinite(badSched.dueAt));
  assert.ok(badSched.ease >= 1.3 && badSched.ease <= 3.0);

  const zeroIntervalSched = LearnCore.scheduleReview({ reps: 3, intervalMin: 0, ease: 2.5, lapses: 0, seen: 3 }, true, 'high', 1000);
  assert.ok(zeroIntervalSched.intervalMin >= 720);

  assert.equal(LearnCore.formatIntervalHu(NaN), '1 perc múlva');
  assert.equal(LearnCore.formatIntervalHu(0), '1 perc múlva');

  const pool = [{ id: 'q1', topic: 'A' }, { id: 'q2', topic: 'B' }];
  const progress = {
    q1: { reps: 3, intervalMin: 720, ease: 2.5, dueAt: NaN, lastConf: 'low', lastCorrect: true, lapses: 0, seen: 3 },
    q2: { reps: 3, intervalMin: 720, ease: 2.5, dueAt: 9999999999999, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 3 },
  };
  assert.ok(LearnCore.selectNextQuestion(pool, progress, { now: NaN }, () => 1));
  assert.ok(LearnCore.selectNextQuestion(pool, progress, { now: NaN }, () => NaN));

  const stats = LearnCore.computeStats(pool, progress, 1_700_000_000_000);
  assert.equal(stats.weakCount, 1);
  assert.equal(stats.mastered, 1);
});

test('repo satisfies offline PWA, Capacitor APK, audit cleanup, attribution, and scientific database license checks', () => {
  const packageJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const androidAppGradle = fs.readFileSync(path.join(repoRoot, 'android/app/build.gradle'), 'utf8');
  const androidSettingsGradle = fs.readFileSync(path.join(repoRoot, 'android/settings.gradle'), 'utf8');
  const androidVersionCode = packageJson.version.split('.').reduce((code, part, index) =>
    code + Number(part) * [10000, 100, 1][index], 0);
  assert.ok(androidAppGradle.includes(`versionCode System.getenv("VERSION_CODE") ? System.getenv("VERSION_CODE").toInteger() : ${androidVersionCode}`), 'Android fallback version code must match package.json');
  assert.ok(androidAppGradle.includes(`versionName System.getenv("VERSION_NAME") ?: "${packageJson.version}"`), 'Android fallback version name must match package.json');
  assert.ok(!androidSettingsGradle.includes('capacitor-cordova-android-plugins'), 'unused Cordova module must not be included in Gradle settings');
  assert.ok(!androidAppGradle.includes("implementation project(':capacitor-cordova-android-plugins')"), 'unused Cordova module must not be a release dependency');

  const filePathsXml = fs.readFileSync(path.join(repoRoot, 'android/app/src/main/res/xml/file_paths.xml'), 'utf8');
  assert.ok(filePathsXml.includes('path="exports/"'), 'FileProvider must scope cache exports to exports/');
  assert.ok(!filePathsXml.includes('<external-path'), 'FileProvider must not expose external storage');

  const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'manifest.json'), 'utf8'));
  assert.equal(manifest.id, './');
  assert.ok(manifest.description.includes('1704'), 'manifest description must cover both tracks (1704)');
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 3, 'manifest shortcuts missing');

  for (const removed of [
    'RUNNER.html',
    'game.js',
    '359fdd4591021fa0e6aa9521810b42a2.gif',
    'donne.gif',
    '.github/workflows/jekyll-gh-pages.yml',
    'LICENSE-APACHE',
    'LICENSE-MIT',
  ]) {
    assert.equal(fs.existsSync(path.join(repoRoot, removed)), false, `obsolete file still exists: ${removed}`);
  }

  for (const required of [
    'boot.js',
    'manifest.json',
    'sw.js',
    'questions-rendszer.js',
    'LICENSE',
    '.well-known/tdmrep.json',
    'docs/screenshots/practice-light.png',
    'docs/screenshots/practice-dark.png',
    'docs/screenshots/progress-light.png',
    'docs/screenshots/mobile-light.png',
    'fonts/fonts.css',
    'fonts/plus-jakarta-sans-latin.woff2',
    'fonts/plus-jakarta-sans-latin-ext.woff2',
    'fonts/roboto-flex-latin.woff2',
    'fonts/roboto-flex-latin-ext.woff2',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/icon-maskable-512.png',
    'capacitor.config.json',
    'scripts/prepare-web.mjs',
    '.github/workflows/static.yml',
    '.github/workflows/android-build.yml',
    '.licenses/pubmed_database_LICENSE.txt',
    '.licenses/clinical_trials_database_LICENSE.txt',
    '.licenses/literature_search_europepmc_LICENSE.txt',
  ]) {
    assert.equal(fs.existsSync(path.join(repoRoot, required)), true, `missing required file: ${required}`);
  }

  const rootLicense = fs.readFileSync(path.join(repoRoot, 'LICENSE'), 'utf8');
  assert.ok(rootLicense.includes('LicenseRef-MITNC-1.1'), 'MITNC-1.1 SPDX identifier missing in LICENSE');
  assert.ok(rootLicense.includes('Copyright (c) 2026 Erdővölgyi Bendegúz'), 'MITNC-1.1 copyright owner missing in LICENSE');

  const tdmRep = JSON.parse(fs.readFileSync(path.join(repoRoot, '.well-known', 'tdmrep.json'), 'utf8'));
  assert.ok(Array.isArray(tdmRep) && tdmRep.length > 0 && tdmRep[0]['tdm-reservation'] === 1, 'invalid .well-known/tdmrep.json');

  for (const src of ['index.html', 'styles.css', 'boot.js', 'theme.js', 'learn.js', 'sw.js', 'scripts/prepare-web.mjs']) {
    const srcText = fs.readFileSync(path.join(repoRoot, src), 'utf8');
    assert.ok(srcText.includes('SPDX-License-Identifier: LicenseRef-MITNC-1.1'), `missing MITNC-1.1 SPDX header in ${src}`);
    assert.ok(srcText.includes('Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE'), `missing Rights-Reserved header in ${src}`);
  }

  const files = ['index.html', 'styles.css', 'boot.js', 'theme.js', 'learn.js', 'questions.js', 'questions-rendszer.js', 'README.md', 'DESIGN.md'];
  for (const name of files) {
    const content = fs.readFileSync(path.join(repoRoot, name), 'utf8');
    assert.ok(!content.includes('—'), `em dash found in ${name}`);
    assert.ok(!content.includes('Simák'), `old creator Simák found in ${name}`);
    assert.ok(!content.includes('Radics'), `old creator Radics found in ${name}`);
    assert.ok(!content.includes('wixmp.com'), `wixmp URL found in ${name}`);
    assert.ok(!content.includes('Ponntszám'), `typo found in ${name}`);
    if (name === 'index.html' || name === 'README.md' || name === 'DESIGN.md') {
      assert.ok(!/htmlrunner2d/i.test(content), `stale HTMLRUNNER2D ref found in ${name}`);
    }
    if (name !== 'questions.js' && name !== 'questions-rendszer.js' && name !== 'README.md' && name !== 'DESIGN.md') {
      assert.ok(!/\balert\s*\(/.test(content), `alert() in ${name}`);
      assert.ok(!/\bconfirm\s*\(/.test(content), `confirm() in ${name}`);
    }
  }

  const themeContent = fs.readFileSync(path.join(repoRoot, 'theme.js'), 'utf8');
  assert.ok(/<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 64 64">.*SZ<\/text><\/svg>/.test(themeContent), 'theme.js favicon builder must output a full SVG data URI');

  const swContent = fs.readFileSync(path.join(repoRoot, 'sw.js'), 'utf8');
  assert.ok(swContent.includes("CACHE_NAME = 'szakmasztar-v4'"), 'sw.js cache version should be szakmasztar-v4');
  assert.ok(swContent.includes("RUNTIME_CACHE = 'szakmasztar-runtime-v4'"), 'sw.js runtime cache should be szakmasztar-runtime-v4');
  assert.ok(swContent.includes('Promise.allSettled'), 'sw.js install should use Promise.allSettled');
  assert.ok(swContent.includes("'./boot.js'"), 'sw.js must precache boot.js');
  assert.ok(swContent.includes("'./questions-rendszer.js'"), 'sw.js must precache questions-rendszer.js');

  const prepareContent = fs.readFileSync(path.join(repoRoot, 'scripts/prepare-web.mjs'), 'utf8');
  assert.ok(prepareContent.includes("'boot.js'"), 'prepare-web.mjs must stage boot.js');
  assert.ok(prepareContent.includes("'questions-rendszer.js'"), 'prepare-web.mjs must stage questions-rendszer.js');

  const indexContent = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  assert.ok(indexContent.includes('Erdővölgyi Bendegúz'));
  const h1Matches = indexContent.match(/<h1\b/gi) || [];
  assert.equal(h1Matches.length, 1, `expected strictly 1 <h1> in index.html, got ${h1Matches.length}`);
  assert.ok(indexContent.includes('class="light" data-accent="sage"'), 'default light sage study theme missing');
  const cspMatch = indexContent.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
  assert.ok(cspMatch, 'CSP meta tag missing');
  const csp = cspMatch[1];
  for (const directive of ["script-src 'self'", "style-src 'self'", "form-action 'self'", "worker-src 'self'", "manifest-src 'self'"]) {
    assert.ok(csp.includes(directive), `CSP missing ${directive}`);
  }
  assert.ok(!csp.includes('unsafe-inline'), 'CSP must not allow unsafe-inline');
  assert.ok(indexContent.includes('<script src="boot.js"></script>'), 'blocking boot.js script tag missing');
  assert.ok(indexContent.includes('name="apple-mobile-web-app-capable" content="yes"'), 'iOS web-app-capable meta missing');
  assert.ok(indexContent.includes('name="apple-mobile-web-app-title" content="Szakma Sztár"'), 'iOS web-app-title meta missing');
  assert.ok(indexContent.includes('<meta name="color-scheme"'), 'color-scheme meta tag missing');
  assert.ok(indexContent.includes('<meta name="tdm-reservation" content="1">'), 'TDMRep meta tag missing');
  assert.ok(indexContent.includes('https://github.com/lksmxer/szakmasztar-gyakorlo'), 'updated repo URL missing in index.html');
  assert.ok(indexContent.includes('src="questions-rendszer.js"'), 'questions-rendszer.js script missing in index.html');
  assert.ok(indexContent.includes('id="trackSwitcherBar"'), 'trackSwitcherBar missing in index.html');
  assert.ok(indexContent.includes('data-track="infokomm"'), 'infokomm track button missing in index.html');
  assert.ok(indexContent.includes('data-track="rendszeruzemelteto"'), 'rendszeruzemelteto track button missing in index.html');
  assert.ok(indexContent.includes('id="weakCountBadge" class="seg-count" hidden'), 'weakCountBadge should start hidden');
  assert.ok(/<div id="quizFeedback" class="quiz-feedback" hidden>/.test(indexContent), 'quizFeedback should not carry redundant aria-live');
  assert.ok(/<div id="statusNotice" class="status-toast" hidden>/.test(indexContent), 'statusNotice should not carry duplicate aria-live');
  assert.ok(indexContent.includes('id="alertAnnouncer"'), 'alertAnnouncer missing');
  assert.ok(indexContent.includes('id="shortcutsToggle"'), 'shortcutsToggle missing');
  assert.ok(indexContent.includes('id="navDueSrText"'), 'navDueSrText missing');
  assert.ok(/id="searchResultsCount"[^>]*aria-live="polite"/.test(indexContent), 'searchResultsCount must have aria-live="polite"');
  assert.ok(/<dialog id="resetDialog"[^>]*aria-describedby="resetDialogDesc"/.test(indexContent), 'resetDialog must have aria-describedby="resetDialogDesc"');
  assert.ok(/id="methodDialogTitle"[^>]*autofocus/.test(indexContent), 'methodDialogTitle must have autofocus');
  const dlMatch = indexContent.match(/<dl class="metrics-grid"[\s\S]*?<\/dl>/);
  assert.ok(dlMatch && !/<p\b/i.test(dlMatch[0]), 'metrics-grid <dl> must not contain <p> children');
  assert.ok(indexContent.includes('href="fonts/fonts.css"'), 'local fonts.css link missing');
  assert.ok(!indexContent.includes('fonts.googleapis.com'), 'external Google Fonts link should be removed');
  assert.ok(indexContent.includes('href="manifest.json"'), 'PWA manifest link missing');
  assert.ok(indexContent.includes('aria-label="Váltás sötét módra"'), 'initial light-mode toggle label missing');
  assert.ok(indexContent.includes('id="dailyGoalInput"'), 'dailyGoalInput missing');
  assert.ok(indexContent.includes('id="examDateInput"'), 'examDateInput missing');
  assert.ok(!indexContent.includes('type-button-link'), 'dead class type-button-link still present');
  assert.ok(indexContent.includes('id="focusToggleBtn"'), 'focus toggle button missing');
  assert.ok(indexContent.includes('id="eyeBreakBanner"'), 'eye break banner missing');
  assert.ok(indexContent.includes('id="breakCueToggle"'), 'break cue toggle missing');

  const learnContent = fs.readFileSync(path.join(repoRoot, 'learn.js'), 'utf8');
  assert.ok(learnContent.includes('e.ctrlKey || e.metaKey || e.altKey'), 'keyboard modifier guard missing');
  assert.ok(learnContent.includes('isWeakRecord'), 'shared isWeakRecord helper missing');
  assert.ok(learnContent.includes('controllerchange'), 'SW controllerchange auto-reload handler missing');

  const manifestXml = fs.readFileSync(path.join(repoRoot, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
  assert.ok(manifestXml.includes('android.permission.INTERNET') && manifestXml.includes('tools:node="remove"'), 'AndroidManifest must strip INTERNET permission');

  assert.ok(packageJson.dependencies && packageJson.dependencies['@capacitor/haptics'], 'package.json missing @capacitor/haptics');
  assert.ok(packageJson.dependencies && packageJson.dependencies['@capacitor/local-notifications'], 'package.json missing @capacitor/local-notifications');

  for (const id of ['syncCodeDialog', 'openSyncCodeBtn', 'copySyncCodeBtn', 'applySyncCodeBtn', 'hapticsToggle', 'printWeakBtn', 'printSheet', 'reminderToggle', 'reminderTimeInput']) {
    assert.ok(indexContent.includes(`id="${id}"`), `index.html missing #${id}`);
  }

  const cssContent = fs.readFileSync(path.join(repoRoot, 'styles.css'), 'utf8');
  assert.ok(cssContent.includes('.visually-hidden {'), '.visually-hidden must not lift clip on :focus-within/:active');
  assert.ok(!cssContent.includes(':not(:focus-within, :active)'), 'legacy visually-hidden exception must be removed');
  assert.ok(/\.status-toast\s*\{[\s\S]*?border-radius:\s*20px;/.test(cssContent), '.status-toast must use 20px border-radius');
  assert.ok(cssContent.includes('.track-switcher {'), '.track-switcher CSS missing');
  assert.ok(/\.option-card\s*\{[\s\S]*?position:\s*relative;/.test(cssContent), '.option-card must set position: relative');
  assert.ok(cssContent.includes('.option-card > input[type="radio"]'), 'defensive .option-card radio input CSS missing');
  assert.ok(cssContent.includes('overflow-wrap: break-word'), '.option-content must use overflow-wrap: break-word');
  assert.ok(cssContent.includes('touch-action: pan-y'), '.quiz-card must set touch-action: pan-y');
  assert.ok(cssContent.includes('@media print'), '@media print stylesheet missing');
  assert.ok(cssContent.includes('.print-sheet'), '.print-sheet CSS missing');
  for (const accent of ['purple', 'blue', 'sage', 'terracotta']) {
    assert.ok(cssContent.includes(`[data-accent="${accent}"].dark`), `missing ${accent} dark palette`);
    assert.ok(cssContent.includes(`[data-accent="${accent}"].light`), `missing ${accent} light palette`);
  }
  for (const dead of [
    '.type-key',
    '.m3-card-elevated',
    '.surface-accent-tint',
    '.filter-chip',
    '.meta-tag-source',
    '--on-primary-muted',
    '--accent-mid',
    '--accent-dim',
    '--button-smoke',
    '--hairline-bar',
    '--positive',
    '--warning',
    '--danger',
  ]) {
    assert.ok(!cssContent.includes(dead), `unused CSS token/selector still present: ${dead}`);
  }
});

test('encodeSyncCode and decodeSyncCode roundtrip SZ1./SZ0., strip __proto__, and reject bad inputs', async () => {
  const validIds = new Set(['ru-2026-1', 'osz-2025-1']);
  const progress = Object.create(null);
  progress['ru-2026-1'] = {
    reps: 2,
    intervalMin: 2880,
    ease: 2.6,
    dueAt: 1700000040000,
    lastConf: 'high',
    lastCorrect: true,
    lapses: 0,
    seen: 2,
  };
  progress['__proto__'] = {
    reps: 9,
    intervalMin: 60,
    ease: 2.5,
    dueAt: 1700000040000,
    lastConf: 'low',
    lastCorrect: false,
    lapses: 1,
    seen: 1,
  };
  const state = {
    track: 'rendszeruzemelteto',
    goal: { dailyGoal: 35, examDate: '2027-04-20' },
    progress,
  };

  const gzipCode = await LearnCore.encodeSyncCode(state);
  assert.ok(gzipCode.startsWith('SZ1.'), 'default sync code must use SZ1. gzip prefix');
  const spacedGzip = `${gzipCode.slice(0, 12)}\n  ${gzipCode.slice(12)}`;
  const decodedGzip = await LearnCore.decodeSyncCode(spacedGzip, validIds);
  assert.equal(decodedGzip.ok, true);
  assert.equal(decodedGzip.track, 'rendszeruzemelteto');
  assert.deepEqual(decodedGzip.goal, { dailyGoal: 35, examDate: '2027-04-20' });
  assert.equal(decodedGzip.importedCount, 1);
  assert.equal(decodedGzip.progress['ru-2026-1'].reps, 2);
  assert.equal(decodedGzip.progress['ru-2026-1'].ease, 2.6);
  assert.equal(decodedGzip.progress['ru-2026-1'].lastCorrect, true);
  assert.equal(decodedGzip.progress['ru-2026-1'].lastConf, 'high');
  assert.equal(({}).reps, undefined);

  const rawCode = await LearnCore.encodeSyncCode(state, { useCompression: false });
  assert.ok(rawCode.startsWith('SZ0.'), 'uncompressed fallback must use SZ0. prefix');
  const decodedRaw = await LearnCore.decodeSyncCode(rawCode, validIds);
  assert.equal(decodedRaw.ok, true);
  assert.equal(decodedRaw.track, 'rendszeruzemelteto');
  assert.deepEqual(decodedRaw.goal, { dailyGoal: 35, examDate: '2027-04-20' });
  assert.equal(decodedRaw.importedCount, 1);

  assert.equal((await LearnCore.decodeSyncCode('', validIds)).ok, false);
  assert.equal((await LearnCore.decodeSyncCode('XX1.abc', validIds)).ok, false);
  assert.equal((await LearnCore.decodeSyncCode('SZ1.not-valid-gzip!!!', validIds)).ok, false);
  assert.equal((await LearnCore.decodeSyncCode('SZ1.' + 'A'.repeat(LearnCore.MAX_SYNC_CODE_CHARS), validIds)).ok, false);
});

test('buildWeakStudySheetItems returns only weak items sorted by Hungarian topic and descending year', () => {
  const qs = [
    { id: 'q-ok', topic: 'Hálózatok', years: [2026], source: 'exam', prompt: 'Ok?', options: ['A', 'B'], correct: [0], explanation: 'M1' },
    { id: 'q-z', topic: 'Zaj', years: [2023], source: 'exam', prompt: 'Z?', options: ['X', 'Y'], correct: [1], explanation: 'MZ' },
    { id: 'q-a-old', topic: 'Áramkörök', years: [2020], source: 'exam', prompt: 'Old?', options: ['1', '2'], correct: [0], explanation: 'M2' },
    { id: 'q-a-new', topic: 'Áramkörök', years: [2025, 2026], source: 'exam', prompt: 'New?', options: ['1', '2', '3'], correct: [0, 2], explanation: 'M3' },
  ];
  const progress = {
    'q-ok': { reps: 3, intervalMin: 1440, ease: 2.6, dueAt: 9999999999999, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 3 },
    'q-z': { reps: 0, intervalMin: 2, ease: 2.3, dueAt: 1000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
    'q-a-old': { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 1000, lastConf: 'low', lastCorrect: true, lapses: 0, seen: 1 },
    'q-a-new': { reps: 0, intervalMin: 5, ease: 2.4, dueAt: 1000, lastConf: 'low', lastCorrect: false, lapses: 1, seen: 1 },
  };
  const items = LearnCore.buildWeakStudySheetItems(qs, progress);
  assert.deepEqual(items.map((i) => i.id), ['q-a-new', 'q-a-old', 'q-z']);
  assert.deepEqual(items[0].correctAnswers, ['1', '3']);
  assert.equal(items[0].explanation, 'M3');
  assert.ok(items[0].sourceLabel.includes('2026'));
});

test('reminder helpers normalize settings, format/parse times, build content, and compute next trigger date', () => {
  assert.deepEqual(LearnCore.normalizeReminderSettings(null), { enabled: false, hour: 18, minute: 0 });
  assert.deepEqual(LearnCore.normalizeReminderSettings({ enabled: true, hour: 99, minute: -1 }), { enabled: true, hour: 18, minute: 0 });
  assert.deepEqual(LearnCore.normalizeReminderSettings({ enabled: true, hour: 7, minute: 5 }), { enabled: true, hour: 7, minute: 5 });

  assert.equal(LearnCore.formatReminderTime(7, 5), '07:05');
  assert.deepEqual(LearnCore.parseReminderTime('07:05'), { hour: 7, minute: 5 });
  assert.equal(LearnCore.parseReminderTime('24:00'), null);
  assert.equal(LearnCore.parseReminderTime('7:5'), null);

  assert.ok(LearnCore.buildReminderContent(12, 20, 0).body.includes('12 esedékes'));
  assert.ok(LearnCore.buildReminderContent(0, 20, 8).body.includes('12 kérdés'));
  assert.ok(LearnCore.buildReminderContent(0, 20, 20).body.includes('ismétlő'));

  const now = new Date(2027, 0, 2, 10, 0, 0, 0);
  const laterToday = LearnCore.computeNextReminderDate(18, 30, now);
  assert.equal(laterToday.getDate(), 2);
  assert.equal(laterToday.getHours(), 18);
  assert.equal(laterToday.getMinutes(), 30);

  const tomorrow = LearnCore.computeNextReminderDate(9, 15, now);
  assert.equal(tomorrow.getDate(), 3);
  assert.equal(tomorrow.getHours(), 9);
  assert.equal(tomorrow.getMinutes(), 15);
});

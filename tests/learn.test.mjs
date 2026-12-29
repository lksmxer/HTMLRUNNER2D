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
const LearnCore = require(path.join(repoRoot, 'learn.js'));

test('question bank covers 2016-2026 past exams plus predicted 2027+ questions with valid schema and explanations', () => {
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
    for (const opt of q.options) {
      assert.ok(typeof opt === 'string' && opt.trim().length > 0);
      assert.ok(!opt.includes('—'));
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

test('parseImportedProgress validates export envelopes, raw maps, invalid JSON, and unknown IDs', () => {
  const validIds = new Set(['q1', 'q2']);
  const wrapped = JSON.stringify({
    exportedAt: '2026-12-29T00:00:00.000Z',
    progress: {
      q1: { reps: 2, intervalMin: 2880, ease: 2.6, dueAt: 1700000000000, lastConf: 'high', lastCorrect: true, lapses: 0, seen: 2 },
      unknown: { reps: 1, intervalMin: 60, ease: 2.5, dueAt: 1700000000000, lastConf: 'low', lastCorrect: true, lapses: 0, seen: 1 },
    },
  });
  const okWrapped = LearnCore.parseImportedProgress(wrapped, validIds);
  assert.equal(okWrapped.ok, true);
  assert.equal(okWrapped.importedCount, 1);
  assert.equal(okWrapped.skippedCount, 1);
  assert.equal(okWrapped.progress.q1.reps, 2);
  assert.equal(okWrapped.progress.unknown, undefined);

  const rawMap = JSON.stringify({
    q2: { reps: 0, intervalMin: 2, ease: 2.3, dueAt: 1700000000000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
  });
  const okRaw = LearnCore.parseImportedProgress(rawMap, validIds);
  assert.equal(okRaw.ok, true);
  assert.equal(okRaw.importedCount, 1);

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

test('repo satisfies cleanup, heading, Material You themes, attribution, and scientific database license checks', () => {
  for (const removed of ['RUNNER.html', 'game.js', '359fdd4591021fa0e6aa9521810b42a2.gif', 'donne.gif']) {
    assert.equal(fs.existsSync(path.join(repoRoot, removed)), false, `runner artifact still exists: ${removed}`);
  }
  for (const licenseFile of [
    'pubmed_database_LICENSE.txt',
    'clinical_trials_database_LICENSE.txt',
    'literature_search_europepmc_LICENSE.txt',
  ]) {
    assert.equal(fs.existsSync(path.join(repoRoot, '.licenses', licenseFile)), true, `missing .licenses/${licenseFile}`);
  }

  const files = ['index.html', 'styles.css', 'theme.js', 'learn.js', 'questions.js', 'README.md', 'DESIGN.md'];
  for (const name of files) {
    const content = fs.readFileSync(path.join(repoRoot, name), 'utf8');
    assert.ok(!content.includes('—'), `em dash found in ${name}`);
    assert.ok(!content.includes('Simák'), `old creator Simák found in ${name}`);
    assert.ok(!content.includes('Radics'), `old creator Radics found in ${name}`);
    assert.ok(!content.includes('wixmp.com'), `wixmp URL found in ${name}`);
    assert.ok(!content.includes('Ponntszám'), `typo found in ${name}`);
    if (name !== 'questions.js' && name !== 'README.md' && name !== 'DESIGN.md') {
      assert.ok(!/\balert\s*\(/.test(content), `alert() in ${name}`);
      assert.ok(!/\bconfirm\s*\(/.test(content), `confirm() in ${name}`);
    }
  }

  const indexContent = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  assert.ok(indexContent.includes('Erdővölgyi Bendegúz'));
  const h1Matches = indexContent.match(/<h1\b/gi) || [];
  assert.equal(h1Matches.length, 1, `expected strictly 1 <h1> in index.html, got ${h1Matches.length}`);
  assert.ok(indexContent.includes('class="light" data-accent="sage"'), 'default light sage study theme missing');
  assert.ok(indexContent.includes('<meta name="color-scheme"'), 'color-scheme meta tag missing');
  assert.ok(indexContent.includes('id="focusToggleBtn"'), 'focus toggle button missing');
  assert.ok(indexContent.includes('id="eyeBreakBanner"'), 'eye break banner missing');
  assert.ok(indexContent.includes('id="breakCueToggle"'), 'break cue toggle missing');
  assert.ok(indexContent.includes('data-theme-toggle'), 'theme toggle missing');
  assert.ok(indexContent.includes('Plus+Jakarta+Sans'), 'Plus Jakarta Sans font missing');
  assert.ok(indexContent.includes('Roboto+Flex'), 'Roboto Flex font missing');

  const cssContent = fs.readFileSync(path.join(repoRoot, 'styles.css'), 'utf8');
  for (const accent of ['purple', 'blue', 'sage', 'terracotta']) {
    assert.ok(cssContent.includes(`[data-accent="${accent}"].dark`), `missing ${accent} dark palette`);
    assert.ok(cssContent.includes(`[data-accent="${accent}"].light`), `missing ${accent} light palette`);
  }
});

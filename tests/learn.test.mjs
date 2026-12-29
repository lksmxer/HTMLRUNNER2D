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

test('question bank covers 2016-2026 past exams plus predicted 2027+ questions with valid schema', () => {
  assert.ok(Array.isArray(SZAKMASZTAR_QUESTIONS));
  assert.ok(SZAKMASZTAR_QUESTIONS.length >= 640, `expected >= 640 questions, got ${SZAKMASZTAR_QUESTIONS.length}`);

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
    if (q.explanation) assert.ok(!q.explanation.includes('—'));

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
  assert.ok(examCount >= 580);
  assert.ok(predictedCount >= 55);
});

test('scheduleReview implements confidence-weighted SRS and hypercorrection intervals', () => {
  const now = 1_700_000_000_000;

  // High-confidence error -> 2 min hypercorrection re-queue
  const hcErr = LearnCore.scheduleReview(null, false, 'high', now);
  assert.equal(hcErr.intervalMin, 2);
  assert.equal(hcErr.reps, 0);
  assert.equal(hcErr.lapses, 1);

  // Low-confidence error -> 5 min re-queue
  const lcErr = LearnCore.scheduleReview(null, false, 'low', now);
  assert.equal(lcErr.intervalMin, 5);
  assert.equal(lcErr.reps, 0);

  // Low-confidence correct -> 30 min
  const lcOk = LearnCore.scheduleReview(null, true, 'low', now);
  assert.equal(lcOk.intervalMin, 30);
  assert.equal(lcOk.reps, 1);

  // High-confidence correct -> 12h -> 2d -> SM-2 growth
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

  // Hypercorrection item q2 (wrong + high conf, due now) beats unseen and low-conf error q3
  const progress = {
    q2: { reps: 0, intervalMin: 2, ease: 2.3, dueAt: now - 1000, lastConf: 'high', lastCorrect: false, lapses: 1, seen: 1 },
    q3: { reps: 0, intervalMin: 5, ease: 2.3, dueAt: now - 1000, lastConf: 'low', lastCorrect: false, lapses: 1, seen: 1 },
  };
  const next = LearnCore.selectNextQuestion(pool, progress, { now, lastQuestionId: 'q1', lastTopic: 'Digitális technika', interleave: true }, () => 0);
  assert.equal(next.id, 'q2');

  // Interleaving avoids repeating same topic when multiple unseen topics exist
  const picked = LearnCore.selectNextQuestion(pool, {}, { now, lastQuestionId: 'q1', lastTopic: 'Digitális technika', interleave: true }, () => 0);
  assert.notEqual(picked.topic, 'Digitális technika');
});

test('filterQuestions, gradeAnswer, and computeStats return accurate results', () => {
  const multi = { correct: [0, 2] };
  assert.equal(LearnCore.gradeAnswer(multi, [0, 2]).isCorrect, true);
  assert.equal(LearnCore.gradeAnswer(multi, [0]).isCorrect, false);
  assert.equal(LearnCore.gradeAnswer(multi, [0, 1, 2]).isCorrect, false);

  const recentPool = LearnCore.filterQuestions(SZAKMASZTAR_QUESTIONS, { mode: 'recent' });
  assert.ok(recentPool.length >= 160);
  assert.ok(recentPool.every((q) => q.source === 'predicted' || q.years.some((y) => y >= 2025)));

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

test('runner files are completely removed and repo satisfies attribution and PubMed license checks', () => {
  for (const removed of ['RUNNER.html', 'game.js', '359fdd4591021fa0e6aa9521810b42a2.gif', 'donne.gif']) {
    assert.equal(fs.existsSync(path.join(repoRoot, removed)), false, `runner artifact still exists: ${removed}`);
  }
  assert.equal(fs.existsSync(path.join(repoRoot, '.licenses', 'pubmed_database_LICENSE.txt')), true);

  const files = ['index.html', 'styles.css', 'theme.js', 'learn.js', 'questions.js', 'README.md'];
  for (const name of files) {
    const content = fs.readFileSync(path.join(repoRoot, name), 'utf8');
    assert.ok(!content.includes('—'), `em dash found in ${name}`);
    assert.ok(!content.includes('Simák'), `old creator Simák found in ${name}`);
    assert.ok(!content.includes('Radics'), `old creator Radics found in ${name}`);
    assert.ok(!content.includes('wixmp.com'), `wixmp URL found in ${name}`);
    assert.ok(!content.includes('Ponntszám'), `typo found in ${name}`);
    if (name !== 'questions.js' && name !== 'README.md') {
      assert.ok(!/\balert\s*\(/.test(content), `alert() in ${name}`);
      assert.ok(!/\bconfirm\s*\(/.test(content), `confirm() in ${name}`);
    }
  }
  const indexContent = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  assert.ok(indexContent.includes('Erdővölgyi Bendegúz'));
});

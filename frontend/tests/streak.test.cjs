const fs = require('node:fs');
const ts = require('typescript');
const { test } = require('node:test');
const assert = require('node:assert/strict');
require.extensions['.ts'] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }, fileName: filename,
  });
  module._compile(outputText, filename);
};
const { combinedCurrentStreak } = require('../src/utilities/streak.ts');
const now = Date.parse('2026-12-30T16:00:00Z');
const days = (...dates) => dates.map(date => ({ date, count: 1 }));

test('alternating platforms keeps one combined streak', () => {
  assert.equal(combinedCurrentStreak([days('2026-12-30', '2026-12-28'), days('2026-12-29', '2026-12-27')], now), 4);
});
test('yesterday keeps the streak alive; an older run does not', () => {
  assert.equal(combinedCurrentStreak([days('2026-12-29'), []], now), 1);
  assert.equal(combinedCurrentStreak([days('2026-12-28', '2026-12-27'), []], now), 0);
});
test('days with zero submissions do not count', () => {
  assert.equal(combinedCurrentStreak([[{ date: '2026-12-30', count: 0 }], []], now), 0);
});

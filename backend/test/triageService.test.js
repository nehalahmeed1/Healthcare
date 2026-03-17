import test from 'node:test';
import assert from 'node:assert/strict';

import { analyzeTriage } from '../src/services/triageService.js';

test('classifies low temperature scan as Normal', () => {
  const result = analyzeTriage(36.9, []);
  assert.equal(result.risk, 'Normal');
});

test('escalates moderate temperature scan to High Risk when symptoms are severe', () => {
  const result = analyzeTriage(38.0, ['Breathing difficulty', 'Cough']);
  assert.equal(result.risk, 'High Risk');
  assert.equal(result.recommendation, 'Immediate clinical review recommended.');
});

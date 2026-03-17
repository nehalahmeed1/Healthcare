import test from 'node:test';
import assert from 'node:assert/strict';

import {
  validateAnalyzePayload,
  validatePatientPayload,
  validateScanPayload,
} from '../src/services/validationService.js';

test('validateScanPayload rejects missing patient ids', () => {
  assert.throws(
    () => validateScanPayload({ patientId: '', temperature: 37.2, symptoms: [] }),
    /patient must be selected/i,
  );
});

test('validateAnalyzePayload rejects out of range temperatures', () => {
  assert.throws(
    () => validateAnalyzePayload({ temperature: 10, symptoms: [] }),
    /between 34 and 43/i,
  );
});

test('validatePatientPayload normalizes valid patient input', () => {
  const payload = validatePatientPayload({ name: 'Neha', age: 31, gender: 'Female' });
  assert.deepEqual(payload, { name: 'Neha', age: 31, gender: 'Female' });
});

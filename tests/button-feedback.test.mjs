import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVATION_MESSAGE, buttonStatusText } from '../src/button-feedback.js';

test('activation message is exact', () => {
  assert.equal(ACTIVATION_MESSAGE, 'Activated. This specimen has no product action.');
  assert.equal(buttonStatusText('activate'), ACTIVATION_MESSAGE);
});

test('press and release messages vary by source and reduced motion', () => {
  assert.equal(buttonStatusText('press', { source: 'keyboard' }), 'Held with the keyboard.');
  assert.equal(buttonStatusText('press', { source: 'pointer' }), 'Held. The surface gives under pressure.');
  assert.equal(buttonStatusText('release', { reduced: true }), 'Released. Reduced motion keeps the state change clear.');
  assert.equal(buttonStatusText('release'), 'Released. The surface springs back.');
});

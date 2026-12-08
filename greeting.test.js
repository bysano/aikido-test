import assert from 'node:assert/strict';
import test from 'node:test';
import { greet } from './greeting.js';

test('greets Forgejo by default', () => {
  assert.equal(greet(), 'Hello, Forgejo!');
});

test('greets the supplied name', () => {
  assert.equal(greet('Node.js'), 'Hello, Node.js!');
});

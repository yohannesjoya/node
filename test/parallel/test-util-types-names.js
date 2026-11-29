'use strict';

// The functions in util.types should be named after the property that
// exposes them, including the ones implemented in C++.
// Refs: https://github.com/nodejs/node/issues/67826

require('../common');
const assert = require('assert');
const { types } = require('util');

for (const [key, fn] of Object.entries(types)) {
  // isArrayBufferView is ArrayBuffer.isView.
  if (key === 'isArrayBufferView') continue;
  assert.strictEqual(fn.name, key);
}

const test = require('node:test');
const assert = require('node:assert/strict');
const { getMessage } = require('./app');

test('Application message test', () => {
    assert.equal(
        getMessage(),
        'Jenkins Multibranch Pipeline Working!'
    );
});
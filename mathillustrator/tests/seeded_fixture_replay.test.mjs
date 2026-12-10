import test from 'node:test';
import assert from 'node:assert/strict';
import {runProperties, FAMILY_CASES} from './verification/kernel_properties.mjs';

// Small fixed multi-seed corpus; each family spans all six world scales twice.
// The larger existing invariant suite remains unchanged.
const seeds = [1511506142, 0, 0xffffffff];
const cases = Object.fromEntries(Object.keys(FAMILY_CASES).map(k => [k, 12]));
for (const seed of seeds) {
  test(`deterministic fixture replay: seed ${seed}`, () => {
    const first = runProperties({seed, cases});
    const reversed = Object.fromEntries(Object.entries(cases).reverse());
    const second = runProperties({seed, cases: reversed});
    assert.deepEqual(first.results, second.results.reverse(), 'family order must not alter fixtures');
    assert.equal(first.results.reduce((n,r)=>n+r.count,0), Object.keys(cases).length*12);
    assert.deepEqual(first.results.filter(r=>r.failed), [], `seed=${seed}`);
  });
}

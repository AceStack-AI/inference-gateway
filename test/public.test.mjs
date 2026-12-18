import assert from 'node:assert/strict';
import { test } from 'node:test';
import { simulate } from '../src/app/simulate.mjs';
import { config, event, request } from './helpers.mjs';

test('waiting for a worker is not model compute',()=>{
    const result=simulate(request([event('a',0,15,[6]),event('b',1,15,[4])]),config);
    assert.equal(result.metrics.computeP95,6);
    assert.equal(result.metrics.waitP95,5);
    assert.equal(result.metrics.completed,2);
});

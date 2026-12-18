import assert from 'node:assert/strict';
import { test } from 'node:test';
import { simulate } from '../src/app/simulate.mjs';
import { config, event, request } from './helpers.mjs';

test('small workloads finish and duplicate IDs do not start twice',()=>{
    const outcome=simulate(request([event('a',0,9),event('a',1,9)]),config);
    assert.equal(outcome.events.filter(row=>row.kind==='succeeded').length,1);
    assert.equal(outcome.events.find(row=>row.kind==='rejected')?.reason,'duplicate');
});

test('expired arrivals stay outside the worker pool',()=>{
    const outcome=simulate(request([event('a',2,2)]),config);
    assert.equal(outcome.events[0].reason,'expired');
    assert.equal(outcome.metrics.admitted,0);
});

test('a temporary provider error can recover within the deadline',()=>{
    const outcome=simulate(request([event('a',0,12,[3,2],['provider_error','success'])]),config);
    assert.deepEqual(outcome.events.filter(row=>row.kind==='attempt_finished').map(row=>row.outcome),['provider_error','success']);
    assert.equal(outcome.events.filter(row=>row.kind==='succeeded').length,1);
});

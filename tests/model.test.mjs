import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from '../component/view.mjs';
test('histogram normal and boundary cases',()=>{assert.deepEqual(model([0,4,8]),[0,50,100]);assert.deepEqual(model([0,0]),[0,0]);assert.throws(()=>model([-1]));});

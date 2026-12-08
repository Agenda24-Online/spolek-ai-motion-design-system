import test from 'node:test';
import assert from 'node:assert/strict';
import {motion,effects} from './motion.js';
test('animation boundaries',()=>{for(const effect of effects){assert.equal(motion(-1,0,30,effect).opacity,0);assert.equal(motion(30,0,30,effect).p,1);assert.equal(motion(0,0,30,effect).p,0)}});
test('delayed animation',()=>assert.equal(motion(10,20,30).opacity,0));

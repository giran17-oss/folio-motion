import { test } from 'node:test';
import assert from 'node:assert/strict';
import { curlFrame, curlKeyframes } from './curl-geometry.mjs';
const eps = 1e-8;
const near = (a,b) => assert.ok(Math.abs(a-b) < eps, `${a} vs ${b}`);
test('flat endpoints are exactly one leaf width in opposite directions', () => {
  for (const width of [120,195,350,700]) for(const slices of [12,16,32]) {
    const a = curlFrame({width,slices,progress:0});
    const b = curlFrame({width,slices,progress:1});
    near(a.edge.x,width); near(b.edge.x,-width); near(a.edge.z,0); near(b.edge.z,0);
  }
});
test('reverse reproduces the same geometry in reverse order', () => {
  for (let i=0;i<=56;i++) {
    const a=curlFrame({width:320,progress:i/56});
    const b=curlFrame({width:320,progress:1-i/56,direction:-1});
    for(let j=0;j<a.strips.length;j++) {
      near(a.strips[j].x,b.strips[j].x);near(a.strips[j].z,b.strips[j].z);near(a.strips[j].angle,b.strips[j].angle);
    }
  }
});
test('mesh segments preserve their physical length', () => {
  for(const frame of curlKeyframes({width:240,slices:12})) {
    for(let i=0;i<frame.strips.length;i++) {
      const a=frame.strips[i],b=frame.strips[i+1] ?? frame.edge;
      near(Math.hypot(b.x-a.x,b.z-a.z),a.width);
      assert.ok(a.shade>=0&&a.shade<=1);
    }
  }
});
test('inputs and endpoints are validated', () => {
  for(const bad of [{width:0},{progress:1.1},{direction:0},{slices:1},{width:NaN}]) {
    assert.throws(()=>curlFrame({width:200,progress:0,...bad}), RangeError);
  }
  assert.throws(()=>curlKeyframes({width:200,steps:0}),RangeError);
  const frames=curlKeyframes({width:200,steps:10});
  assert.equal(frames.length,11);assert.equal(frames[0].offset,0);assert.equal(frames[10].offset,1);
});

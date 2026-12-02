import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createBinaryPatch,applyBinaryPatch} from '../src/lib/binary-patch.ts';
test('round trip and original preservation',async()=>{
 const a=Uint8Array.of(1,2,3,4,5), b=Uint8Array.of(9,2,8,7,5);
 const p=await createBinaryPatch(a,b);
 assert.equal(p.runs.length,2);
 assert.deepEqual(await applyBinaryPatch(a,p),b);
 assert.deepEqual(await applyBinaryPatch(b,p,true),a);
 assert.deepEqual(a,Uint8Array.of(1,2,3,4,5));
 await assert.rejects(applyBinaryPatch(Uint8Array.of(0,2,3,4,5),p));
 p.runs[0].after[0]=42;
 await assert.rejects(applyBinaryPatch(a,p));
});
test('reject size mismatch',async()=>{await assert.rejects(createBinaryPatch(Uint8Array.of(1),Uint8Array.of(1,2)));});
test('512 KiB synthetic firmware',async()=>{
 const a=new Uint8Array(524288), b=a.slice(); b.fill(42,0x1a100,0x1a264);
 const p=await createBinaryPatch(a,b);
 assert.deepEqual(await applyBinaryPatch(a,p),b);
 assert.deepEqual(await applyBinaryPatch(b,p,true),a);
});

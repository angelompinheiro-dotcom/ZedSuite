export type BinaryPatch = { size: number; base: string; target: string; runs: { offset: number; before: number[]; after: number[] }[] };
async function hash(data: Uint8Array) {
  const copy = new Uint8Array(data);
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", copy.buffer)), b => b.toString(16).padStart(2,"0")).join("");
}
export async function createBinaryPatch(original: Uint8Array, modified: Uint8Array): Promise<BinaryPatch> {
  if (original.length !== modified.length || !original.length) throw Error("Different or empty file sizes");
  const runs: BinaryPatch["runs"] = [];
  for (let i=0;i<original.length;) {
    if(original[i]===modified[i]) { i++; continue; }
    const offset=i;
    while(i<original.length && original[i]!==modified[i]) i++;
    runs.push({offset,before:Array.from(original.slice(offset,i)),after:Array.from(modified.slice(offset,i))});
  }
  return {size:original.length,base:await hash(original),target:await hash(modified),runs};
}
export async function applyBinaryPatch(input: Uint8Array, patch: BinaryPatch, reverse=false) {
  if(input.length!==patch.size || await hash(input)!==(reverse?patch.target:patch.base)) throw Error("Firmware fingerprint mismatch");
  const output=new Uint8Array(input);
  let end=0;
  for(const run of patch.runs) {
    const before=reverse?run.after:run.before, after=reverse?run.before:run.after;
    if(!Number.isSafeInteger(run.offset)||run.offset<end||!before.length||before.length!==after.length||run.offset+before.length>output.length) throw Error("Invalid patch range");
    if([...before,...after].some(b=>!Number.isInteger(b)||b<0||b>255)) throw Error("Invalid byte");
    if(before.some((b,i)=>output[run.offset+i]!==b)) throw Error("Byte mismatch");
    output.set(after,run.offset); end=run.offset+before.length;
  }
  if(await hash(output)!==(reverse?patch.base:patch.target)) throw Error("Output fingerprint mismatch");
  return output;
}

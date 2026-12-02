const references = {
  "e5e0c752a4875a7fe66eebd273df837dea1432246884bf447ecfb58cc3b3ba20": "reference-original",
  "59f10896f88cb86c0f33bc17ae3e4d60efcf95614cb1f63057601bba2430f6f3": "reference-multimap",
} as const;
export async function inspectReferenceFirmware(bytes: ArrayBuffer) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  const kind = bytes.byteLength === 524288 ? references[sha256 as keyof typeof references] ?? "unknown" : "unknown";
  return { sha256, kind, size: bytes.byteLength, canApply: false };
}

"use client";
import { useState } from "react";
import { inspectReferenceFirmware } from "@/lib/mmgarage-reference";
export function ReferenceInspector() {
  const [result, setResult] = useState<Awaited<ReturnType<typeof inspectReferenceFirmware>> | null>(null);
  const [status, setStatus] = useState("");
  return <div className="mt-4 rounded-lg border border-slate-700 p-3">
    <h3 className="font-semibold">MultiMap — verificar ficheiro de referência</h3>
    <input type="file" className="mt-2 text-sm" onChange={async e => {
      const file = e.currentTarget.files?.[0];
      setResult(null);
      if (!file) return;
      setStatus("A analisar...");
      try {
        if (file.size > 64 * 1024 * 1024) throw new Error("Ficheiro demasiado grande");
        setResult(await inspectReferenceFirmware(await file.arrayBuffer()));
        setStatus("");
      } catch (err) { setStatus(String(err)); }
    }} />
    <p role="status" className="text-sm mt-2">{status}</p>
    {result && <div className="text-sm break-all">
      <p>{result.kind === "reference-original" ? "Original de referência" : result.kind === "reference-multimap" ? "MultiMap de referência" : "Ficheiro não reconhecido"}</p>
      <p>{result.size} bytes</p><p>SHA-256: {result.sha256}</p>
      <p className="text-amber-300">Apenas identificação. Não altera o ficheiro nem valida checksum.</p>
    </div>}
  </div>;
}

"use client";
import { useState } from "react";
import { createBinaryPatch, applyBinaryPatch, type BinaryPatch } from "@/lib/binary-patch";
export function BinaryPatchPanel() {
 const [base,setBase]=useState<File|null>(null), [other,setOther]=useState<File|null>(null), [status,setStatus]=useState(""), [busy,setBusy]=useState(false);
 const save=(data:Blob,name:string)=>{const url=URL.createObjectURL(data);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const run=async(mode:"create"|"apply"|"reverse")=>{
 if(!base||!other||busy)return;
 setBusy(true);setStatus("A processar...");
 try {
 if(base.size>32*1024*1024||other.size>128*1024*1024)throw Error("Ficheiro demasiado grande");
 const input=new Uint8Array(await base.arrayBuffer());
 if(mode==="create"){
 const patch=await createBinaryPatch(input,new Uint8Array(await other.arrayBuffer()));
 save(new Blob([JSON.stringify(patch)],{type:"application/json"}),"mmgarage.patch.json");
 setStatus("Patch criado: "+patch.runs.length+" intervalos.");
 }else{
 const patch=JSON.parse(await other.text()) as BinaryPatch;
 const result=await applyBinaryPatch(input,patch,mode==="reverse");
 save(new Blob([new Uint8Array(result).buffer]),"mmgarage-nao-validado.bin");
 setStatus("Correspondência binária verificada. Checksum ECU não validado.");
 }
 }catch(e){setStatus(String(e));}finally{setBusy(false);}
 };
 return <section className="mt-4 rounded-lg border border-slate-700 p-3 space-y-2">
 <h3 className="font-semibold">Motor de patches binários</h3>
 <label className="block text-sm">Ficheiro base <input type="file" disabled={busy} onChange={e=>setBase(e.currentTarget.files?.[0]??null)}/></label>
 <label className="block text-sm">Modificado ou patch JSON <input type="file" disabled={busy} onChange={e=>setOther(e.currentTarget.files?.[0]??null)}/></label>
 <div className="flex flex-wrap gap-2">{(["create","apply","reverse"] as const).map(mode=><button key={mode} className="border rounded px-3 py-1 disabled:opacity-40" disabled={!base||!other||busy} onClick={()=>void run(mode)}>{mode==="create"?"Criar patch":mode==="apply"?"Aplicar patch":"Reverter patch"}</button>)}</div>
 <p role="status" className="text-sm break-all">{status}</p>
 <p className="text-sm text-amber-400">Apenas correspondência exata. Não valida calibração, segurança ou checksum ECU. Não gravar sem validação independente.</p>
 </section>;
}

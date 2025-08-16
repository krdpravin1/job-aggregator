'use client';
import { useState } from 'react';
import mammoth from 'mammoth';
import pdfjsLib from 'pdfjs-dist/legacy/build/pdf';

export default function UploadResume({ onProfileReady }:{ onProfileReady:(p:any)=>void }){
  const [loading,setLoading]=useState(false);
  const [msg,setMsg]=useState<string|null>(null);
  async function handleFile(file:File){
    setMsg(null); setLoading(true);
    try{
      const text = await extractText(file);
      const res = await fetch('/api/parse-text', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ text }) });
      const json = await res.json();
      if(json.error) setMsg(json.error); else onProfileReady(json.profile);
    }catch(e:any){ setMsg(String(e)); }
    setLoading(false);
  }
  async function extractText(file:File){
    const name = file.name.toLowerCase();
    if(name.endsWith('.pdf')) return await extractPDF(file);
    if(name.endsWith('.docx')) return await extractDocx(file);
    return await file.text();
  }
  async function extractDocx(file:File){
    const arrayBuffer = await file.arrayBuffer();
    const res = await mammoth.extractRawText({ arrayBuffer }); return res.value;
  }
  async function extractPDF(file:File){
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let full='';
    for(let i=1;i<=pdf.numPages;i++){ const page = await pdf.getPage(i); const content = await page.getTextContent(); const strings = content.items.map((s:any)=>s.str); full += strings.join(' ') + '\n'; if(i>=50) break; }
    return full;
  }
  return (<div className="card"><h3 className="text-lg font-semibold">Upload your Resume</h3><p className="text-sm text-slate-600">PDF/DOCX/TXT. We extract skills, title & experience to build filters.</p><div className="mt-3"><input type="file" accept=".pdf,.docx,.txt" onChange={e=>{ const f=e.target.files?.[0]; if(f) handleFile(f); }} /></div>{loading? <div className="mt-2 text-sm text-slate-500">Parsing…</div>: null}{msg? <div className="mt-2 text-sm text-rose-600">{msg}</div>: null}</div>);
}

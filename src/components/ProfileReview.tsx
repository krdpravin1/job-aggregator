'use client';
import { useState } from 'react';
export default function ProfileReview({ profile, onConfirm }:{ profile:any, onConfirm:(p:any)=>void }){
  const [company,setCompany]=useState(profile.currentCompany||'');
  const [title,setTitle]=useState(profile.currentTitle||'');
  const [years,setYears]=useState(profile.totalExperienceYears||0);
  const [skills,setSkills]=useState<string[]>(profile.skills||[]);
  return (<div className="card space-y-4"><h3 className="text-lg font-semibold">Review extracted profile</h3><div className="grid md:grid-cols-2 gap-3"><div><label className="text-sm">Company</label><input value={company} onChange={e=>setCompany(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></div><div><label className="text-sm">Title</label><input value={title} onChange={e=>setTitle(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" /></div><div><label className="text-sm">Years</label><input type="number" value={years} onChange={e=>setYears(Number(e.target.value))} className="mt-1 w-full rounded-xl border px-3 py-2" /></div><div><label className="text-sm">Skills</label><div className="mt-2 flex flex-wrap gap-2">{skills.map(s=><button key={s} onClick={()=>setSkills(skills.filter(k=>k!==s))} className="rounded-full border px-3 py-1">{s}</button>)}<button onClick={()=>{ const v=prompt('Add skill'); if(v) setSkills([...skills,v]); }} className="rounded-full border px-3 py-1">+ Add</button></div></div></div><div className="flex justify-end"><button onClick={()=>onConfirm({ currentCompany:company, currentTitle:title, totalExperienceYears:years, skills })} className="rounded-2xl bg-slate-900 text-white px-4 py-2">Confirm & Search</button></div></div>);
}

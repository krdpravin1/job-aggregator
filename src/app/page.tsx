'use client';
import { useEffect, useState } from 'react';
import UploadResume from '@/components/UploadResume';
import ProfileReview from '@/components/ProfileReview';
import Filters from '@/components/Filters';
import JobCard from '@/components/JobCard';

export default function HomePage(){
  const [profile,setProfile]=useState<any|null>(null);
  const [showReview,setShowReview]=useState(false);
  const [data,setData]=useState<any|null>(null);
  const [loading,setLoading]=useState(false);

  useEffect(()=>{ fetch('/api/jobs').then(r=>r.json()).then(j=>setData(j)); },[]);

  function handleProfileReady(p:any){ setProfile(p); setShowReview(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  async function handleConfirmProfile(p:any){
    setShowReview(false); setLoading(true);
    // build query from profile -> call /api/jobs with params (simple)
    const params = new URLSearchParams();
    if(p.skills && p.skills.length) params.set('keywords', p.skills.join(','));
    if(p.currentCompany) params.set('company', p.currentCompany);
    if(p.currentTitle) params.set('role', p.currentTitle);
    const res = await fetch('/api/jobs?' + params.toString());
    const json = await res.json();
    setData(json);
    setLoading(false);
  }

  return (<div className="space-y-6"><section className="text-center"><h1 className="text-2xl md:text-3xl font-semibold">Find your next role — upload your resume or use filters</h1><p className="text-sm text-slate-600">Resume-driven search is quick and simple.</p></section><UploadResume onProfileReady={handleProfileReady} />{showReview && profile ? <ProfileReview profile={profile} onConfirm={handleConfirmProfile} /> : null}<Filters onSearch={async ()=>{ const res = await fetch('/api/jobs'); setData(await res.json()); }} /><section className="space-y-3"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Results</h2>{loading ? <span>Loading…</span> : <span className="text-sm text-slate-500">{data?data.count:0} jobs</span>}</div><div className="grid gap-4">{data?.results?.map((job:any)=><JobCard key={job.id} job={job} />)}</div></section></div>);
}

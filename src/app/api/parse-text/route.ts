import { NextResponse } from "next/server";
export async function POST(req:any){
  try{
    const { text } = await req.json();
    if(!text) return NextResponse.json({ error: "No text" }, { status: 400 });
    const lower = text.toLowerCase();
    const skills = [];
    const dict = ["python","java","javascript","typescript","aws","react","node","sql","docker","kubernetes","aws","azure"];
    for(const d of dict) if(lower.includes(d)) skills.push(d);
    const yrs = (()=>{ const m = text.match(/(\d{1,2})\+?\s*(years|yrs|year)/i); return m? Number(m[1]) : null; })();
    // try to extract title/company from top lines
    const head = text.slice(0,800).split(/\n/).map(s=>s.trim()).filter(Boolean);
    let title=null, company=null;
    for(const line of head){
      const m = line.match(/(.+)\s+at\s+([A-Z][\w\s&\-]+)/i);
      if(m){ title=m[1].trim(); company=m[2].trim(); break; }
    }
    return NextResponse.json({ profile: { currentCompany: company, currentTitle: title, totalExperienceYears: yrs, skills, rawText: text.slice(0,1000) } });
  }catch(e:any){
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

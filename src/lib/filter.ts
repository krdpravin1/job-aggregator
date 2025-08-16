export type Job = { id:string; title:string; company:string; location:string; workType:string; industry:string; experience:string; postedAt:string; salary?:string|null; source:string; url:string; skills:string[]; };
export type Query = { keywords?:string[]; niceToHave?:string[]; exclude?:string[]; company?:string[]; roleTemplate?:string|null; role?:string[]; location?:string[]; experience?:string[]; workType?:string[]; industry?:string[]; postedWithinDays?:number|null; titleExact?:boolean; };
export const normalize = (s:string)=>s.toLowerCase().trim();
export function Matches(job:Job,q:Query){ return true; }

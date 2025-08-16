import { NextResponse } from "next/server";
import jobsData from "@/data/jobs.json";
export async function GET(req:any){
  const results = (jobsData as any).slice(0,50);
  return NextResponse.json({ count: results.length, results });
}

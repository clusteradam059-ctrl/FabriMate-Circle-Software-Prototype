import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";

export default function NotFound() {
  return <div className="grid min-h-screen place-items-center bg-[#eef2f5] p-6"><div className="max-w-md rounded-3xl border border-[#d9e3e9] bg-white p-10 text-center shadow-sm"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#173956] text-[#e2a33a]"><Wrench className="size-6" /></span><p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-[#1f7181]">Route not found</p><h1 className="mt-2 text-5xl font-bold text-[#10263e]">404</h1><p className="mt-3 text-[#71869a]">That workshop page does not exist. Return to the dashboard to keep working.</p><Link to="/" className="mt-6 inline-flex rounded-xl bg-[#e2a33a] px-5 py-3 text-sm font-bold text-[#10263e] hover:bg-[#c98d2b]">Back to dashboard</Link></div></div>;
}

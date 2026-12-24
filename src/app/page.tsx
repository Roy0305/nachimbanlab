"use client";

import Link from "next/link";
import { ArrowUpRight, Briefcase, Compass, GraduationCap } from "lucide-react";
import { useDemo } from "@/lib/demo-provider";

export default function LandingPage() {
  const { setPreferredTrack } = useDemo();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-100/80 px-4 py-12 sm:px-6">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200/80 bg-white/95 p-7 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.12)] backdrop-blur sm:p-10">
        {/* Brand Mark */}
        <div className="flex items-center justify-center gap-2 text-slate-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Compass className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="text-sm font-bold tracking-tight">나침반랩</span>
        </div>

        {/* One-line Headline */}
        <h1 className="mt-5 text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          어떤 도움이 필요하신가요?
        </h1>

        {/* Two Track Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/career"
            onClick={() => setPreferredTrack("career")}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-50/50 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 transition-colors group-hover:bg-indigo-600 group-hover:text-white group-hover:ring-indigo-600">
                <Briefcase className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
            </div>
            <div className="mt-7">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-indigo-950">
                취준생 · 직장인
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500 group-hover:text-indigo-700/90">
                직무 · 역량 · 커리어 상담
              </p>
            </div>
          </Link>

          <Link
            href="/student"
            onClick={() => setPreferredTrack("student")}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400 hover:bg-teal-50/50 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-600 shadow-sm ring-1 ring-slate-200 transition-colors group-hover:bg-teal-600 group-hover:text-white group-hover:ring-teal-600">
                <GraduationCap className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600" />
            </div>
            <div className="mt-7">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-teal-950">
                학생 · 학부모
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500 group-hover:text-teal-700/90">
                진로 · 전공 · 교육 상담
              </p>
            </div>
          </Link>
        </div>
      </div>

      <p className="mt-6 text-center text-[11px] text-slate-400">
        © 2026 나침반랩 (NachimbanLab)
      </p>
    </div>
  );
}

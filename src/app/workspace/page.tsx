"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Lock,
  Plus,
  Trash2,
} from "lucide-react";
import { useDemo } from "@/lib/demo-provider";
import type { Track } from "@/lib/types";

export default function WorkspacePage() {
  const {
    tier,
    preferredTrack,
    hydrated,
    goals,
    addGoal,
    deleteGoal,
    addTask,
    toggleTask,
    deleteTask,
  } = useDemo();

  const [trackFilter, setTrackFilter] = useState<"all" | Track>("all");
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalTrack, setNewGoalTrack] = useState<Track>(preferredTrack ?? "career");
  const [newGoalDate, setNewGoalDate] = useState("2027-01-31");
  const [taskDrafts, setTaskDrafts] = useState<Record<string, string>>({});

  const fallbackTrack: Track = preferredTrack ?? "career";

  const visibleGoals = useMemo(
    () =>
      goals.filter((g) => (trackFilter === "all" ? true : g.track === trackFilter)),
    [goals, trackFilter]
  );

  const summary = useMemo(() => {
    const totalTasks = goals.reduce((acc, g) => acc + g.tasks.length, 0);
    const doneTasks = goals.reduce(
      (acc, g) => acc + g.tasks.filter((t) => t.isDone).length,
      0
    );
    return {
      totalGoals: goals.length,
      totalTasks,
      doneTasks,
      rate: totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100),
    };
  }, [goals]);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTrack, newGoalTitle, newGoalDate);
    setNewGoalTitle("");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="h-56 animate-pulse rounded-3xl bg-slate-200/70" />
      </div>
    );
  }

  if (tier !== "subscriber") {
    const isGuest = tier === "guest";
    return (
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            구독 회원 전용 공간입니다
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {isGuest
              ? "목표와 실행 체크리스트는 로그인 후 구독 회원만 이용할 수 있습니다."
              : "현재 무료 회원 상태입니다. 목표·실행 체크리스트는 구독 이용 시 열립니다."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={isGuest ? `/auth?mode=signup&from=${fallbackTrack}` : "/pricing"}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {isGuest ? "무료 회원가입 / 로그인" : "요금·구독 안내 보기"}
            </Link>
            <Link
              href={`/${fallbackTrack}/booking`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              1회 체험 진단 예약
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500">구독자 워크스페이스</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            목표 및 실행 체크리스트
          </h1>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {(
            [
              { v: "all", l: "전체" },
              { v: "career", l: "취준생·직장인" },
              { v: "student", l: "학생·학부모" },
            ] as const
          ).map((f) => (
            <button
              key={f.v}
              type="button"
              onClick={() => setTrackFilter(f.v)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                trackFilter === f.v
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {f.l}
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Status Overview */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">진행 목표</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{summary.totalGoals}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">완료한 항목</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {summary.doneTasks}
            <span className="text-sm font-normal text-slate-400">
              {" "}
              / {summary.totalTasks}
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">전체 달성률</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{summary.rate}%</p>
        </div>
      </div>

      {/* Add Goal Form */}
      <form
        onSubmit={handleAddGoal}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <p className="text-xs font-semibold text-slate-700">새 목표 추가</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <select
            value={newGoalTrack}
            onChange={(e) => setNewGoalTrack(e.target.value as Track)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none"
          >
            <option value="career">취준생·직장인</option>
            <option value="student">학생·학부모</option>
          </select>
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="예: 대표 프로젝트 포트폴리오 1장 정리"
            className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-slate-400"
          />
          <input
            type="date"
            value={newGoalDate}
            onChange={(e) => setNewGoalDate(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            추가
          </button>
        </div>
      </form>

      {/* Goals List */}
      <div className="mt-6 space-y-5">
        {visibleGoals.map((goal) => {
          const doneCount = goal.tasks.filter((t) => t.isDone).length;
          const pct =
            goal.tasks.length === 0
              ? 0
              : Math.round((doneCount / goal.tasks.length) * 100);
          const draft = taskDrafts[goal.id] ?? "";

          return (
            <section
              key={goal.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        goal.track === "student"
                          ? "bg-teal-50 text-teal-700"
                          : "bg-indigo-50 text-indigo-700"
                      }`}
                    >
                      {goal.track === "student" ? "학생·학부모" : "취준생·직장인"}
                    </span>
                    {goal.targetDate && (
                      <span className="text-xs text-slate-500">
                        목표일 {goal.targetDate}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">{goal.title}</h2>
                </div>
                <button
                  type="button"
                  aria-label="목표 삭제"
                  onClick={() => deleteGoal(goal.id)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${
                      goal.track === "student" ? "bg-teal-600" : "bg-indigo-600"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {doneCount}/{goal.tasks.length} ({pct}%)
                </span>
              </div>

              <ul className="mt-5 space-y-2">
                {goal.tasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(goal.id, task.id)}
                      className="flex flex-1 items-center gap-2.5 text-left"
                    >
                      {task.isDone ? (
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="h-4.5 w-4.5 shrink-0 text-slate-300" />
                      )}
                      <span
                        className={`text-sm ${
                          task.isDone
                            ? "text-slate-400 line-through"
                            : "text-slate-800"
                        }`}
                      >
                        {task.title}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="항목 삭제"
                      onClick={() => deleteTask(goal.id, task.id)}
                      className="text-xs text-slate-400 hover:text-rose-600"
                    >
                      삭제
                    </button>
                  </li>
                ))}
              </ul>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draft.trim()) return;
                  addTask(goal.id, draft);
                  setTaskDrafts((prev) => ({ ...prev, [goal.id]: "" }));
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) =>
                    setTaskDrafts((prev) => ({ ...prev, [goal.id]: e.target.value }))
                  }
                  placeholder="실행 항목 추가..."
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-slate-400 sm:text-sm"
                />
                <button
                  type="submit"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  항목 추가
                </button>
              </form>
            </section>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Circle,
  FileCheck2,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  CAREER_RESOURCES,
  CONSULTANTS,
  CONSULTING_SCENARIOS,
  STUDENT_RESOURCES,
} from "@/lib/data";
import { useDemo } from "@/lib/demo-provider";
import type { Track } from "@/lib/types";
import { AccessTierBadge } from "./TierBadge";

export function TrackHomeClient({ track }: { track: Track }) {
  const { tier, displayName, goals, toggleTask, bookings, intakeHistory, hydrated } =
    useDemo();

  const isStudent = track === "student";
  const allTrackResources = isStudent ? STUDENT_RESOURCES : CAREER_RESOURCES;
  const openResources = useMemo(
    () => allTrackResources.filter((r) => r.accessTier === "open"),
    [allTrackResources]
  );
  const memberResources = useMemo(
    () => allTrackResources.filter((r) => r.accessTier !== "subscriber"),
    [allTrackResources]
  );
  const consultants = useMemo(
    () => CONSULTANTS.filter((c) => c.track === track),
    [track]
  );
  const scenarios = useMemo(
    () => CONSULTING_SCENARIOS.filter((s) => s.track === track),
    [track]
  );

  const trackGoals = useMemo(
    () => goals.filter((g) => g.track === track),
    [goals, track]
  );
  const upcomingBooking = useMemo(
    () => bookings.find((b) => b.track === track && b.status === "confirmed") ?? null,
    [bookings, track]
  );
  const latestIntake = useMemo(
    () => intakeHistory.find((d) => d.track === track) ?? null,
    [intakeHistory, track]
  );

  const accentText = isStudent ? "text-teal-700" : "text-indigo-700";
  const accentBtn = isStudent
    ? "bg-teal-600 hover:bg-teal-700 text-white"
    : "bg-indigo-600 hover:bg-indigo-500 text-white";
  const accentChip = isStudent
    ? "bg-teal-50 text-teal-700"
    : "bg-indigo-50 text-indigo-700";

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="h-44 animate-pulse rounded-3xl bg-slate-200/70" />
      </div>
    );
  }

  /* ──────────────────────────────────────────────
     1. GUEST (비회원) HOME — strictly public only
     ────────────────────────────────────────────── */
  if (tier === "guest") {
    return (
      <div>
        {isStudent ? (
          <section className="border-b border-teal-100 bg-gradient-to-b from-teal-50/70 to-slate-50">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-200">
                  학생 · 학부모
                </span>
                <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  정답을 서두르기보다,
                  <br />
                  관심과 강점을 차분히 연결해 봅니다
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  학생의 흥미·학습 습관 점검부터 전공 탐색, 활동 기록, 학부모·자녀 대화
                  질문까지 부담 없이 시작할 수 있도록 정리했습니다.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/student/check"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    <CheckSquare className="h-4 w-4" />
                    학습·진로 점검 시작
                  </Link>
                  <Link
                    href="/student/booking"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    <CalendarDays className="h-4 w-4" />
                    1회 체험 진단 예약
                  </Link>
                  <Link
                    href="/auth?mode=signup&from=student"
                    className="px-2 py-2 text-sm font-semibold text-teal-700 underline-offset-4 hover:underline"
                  >
                    무료 회원가입
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-slate-900 text-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/30">
                  취준생 · 직장인
                </span>
                <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  이직과 직무 전환 앞에서
                  <br />
                  내 경험의 근거를 다시 정리합니다
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  취업·이직·직무 전환을 막연히 서두르기보다, 상황에 맞는 분기형 점검으로
                  현재 병목을 짚고 바로 읽는 가이드와 30분 체험 진단으로 우선순위를 잡아보세요.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/career/check"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <CheckSquare className="h-4 w-4" />
                    커리어 점검 시작
                  </Link>
                  <Link
                    href="/career/booking"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <CalendarDays className="h-4 w-4" />
                    1회 체험 진단 예약
                  </Link>
                  <Link
                    href="/auth?mode=signup&from=career"
                    className="px-2 py-2 text-sm font-semibold text-indigo-200 underline-offset-4 hover:underline"
                  >
                    무료 회원가입
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Process Overview */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: CheckSquare,
                title: isStudent ? "1. 학습·진로 점검" : "1. 커리어 점검",
                desc: isStudent
                  ? "응답자·학교급·고민 영역을 따라가면 진단 유형과 맞춤 자료, 상담 질문이 정리됩니다."
                  : "현재 위치와 핵심 병목을 고르면 진단 유형과 맞춤 자료, 상담 질문이 정리됩니다.",
                href: `/${track}/check`,
                cta: latestIntake ? "저장된 결과 보기" : "점검 시작",
              },
              {
                icon: FileCheck2,
                title: "2. 오픈 가이드 바로 열람",
                desc: isStudent
                  ? "중·고·대 시기별 진로·전공 탐색 로드맵을 가입 없이 바로 읽어볼 수 있습니다."
                  : "이직·직무 전환 타이밍 판단 기준 5가지를 가입 없이 바로 읽어볼 수 있습니다.",
                href: `/${track}/resources`,
                cta: "자료실 보기",
              },
              {
                icon: CalendarDays,
                title: "3. 1회 체험 진단 (30분)",
                desc: "혼자 정리하기 막히는 지점만 골라 온라인·대면 방식으로 차분히 논의합니다.",
                href: `/${track}/booking`,
                cta: "일정 확인하기",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentChip}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-4 text-base font-bold text-slate-900">{card.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                  </div>
                  <Link
                    href={card.href}
                    className={`mt-5 inline-flex items-center gap-1 text-xs font-semibold ${accentText}`}
                  >
                    {card.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Open Resources Only */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className={`text-xs font-semibold ${accentText}`}>오픈 자료</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  가입 없이 바로 읽는 입문 가이드
                </h2>
              </div>
              <Link
                href={`/${track}/resources`}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                자료실 보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {openResources.map((res) => (
                <Link
                  key={res.id}
                  href={`/${track}/resources/${res.id}`}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <AccessTierBadge tier={res.accessTier} />
                    <span className="text-xs text-slate-500">{res.category}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:underline">
                    {res.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{res.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <BookOpen className="h-3.5 w-3.5" />
                    {res.readingTimeMin}분 분량 읽기
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Representative Scenarios (NOT fake reviews) */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div>
            <p className={`text-xs font-semibold ${accentText}`}>대표 상담 사례 예시</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              이런 고민을 이런 순서로 함께 정리합니다
            </h2>
            <p className="mt-1.5 text-xs text-slate-500">
              실제 이용자 후기가 아닌, 상담 진행 방식을 이해하기 위한 대표 예시 시나리오입니다.
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {scenarios.map((sc) => (
              <div
                key={sc.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold ${accentChip}`}>
                  <MessageSquare className="h-3 w-3" />
                  {sc.audience}
                </span>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-900">
                  “{sc.situation}”
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-800">접근 방식:</strong> {sc.approach}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-800">정리되는 것:</strong> {sc.takeaway}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Role-based Consultant Team */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500">담당 역할 안내</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                  상담 분야별 전담 영역
                </h2>
              </div>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                요금·등급별 차이 보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {consultants.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${accentChip}`}>
                      <UserRound className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{c.name}</h3>
                      <p className="text-xs text-slate-500">{c.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">{c.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ──────────────────────────────────────────────
     2. FREE MEMBER (무료 회원) HOME — zero subscriber leaks
     ────────────────────────────────────────────── */
  if (tier === "free") {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className={`text-xs font-semibold ${accentText}`}>무료 회원 홈</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            안녕하세요, {displayName}님
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            {latestIntake
              ? latestIntake.summaryText
              : "오픈 자료와 무료 회원 전용 체크리스트·가이드를 바로 열람하고 활용할 수 있습니다."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/${track}/check`}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${accentBtn}`}
            >
              <CheckSquare className="h-4 w-4" />
              {latestIntake
                ? "저장된 점검 결과 보기"
                : isStudent
                  ? "학습·진로 점검"
                  : "커리어 점검"}
            </Link>
            <Link
              href={`/${track}/booking`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <CalendarDays className="h-4 w-4" />
              1회 체험 진단 예약
            </Link>
          </div>
        </header>

        {/* Unlocked Basic Resource Shortcuts (open + member ONLY) */}
        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">열람 가능한 기본 자료</h2>
            <Link
              href={`/${track}/resources`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
            >
              전체 자료실
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {memberResources.map((res) => (
              <Link
                key={res.id}
                href={`/${track}/resources/${res.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <AccessTierBadge tier={res.accessTier} />
                    <span className="text-xs text-slate-500">{res.category}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:underline">
                    {res.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{res.summary}</p>
                </div>
                <span className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${accentText}`}>
                  가이드 열기
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Calm Subscription Info */}
        <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Sparkles className={`h-4.5 w-4.5 ${accentText}`} />
            <h2 className="text-lg font-bold text-slate-900">구독을 더하면 이용할 수 있는 것</h2>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            무료 회원 자료만으로 충분하다면 그대로 이용하셔도 됩니다. 꾸준한 실행 관리가 필요할 때만 참고해 보세요.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <Mail className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} />
              <span>
                <strong className="text-slate-900">맞춤형 진로·직무 정보 안내:</strong> 관심 분야에 맞춘 정보가 이메일·카카오톡으로 안내됩니다.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} />
              <span>목표·실행 체크리스트 관리 공간 이용</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} />
              <span>구독 전용 심화 워크북 열람 및 심층 컨설팅(60분) 예약</span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${accentBtn}`}
            >
              요금 및 등급 비교 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/auth?from=${track}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              내 정보·수신 설정
            </Link>
          </div>
        </section>
      </div>
    );
  }

  /* ──────────────────────────────────────────────
     3. SUBSCRIBER (구독 회원) HOME / WORKSPACE
     ────────────────────────────────────────────── */
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className={`text-xs font-semibold ${accentText}`}>구독 회원 홈</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {displayName}님의 {isStudent ? "학습·진로" : "커리어"} 워크스페이스
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {latestIntake
              ? latestIntake.summaryText
              : "진행 중인 목표와 다가오는 상담, 추천 자료를 한곳에서 바로 확인하세요."}
          </p>
        </div>
        <Link
          href="/workspace"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <LayoutDashboard className="h-4 w-4" />
          전체 워크스페이스 열기
        </Link>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="space-y-4 lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">진행 중인 목표와 체크리스트</h2>
          {trackGoals.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
              아직 등록된 목표가 없습니다.{" "}
              <Link href="/workspace" className="font-semibold underline">
                워크스페이스
              </Link>
              에서 첫 목표를 추가해 보세요.
            </div>
          ) : (
            trackGoals.map((goal) => {
              const done = goal.tasks.filter((t) => t.isDone).length;
              return (
                <div
                  key={goal.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{goal.title}</h3>
                      {goal.targetDate && (
                        <p className="mt-0.5 text-xs text-slate-500">목표일 {goal.targetDate}</p>
                      )}
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                      {done}/{goal.tasks.length} 완료
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {goal.tasks.map((task) => (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => toggleTask(goal.id, task.id)}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left text-sm transition hover:bg-slate-100"
                        >
                          {task.isDone ? (
                            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                          ) : (
                            <Circle className="h-4.5 w-4.5 shrink-0 text-slate-300" />
                          )}
                          <span
                            className={
                              task.isDone ? "text-slate-400 line-through" : "text-slate-800"
                            }
                          >
                            {task.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </section>

        <aside className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">다가오는 상담</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {upcomingBooking ? (
              <div>
                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  예약 확정
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                  {upcomingBooking.topic}
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  {upcomingBooking.date} {upcomingBooking.time}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {upcomingBooking.consultantName} ·{" "}
                  {upcomingBooking.mode === "online" ? "온라인 화상" : "대면 상담"}
                </p>
                <Link
                  href={`/${track}/booking`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:underline"
                >
                  내 예약 관리
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div>
                <p className="text-sm text-slate-600">예정된 상담이 없습니다.</p>
                <Link
                  href={`/${track}/booking`}
                  className={`mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${accentBtn}`}
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  상담 일정 잡기
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-800">맞춤형 정보 안내</p>
            <p className="mt-1">
              구독 회원에게는 관심 분야 정보가 이메일·카카오톡으로 안내됩니다.{" "}
              <Link href={`/auth?from=${track}`} className="font-semibold underline">
                수신 설정 변경
              </Link>
            </p>
          </div>
        </aside>
      </div>

      {/* Recommended Resources */}
      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900">추천 자료</h2>
          <Link
            href={`/${track}/resources`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
          >
            자료실 전체 보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {allTrackResources.slice(0, 4).map((res) => (
            <Link
              key={res.id}
              href={`/${track}/resources/${res.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <AccessTierBadge tier={res.accessTier} />
                  <span className="text-xs text-slate-500">{res.category}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:underline">
                  {res.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{res.summary}</p>
              </div>
              <span className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${accentText}`}>
                열어보기
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

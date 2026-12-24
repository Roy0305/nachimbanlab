"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MessageSquare,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  ALL_RESOURCES,
  buildIntakeResult,
  getIntakeNotePrompt,
  getIntakeQuestions,
  STUDENT_PARENT_ROLE,
} from "@/lib/data";
import { useDemo } from "@/lib/demo-provider";
import { fetchEnginePreview, type EnginePreview } from "@/lib/career-engine";
import type { IntakeAnswers, Track, UserTier } from "@/lib/types";
import { AccessTierBadge } from "./TierBadge";

function isResourceVisibleForTier(
  accessTier: "open" | "member" | "subscriber",
  userTier: UserTier
) {
  if (accessTier === "open") return true;
  if (accessTier === "member") return userTier === "free" || userTier === "subscriber";
  return userTier === "subscriber";
}

export function DiagnosticClient({ track }: { track: Track }) {
  const { tier, hydrated, intakeHistory, saveIntakeResult } = useDemo();

  const savedResult = useMemo(
    () => intakeHistory.find((item) => item.track === track) ?? null,
    [intakeHistory, track]
  );

  const [retaking, setRetaking] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<IntakeAnswers>({
    stage: "",
    childStage: "",
    field: "",
    blocker: "",
    preparation: "",
    note: "",
  });

  const questions = useMemo(
    () => getIntakeQuestions(track, answers),
    [track, answers]
  );
  const totalSteps = questions.length + 1; // +1 for optional free memo step
  const noteStepIndex = questions.length;

  const notePrompt = useMemo(
    () => getIntakeNotePrompt(track, answers.stage, answers.childStage),
    [track, answers.stage, answers.childStage]
  );

  const isStudent = track === "student";
  const accentBg = isStudent
    ? "bg-teal-600 hover:bg-teal-700"
    : "bg-indigo-600 hover:bg-indigo-700";
  const accentSoft = isStudent
    ? "bg-teal-50 text-teal-800 border-teal-200"
    : "bg-indigo-50 text-indigo-800 border-indigo-200";
  const accentBar = isStudent ? "bg-teal-600" : "bg-indigo-600";
  const accentText = isStudent ? "text-teal-700" : "text-indigo-700";

  const showSaved = hydrated && savedResult && !retaking;
  const [enginePreview, setEnginePreview] = useState<EnginePreview | null>(null);
  useEffect(() => {
    if (!showSaved || tier === "guest") return;
    let cancelled = false;
    fetchEnginePreview(track, tier).then((r) => {
      if (!cancelled) setEnginePreview(r);
    });
    return () => { cancelled = true; };
  }, [showSaved, tier, track]);

  const recommendedResources = useMemo(() => {
    if (!savedResult) return [];
    const byId = savedResult.recommendedResourceIds
      .map((id) => ALL_RESOURCES.find((r) => r.id === id))
      .filter((r): r is NonNullable<typeof r> => Boolean(r))
      .filter((r) => isResourceVisibleForTier(r.accessTier, tier));

    if (byId.length > 0) return byId;

    return ALL_RESOURCES.filter(
      (r) => r.track === track && r.accessTier === "open"
    );
  }, [savedResult, tier, track]);

  const handleSelectOption = (
    questionId: "stage" | "childStage" | "field" | "blocker" | "preparation",
    value: string
  ) => {
    let nextTotalSteps = totalSteps;
    setAnswers((prev) => {
      if (questionId === "stage" && prev.stage !== value) {
        const next: IntakeAnswers = {
          stage: value,
          childStage: "",
          field: "",
          blocker: "",
          preparation: "",
          note: "",
        };
        nextTotalSteps = getIntakeQuestions(track, next).length + 1;
        return next;
      }
      if (questionId === "childStage" && prev.childStage !== value) {
        return {
          ...prev,
          childStage: value,
          field: "",
          blocker: "",
          preparation: "",
          note: "",
        };
      }
      if (questionId === "field" && prev.field !== value) {
        return {
          ...prev,
          field: value,
          blocker: "",
          preparation: "",
          note: "",
        };
      }
      if (questionId === "blocker" && prev.blocker !== value) {
        return {
          ...prev,
          blocker: value,
          preparation: "",
          note: "",
        };
      }
      return { ...prev, [questionId]: value };
    });
    setTimeout(() => setStep((s) => Math.min(nextTotalSteps - 1, s + 1)), 140);
  };

  const handleSubmitIntake = (e: React.FormEvent) => {
    e.preventDefault();
    const res = buildIntakeResult(track, answers);
    saveIntakeResult(res);
    setRetaking(false);
    setStep(0);
  };

  const handleStartRetake = () => {
    if (savedResult) {
      setAnswers({
        childStage: "",
        ...savedResult.answers,
      });
    }
    setStep(0);
    setRetaking(true);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  const savedIsParent = savedResult?.answers.stage === STUDENT_PARENT_ROLE;
  const activeQuestion = step < questions.length ? questions[step] : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${accentSoft}`}
        >
          <ClipboardList className="h-3.5 w-3.5" />
          {isStudent ? "학습·진로 점검" : "커리어 점검"}
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {showSaved
            ? "점검 결과 요약"
            : isStudent
              ? "상황에 맞게 이어지는 학습·진로 점검"
              : "상황에 맞게 이어지는 커리어 점검"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {showSaved
            ? "저장된 최근 점검 결과입니다. 상황이 달라졌다면 다시 점검할 수 있습니다."
            : "앞선 선택에 따라 다음 질문이 달라집니다. 지금 상황에 가장 가까운 답을 골라 주세요."}
        </p>
      </div>

      {showSaved && savedResult ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className={`text-xs font-semibold ${accentText}`}>진단 유형 · 핵심 결론</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  {savedResult.archetype}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleStartRetake}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                다시 점검하기
              </button>
            </div>

            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {savedResult.coreDiagnosis}
            </p>

            {/* Immediate Action */}
            <div className={`mt-6 rounded-xl border p-5 ${accentSoft}`}>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold opacity-80">
                    가장 먼저 해볼 1가지 행동
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-900">
                    {savedResult.lightSuggestion}
                  </p>
                </div>
              </div>
            </div>

            {/* Selected Path Summary */}
            <div className="mt-6 grid gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-2">
              {[
                {
                  label: isStudent
                    ? savedIsParent
                      ? "응답자"
                      : "학년·구분"
                    : "현재 위치",
                  val: savedResult.answers.stage,
                },
                ...(savedIsParent && savedResult.answers.childStage
                  ? [{ label: "자녀 학교급", val: savedResult.answers.childStage }]
                  : []),
                {
                  label: isStudent
                    ? savedIsParent
                      ? "자녀의 주요 고민 영역"
                      : "핵심 고민 영역"
                    : "핵심 병목",
                  val: savedResult.answers.field,
                },
                {
                  label: isStudent
                    ? savedIsParent
                      ? "다가오는 기점"
                      : "시급도·기점"
                    : "시급도·목표 시점",
                  val: savedResult.answers.blocker,
                },
                {
                  label: isStudent
                    ? savedIsParent
                      ? "가정 내 시도·준비"
                      : "현재 준비 상태"
                    : "시도·준비 수준",
                  val: savedResult.answers.preparation,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3"
                >
                  <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-sm">
                    {item.val}
                  </p>
                </div>
              ))}
            </div>

            {savedResult.answers.note && (
              <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3">
                <p className="text-[11px] font-medium text-slate-500">남긴 메모</p>
                <p className="mt-0.5 text-sm text-slate-800">{savedResult.answers.note}</p>
              </div>
            )}
          </div>

          {enginePreview && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-base font-bold text-slate-900">커리어 엔진 분석 미리보기</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 px-4 py-3">
                  <p className="text-[11px] font-medium text-slate-500">준비도</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">{enginePreview.readinessPercent != null ? `${enginePreview.readinessPercent}%` : "-"}</p>
                </div>
                <div className="rounded-xl bg-slate-50 px-4 py-3">
                  <p className="text-[11px] font-medium text-slate-500">1순위 갭</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">{enginePreview.topGap ?? "-"}</p>
                </div>
                <div className="rounded-xl bg-slate-50 px-4 py-3">
                  <p className="text-[11px] font-medium text-slate-500">우대 공략 1순위</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">{enginePreview.topPreferred ?? "-"}</p>
                </div>
              </div>
            </div>
          )}

          {/* 2 Core Questions for Consultation */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center gap-2">
              <MessageSquare className={`h-4.5 w-4.5 ${accentText}`} />
              <h2 className="text-base font-bold text-slate-900">
                상담할 때 먼저 꺼내보면 좋은 핵심 질문 2가지
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {savedResult.consultingQuestions.map((q, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-4 py-3"
                >
                  <span className={`text-xs font-bold ${accentText}`}>Q{idx + 1}</span>
                  <span className="leading-relaxed">{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Resources strictly filtered to user's tier */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">다음 단계 맞춤 가이드</h2>
              <Link
                href={`/${track}/resources`}
                className={`inline-flex items-center gap-1 text-xs font-semibold ${accentText}`}
              >
                자료실 보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {recommendedResources.map((res) => (
                <Link
                  key={res.id}
                  href={`/${track}/resources/${res.id}`}
                  className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-slate-300 hover:bg-white"
                >
                  <div className="flex items-center gap-2">
                    <AccessTierBadge tier={res.accessTier} />
                    <span className="text-[11px] text-slate-500">{res.category}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 group-hover:underline">
                    {res.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{res.readingTimeMin}분 분량</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Booking CTA with auto-filled memo */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                점검 결과를 바탕으로 1:1 상담을 예약해 보세요
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                예약 화면으로 이동하면 진단 유형과 핵심 질문이 사전 메모에 자동으로 담깁니다.
              </p>
            </div>
            <Link
              href={`/${track}/booking`}
              className={`mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition sm:mt-0 ${accentBg}`}
            >
              <CalendarDays className="h-4 w-4" />
              상담 예약으로 이동
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>
                질문 {Math.min(step + 1, totalSteps)} / {totalSteps}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
                {activeQuestion ? activeQuestion.label : `${totalSteps}. 선택 메모`}
              </span>
            </div>

            <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-300 ${accentBar}`}
                style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              />
            </div>

            {activeQuestion ? (
              <>
                <h2 className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                  {activeQuestion.prompt}
                </h2>
                <div className="mt-6 space-y-3">
                  {activeQuestion.options.map((opt) => {
                    const qId = activeQuestion.id;
                    const selected = (answers[qId] ?? "") === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(qId, opt)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm transition sm:text-base ${
                          selected
                            ? isStudent
                              ? "border-teal-600 bg-teal-50/70 font-semibold text-teal-950"
                              : "border-indigo-600 bg-indigo-50/70 font-semibold text-indigo-950"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt}</span>
                        <span
                          className={`ml-3 h-4 w-4 shrink-0 rounded-full border ${
                            selected
                              ? isStudent
                                ? "border-teal-600 bg-teal-600"
                                : "border-indigo-600 bg-indigo-600"
                              : "border-slate-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    이전 문항
                  </button>
                  {savedResult && (
                    <button
                      type="button"
                      onClick={() => setRetaking(false)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-800"
                    >
                      저장된 결과로 돌아가기
                    </button>
                  )}
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmitIntake} className="space-y-5">
                <div>
                  <h2 className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                    {notePrompt.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-500">
                    비워두고 바로 결과를 확인하셔도 됩니다.
                  </p>
                  <textarea
                    rows={3}
                    value={answers.note}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, note: e.target.value }))}
                    placeholder={notePrompt.placeholder}
                    className="mt-4 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-slate-400"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(Math.max(0, noteStepIndex - 1))}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    이전 문항
                  </button>
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${accentBg}`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    점검 결과 보기
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Result Preview Card on Step 0 */}
          {step === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <Sparkles className={`h-4 w-4 ${accentText}`} />
                <span>점검을 마치면 이런 결과를 바로 받아봅니다</span>
              </div>
              <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="font-semibold text-slate-800">1. 진단 유형명 & 핵심 진단</p>
                  <p className="mt-1 leading-relaxed text-slate-500">
                    {isStudent
                      ? "예: 전공·진로 탐색형 고등학생 / 습관 점검형 학부모 — 시급도와 준비 상태까지 반영한 2줄 요약"
                      : "예: 후보 압축형 전환 준비자 — 현재 병목과 목표 시점에 맞춘 핵심 진단 2줄"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="font-semibold text-slate-800">2. 가장 먼저 해볼 1가지 행동</p>
                  <p className="mt-1 leading-relaxed text-slate-500">
                    무리한 계획 대신 오늘·이번 주 안에 바로 해볼 수 있는 현실적인 행동 한 가지
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="font-semibold text-slate-800">3. 상담 시 꺼낼 핵심 질문 2개</p>
                  <p className="mt-1 leading-relaxed text-slate-500">
                    예약 화면으로 이동하면 사전 메모에 자동으로 담겨 상담이 바로 이어집니다.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="font-semibold text-slate-800">4. 지금 바로 볼 맞춤 가이드</p>
                  <p className="mt-1 leading-relaxed text-slate-500">
                    선택한 고민과 회원 등급에 맞는 가이드만 추려 바로 연결해 드립니다.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

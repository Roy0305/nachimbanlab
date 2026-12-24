"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Video,
  XCircle,
} from "lucide-react";
import { generateUpcomingSlots, SITE_CONFIG } from "@/lib/data";
import { useDemo } from "@/lib/demo-provider";
import type { SessionMode, SessionType, Track } from "@/lib/types";

const TOPICS: Record<Track, string[]> = {
  career: [
    "직무 방향·전환 고민 정리",
    "이력서·포트폴리오 피드백",
    "AI 시대 업무·학습 전략",
    "면접·경력기술서 구조 점검",
  ],
  student: [
    "흥미·강점 및 진로 탐색",
    "전공·과목 선택 방향 상담",
    "자기주도 학습·기록 습관 점검",
    "학부모·자녀 진로 대화 코칭",
  ],
};

export function BookingClient({ track }: { track: Track }) {
  const isStudent = track === "student";
  const { tier, bookings, createBooking, cancelBooking, intakeHistory, hydrated } =
    useDemo();

  const canBookDeepConsulting = tier === "subscriber";

  const savedIntake = useMemo(
    () => intakeHistory.find((item) => item.track === track) ?? null,
    [intakeHistory, track]
  );

  const [tab, setTab] = useState<"new" | "manage">("new");
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [sessionType, setSessionType] = useState<SessionType>("trial_30");
  const [topic, setTopic] = useState(TOPICS[track][0]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");
  const [mode, setMode] = useState<SessionMode>("online");
  const [notes, setNotes] = useState("");
  const [prefilledFromIntake, setPrefilledFromIntake] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  // Force trial_30 whenever the user is NOT a subscriber
  useEffect(() => {
    if (!canBookDeepConsulting && sessionType === "consulting_60") {
      setSessionType("trial_30");
    }
  }, [canBookDeepConsulting, sessionType]);

  // Auto-prepopulate booking topic & memo from saved intake
  useEffect(() => {
    if (!hydrated || !savedIntake || prefilledFromIntake) return;
    setNotes((prev) => (prev.trim() ? prev : savedIntake.bookingMemo));
    if (TOPICS[track].includes(savedIntake.bookingTopicHint)) {
      setTopic(savedIntake.bookingTopicHint);
    }
    setPrefilledFromIntake(true);
  }, [hydrated, savedIntake, prefilledFromIntake, track]);

  const allSlots = useMemo(() => generateUpcomingSlots(), []);
  const trackSlots = useMemo(
    () => allSlots.filter((s) => s.track === track),
    [allSlots, track]
  );

  const uniqueDates = useMemo(
    () => Array.from(new Set(trackSlots.map((s) => s.date))),
    [trackSlots]
  );
  const [selectedDate, setSelectedDate] = useState(uniqueDates[0] ?? "");

  const dateSlots = useMemo(
    () => trackSlots.filter((s) => s.date === selectedDate),
    [trackSlots, selectedDate]
  );

  const selectedSlot = trackSlots.find((s) => s.id === selectedSlotId) ?? null;

  const myTrackBookings = useMemo(
    () => bookings.filter((b) => b.track === track),
    [bookings, track]
  );

  const accentBg = isStudent ? "bg-teal-600 hover:bg-teal-700" : "bg-indigo-600 hover:bg-indigo-700";
  const accentText = isStudent ? "text-teal-700" : "text-indigo-700";
  const accentRing = isStudent
    ? "border-teal-600 bg-teal-50/70"
    : "border-indigo-600 bg-indigo-50/70";

  const handleConfirm = () => {
    setErrorMsg(null);
    if (!selectedSlot) {
      setErrorMsg("날짜와 시간을 먼저 선택해 주세요.");
      return;
    }
    if (sessionType === "consulting_60" && !canBookDeepConsulting) {
      setErrorMsg("심층 컨설팅은 구독 회원만 예약할 수 있습니다.");
      return;
    }

    const res = createBooking({
      track,
      sessionType: canBookDeepConsulting ? sessionType : "trial_30",
      topic,
      mode,
      date: selectedSlot.date,
      time: selectedSlot.time,
      consultantName: selectedSlot.consultantName,
      notes: notes.trim(),
    });

    if (!res.ok) {
      setErrorMsg(res.error ?? "예약 생성에 실패했습니다.");
      return;
    }

    setSuccessId(res.booking?.id ?? "done");
    setTab("manage");
    setStep(1);
    setSelectedSlotId("");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`text-xs font-semibold ${accentText}`}>
            {isStudent ? "학생·학부모 상담 예약" : "취준생·직장인 상담 예약"}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            상담 예약 및 내 예약 관리
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            유형별 비용 및 취소 기준은{" "}
            <Link href="/pricing" className="font-medium text-slate-800 underline">
              요금 안내
            </Link>
            와{" "}
            <Link href="/legal/refund" className="font-medium text-slate-800 underline">
              환불·취소 규정
            </Link>
            에서 확인하실 수 있습니다.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setTab("new");
              setSuccessId(null);
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === "new" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            새 예약 신청
          </button>
          <button
            type="button"
            onClick={() => setTab("manage")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === "manage" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            내 예약 관리 ({myTrackBookings.filter((b) => b.status === "confirmed").length})
          </button>
        </div>
      </div>

      {tab === "new" ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* 3-Step Indicator */}
          <div className="mb-8 grid grid-cols-3 gap-2 border-b border-slate-100 pb-5 text-xs font-semibold">
            {[
              { n: 1, label: "① 유형·주제" },
              { n: 2, label: "② 날짜·시간·방식" },
              { n: 3, label: "③ 확인" },
            ].map((s) => (
              <button
                key={s.n}
                type="button"
                onClick={() => {
                  if (s.n < step) setStep(s.n as 1 | 2 | 3);
                }}
                className={`rounded-lg px-2 py-2 text-center transition ${
                  step === s.n
                    ? isStudent
                      ? "bg-teal-50 text-teal-800"
                      : "bg-indigo-50 text-indigo-800"
                    : step > s.n
                      ? "text-slate-700"
                      : "text-slate-400"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {savedIntake && step === 1 && (
            <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-900">
              저장된 사전 점검 요약이 있어 추천 주제와 사전 메모를 자동으로 채워 두었습니다.
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-bold text-slate-900">상담 유형 선택</h2>

                <div className={`mt-3 grid gap-3 ${tier === "guest" ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}>
                  <button
                    type="button"
                    onClick={() => setSessionType("trial_30")}
                    className={`rounded-xl border p-4 text-left transition ${
                      sessionType === "trial_30"
                        ? accentRing
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-900">1회 체험 진단 (30분)</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      현재 고민의 핵심을 정리하고, 혼자 이어갈 수 있는 우선순위를 가볍게 점검합니다.
                    </p>
                  </button>

                  {tier === "subscriber" && (
                    <button
                      type="button"
                      onClick={() => setSessionType("consulting_60")}
                      className={`rounded-xl border p-4 text-left transition ${
                        sessionType === "consulting_60"
                          ? accentRing
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-900">심층 컨설팅 (60분)</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {isStudent
                          ? "탐구·활동 기록과 학습 계획을 바탕으로 구체적인 방향을 논의합니다."
                          : "문서·포트폴리오를 바탕으로 구체적인 개선 방향을 논의합니다."}
                      </p>
                    </button>
                  )}

                  {tier === "free" && (
                    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-left opacity-90">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600">
                          <Lock className="h-3.5 w-3.5" />
                          심층 컨설팅 (60분) · 구독 전용
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          정규 1:1 대면·온라인 심층 컨설팅은 구독 회원만 예약할 수 있습니다.
                        </p>
                      </div>
                      <Link
                        href="/pricing"
                        className="mt-2.5 w-fit text-xs font-semibold text-slate-700 underline underline-offset-2 hover:text-slate-900"
                      >
                        요금·구독 안내 보기
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">상담 주제</h2>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {TOPICS[track].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                        topic === t
                          ? `${accentRing} font-semibold text-slate-900`
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${accentBg}`}
                >
                  다음: 날짜·시간 선택
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-bold text-slate-900">날짜 선택</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {uniqueDates.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setSelectedDate(d);
                        setSelectedSlotId("");
                      }}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        selectedDate === d
                          ? `${accentRing} text-slate-900`
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">시간·담당 선택</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {dateSlots.map((slot) => {
                    const isBooked = bookings.some(
                      (b) =>
                        b.status === "confirmed" &&
                        b.date === slot.date &&
                        b.time === slot.time &&
                        b.consultantName === slot.consultantName
                    );
                    const selected = selectedSlotId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isBooked}
                        onClick={() => {
                          setSelectedSlotId(slot.id);
                          if (!slot.modes.includes(mode)) {
                            setMode(slot.modes[0]);
                          }
                        }}
                        className={`rounded-xl border p-3.5 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${
                          selected
                            ? accentRing
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
                          <Clock className="h-3.5 w-3.5 text-slate-500" />
                          {slot.time}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">{slot.consultantName}</p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {isBooked
                            ? "이미 예약됨"
                            : slot.modes.includes("offline")
                              ? "온라인·대면 가능"
                              : "온라인 전용"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">진행 방식</h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setMode("online")}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      mode === "online" ? accentRing : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <Video className="h-4 w-4" />
                    온라인 화상
                  </button>
                  <button
                    type="button"
                    disabled={selectedSlot ? !selectedSlot.modes.includes("offline") : false}
                    onClick={() => setMode("offline")}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      mode === "offline" ? accentRing : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                    대면 상담
                  </button>
                </div>

                {mode === "offline" && (
                  <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
                    <strong className="text-slate-800">대면 장소 안내:</strong>{" "}
                    {SITE_CONFIG.offlineLocation}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  이전
                </button>
                <button
                  type="button"
                  disabled={!selectedSlot}
                  onClick={() => setStep(3)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition disabled:opacity-40 ${accentBg}`}
                >
                  다음: 예약 확인
                </button>
              </div>
            </div>
          )}

          {step === 3 && selectedSlot && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm">
                <h2 className="font-bold text-slate-900">예약 내용 확인</h2>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">유형</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {sessionType === "consulting_60" && canBookDeepConsulting
                        ? "심층 컨설팅 (60분)"
                        : "1회 체험 진단 (30분)"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">주제</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">{topic}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">일시</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {selectedSlot.date} {selectedSlot.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">방식 / 담당</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {mode === "online" ? "온라인 화상" : "대면 상담"} ·{" "}
                      {selectedSlot.consultantName}
                    </dd>
                  </div>
                </dl>
                {mode === "offline" && (
                  <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">
                    <strong className="text-slate-800">대면 장소 안내:</strong>{" "}
                    {SITE_CONFIG.offlineLocation}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900">
                  사전 메모 {savedIntake ? "(사전 점검 내용 자동 입력됨)" : "(선택)"}
                </label>
                <textarea
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="현재 고민 중인 상황이나 미리 공유하고 싶은 내용을 간단히 적어주세요."
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 outline-none focus:border-slate-400"
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <p className="text-xs leading-relaxed text-slate-500">
                예약 확정 후 변경·취소 기준은{" "}
                <Link href="/legal/refund" className="underline">
                  환불·취소 규정
                </Link>
                을 따릅니다.
              </p>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  이전
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className={`rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition ${accentBg}`}
                >
                  예약 확정하기
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {successId && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
              예약이 저장되었습니다. 아래 목록에서 내용을 확인하거나 취소할 수 있습니다.
            </div>
          )}

          {myTrackBookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <CalendarDays className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-700">아직 등록된 예약이 없습니다.</p>
              <button
                type="button"
                onClick={() => setTab("new")}
                className={`mt-4 rounded-xl px-4 py-2 text-xs font-semibold text-white ${accentBg}`}
              >
                첫 상담 예약하러 가기
              </button>
            </div>
          ) : (
            myTrackBookings.map((bk) => (
              <div
                key={bk.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        bk.status === "confirmed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {bk.status === "confirmed" ? "예약 확정" : "취소됨"}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {bk.sessionType === "trial_30" ? "1회 체험 진단(30분)" : "심층 컨설팅(60분)"}
                    </span>
                    <span className="text-xs text-slate-400">
                      {bk.mode === "online" ? "온라인" : "대면"}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{bk.topic}</h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {bk.date} {bk.time} · {bk.consultantName}
                  </p>
                  {bk.notes && (
                    <p className="mt-2 whitespace-pre-line rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
                      {bk.notes}
                    </p>
                  )}
                </div>

                {bk.status === "confirmed" && (
                  <div className="flex shrink-0 items-center gap-2">
                    {confirmCancelId === bk.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            cancelBooking(bk.id);
                            setConfirmCancelId(null);
                          }}
                          className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                        >
                          취소 확정
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(null)}
                          className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          유지
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(bk.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        예약 취소
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bell,
  CheckCircle2,
  KeyRound,
  LogOut,
  RotateCcw,
} from "lucide-react";
import { useDemo } from "@/lib/demo-provider";
import type { Track, UserTier } from "@/lib/types";

const SHOW_DEV_SWITCHER = process.env.NEXT_PUBLIC_SHOW_DEV_SWITCHER === "true";

function AuthPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");
  const fromParam = searchParams.get("from");
  const returnTrack: Track | null =
    fromParam === "career" || fromParam === "student" ? fromParam : null;

  const {
    tier,
    setTier,
    displayName,
    email,
    consent,
    updateProfile,
    updateConsent,
    resetDemo,
    hydrated,
  } = useDemo();

  const [authTab, setAuthTab] = useState<"login" | "signup">(
    modeParam === "signup" ? "signup" : "login"
  );
  const [formEmail, setFormEmail] = useState(email);
  const [formPassword, setFormPassword] = useState("");
  const [formName, setFormName] = useState(displayName);

  // Signup consent state
  const [reqTerms, setReqTerms] = useState(consent.requiredTermsAccepted);
  const [optIn, setOptIn] = useState(consent.marketingOptIn);
  const [chEmail, setChEmail] = useState(consent.channelEmail);
  const [chKakao, setChKakao] = useState(consent.channelKakao);
  const [phone, setPhone] = useState(consent.phone);

  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sync tab when navigating between /auth and /auth?mode=signup
  useEffect(() => {
    if (modeParam === "signup") {
      setAuthTab("signup");
    } else if (modeParam === "login") {
      setAuthTab("login");
    }
  }, [modeParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setMessage(null);

    if (authTab === "signup" && !reqTerms) {
      setErrorMsg("필수 약관 및 개인정보 처리 안내에 동의해 주세요.");
      return;
    }

    updateProfile(formName.trim() || "회원", formEmail.trim() || email);

    if (authTab === "signup") {
      updateConsent({
        requiredTermsAccepted: reqTerms,
        marketingOptIn: optIn,
        channelEmail: optIn ? chEmail : false,
        channelKakao: optIn ? chKakao : false,
        phone: phone.trim(),
      });
    }

    if (tier === "guest") {
      setTier("free");
    }

    if (returnTrack) {
      router.push(`/${returnTrack}`);
      return;
    }

    setMessage(
      authTab === "signup"
        ? "회원가입이 완료되었습니다. 아래 수신 설정에서 알림 여부를 언제든 바꿀 수 있습니다."
        : "로그인되었습니다. 이제 회원 전용 홈과 자료를 이용할 수 있습니다."
    );
  };

  const handleLogout = () => {
    setTier("guest");
    setMessage("로그아웃되었습니다.");
    router.refresh();
  };

  const tierOptions: { value: UserTier; label: string }[] = [
    { value: "guest", label: "비회원" },
    { value: "free", label: "무료 회원" },
    { value: "subscriber", label: "구독 회원" },
  ];

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-slate-800" />
            <h1 className="text-lg font-bold text-slate-900">
              {authTab === "login" ? "로그인" : "무료 회원가입"}
            </h1>
          </div>
          {hydrated && tier !== "guest" && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              로그아웃
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAuthTab("login");
              setErrorMsg(null);
            }}
            className={`rounded-lg py-2 transition ${
              authTab === "login" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            로그인
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab("signup");
              setErrorMsg(null);
            }}
            className={`rounded-lg py-2 transition ${
              authTab === "signup" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {authTab === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-slate-700">이름 / 닉네임</label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="표시될 이름을 입력해 주세요"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-slate-400"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700">이메일</label>
            <input
              type="email"
              required
              value={formEmail}
              onChange={(e) => setFormEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">비밀번호</label>
            <input
              type="password"
              value={formPassword}
              onChange={(e) => setFormPassword(e.target.value)}
              placeholder="비밀번호를 입력해 주세요"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-slate-400"
            />
          </div>

          {authTab === "signup" && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={reqTerms}
                  onChange={(e) => setReqTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
                />
                <span className="leading-relaxed text-slate-700">
                  <strong className="text-slate-900">[필수]</strong>{" "}
                  <Link href="/legal/terms" className="underline underline-offset-2 hover:text-slate-900">
                    서비스 이용약관
                  </Link>{" "}
                  및{" "}
                  <Link href="/legal/privacy" className="underline underline-offset-2 hover:text-slate-900">
                    개인정보처리방침
                  </Link>
                  에 동의합니다.
                </span>
              </label>

              <div className="border-t border-slate-200 pt-3">
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={optIn}
                    onChange={(e) => setOptIn(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
                  />
                  <span className="leading-relaxed text-slate-700">
                    <strong className="text-slate-900">[선택]</strong> 맞춤형 진로·직무 정보 수신 동의 — 이메일 · 카카오톡
                  </span>
                </label>

                {optIn && (
                  <div className="mt-3 space-y-2.5 pl-6">
                    <div className="flex flex-wrap gap-4">
                      <label className="flex cursor-pointer items-center gap-1.5 text-slate-700">
                        <input
                          type="checkbox"
                          checked={chEmail}
                          onChange={(e) => setChEmail(e.target.checked)}
                          className="h-3.5 w-3.5 rounded border-slate-300"
                        />
                        이메일
                      </label>
                      <label className="flex cursor-pointer items-center gap-1.5 text-slate-700">
                        <input
                          type="checkbox"
                          checked={chKakao}
                          onChange={(e) => setChKakao(e.target.checked)}
                          className="h-3.5 w-3.5 rounded border-slate-300"
                        />
                        카카오톡
                      </label>
                    </div>
                    {chKakao && (
                      <div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="휴대전화 번호 (선택, 예: 010-1234-5678)"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-slate-400"
                        />
                      </div>
                    )}
                    <p className="text-[11px] leading-relaxed text-slate-500">
                      동의는 내 정보·수신 설정에서 언제든 철회할 수 있습니다.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {errorMsg && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {authTab === "login" ? "로그인" : "무료 회원가입"}
          </button>
        </form>

        {message && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {returnTrack && (
          <p className="mt-4 text-center text-xs text-slate-500">
            <Link href={`/${returnTrack}`} className="font-medium text-slate-700 underline">
              {returnTrack === "student" ? "학생·학부모 홈으로 돌아가기" : "취준생·직장인 홈으로 돌아가기"}
            </Link>
          </p>
        )}
      </section>

      {hydrated && tier !== "guest" && (
        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Bell className="h-4.5 w-4.5 text-slate-800" />
            <h2 className="text-sm font-bold text-slate-900">내 정보·수신 설정</h2>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            맞춤형 진로·직무 정보 안내(이메일·카카오톡) 수신 여부를 언제든 변경할 수 있습니다.
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="font-medium text-slate-800">이메일 수신</span>
              <input
                type="checkbox"
                checked={consent.marketingOptIn && consent.channelEmail}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateConsent({
                    channelEmail: checked,
                    marketingOptIn: checked || consent.channelKakao,
                  });
                }}
                className="h-4 w-4 rounded border-slate-300 text-slate-900"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="font-medium text-slate-800">카카오톡 수신</span>
              <input
                type="checkbox"
                checked={consent.marketingOptIn && consent.channelKakao}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateConsent({
                    channelKakao: checked,
                    marketingOptIn: checked || consent.channelEmail,
                  });
                }}
                className="h-4 w-4 rounded border-slate-300 text-slate-900"
              />
            </label>

            <div>
              <label className="block text-[11px] font-medium text-slate-500">
                카카오톡 안내용 휴대전화 번호 (선택)
              </label>
              <input
                type="tel"
                value={consent.phone}
                onChange={(e) => updateConsent({ phone: e.target.value })}
                placeholder="010-1234-5678"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-slate-400"
              />
            </div>

            <p className="text-[11px] text-slate-400">
              {consent.marketingOptIn
                ? `수신 동의 활성화됨${consent.consentedAt ? ` (${consent.consentedAt.slice(0, 10)})` : ""}`
                : "현재 수신 미동의 상태입니다."}
            </p>
          </div>
        </section>
      )}

      {/* Hidden unless NEXT_PUBLIC_SHOW_DEV_SWITCHER === "true" */}
      {SHOW_DEV_SWITCHER && (
        <details className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-xs text-slate-600">
          <summary className="cursor-pointer select-none font-semibold text-slate-500 hover:text-slate-800">
            계정 등급 전환
          </summary>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {tierOptions.map((opt) => {
              const active = hydrated && tier === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setTier(opt.value);
                    setMessage(`현재 등급이 '${opt.label}'(으)로 변경되었습니다.`);
                  }}
                  className={`rounded-xl border px-2 py-2 text-center font-semibold transition ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between pt-1">
            <div className="flex gap-3">
              <Link href="/career" className="font-medium text-indigo-700 hover:underline">
                /career
              </Link>
              <Link href="/student" className="font-medium text-teal-700 hover:underline">
                /student
              </Link>
              <Link href="/workspace" className="font-medium text-slate-700 hover:underline">
                /workspace
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDemo();
                setMessage("저장된 데이터를 초기화했습니다.");
              }}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="h-3 w-3" />
              초기화
            </button>
          </div>
        </details>
      )}
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
          <div className="h-80 animate-pulse rounded-3xl bg-slate-200/70" />
        </div>
      }
    >
      <AuthPageInner />
    </Suspense>
  );
}

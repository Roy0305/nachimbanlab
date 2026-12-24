"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useDemo } from "@/lib/demo-provider";

export function Footer() {
  const pathname = usePathname();
  const { tier, hydrated } = useDemo();

  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="border-t border-slate-200 bg-white pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Compass className="h-4 w-4" />
              </span>
              <span>
                {SITE_CONFIG.brandName} ({SITE_CONFIG.brandEn})
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              AI 시대의 진로·직무·학습 고민을 과장 없이 구조화해 함께 점검하는
              진로·교육 컨설팅 플랫폼입니다.
            </p>
            <div className="mt-3 space-y-0.5 text-xs text-slate-500">
              <p>문의: {SITE_CONFIG.contact.email}</p>
              <p>{SITE_CONFIG.contact.kakaoChannelLabel}</p>
              <p>운영 시간: {SITE_CONFIG.contact.hours}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              트랙 바로가기
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/career" className="hover:text-slate-900">
                  취준생·직장인 홈
                </Link>
              </li>
              <li>
                <Link href="/career/check" className="hover:text-slate-900">
                  커리어 점검
                </Link>
              </li>
              <li>
                <Link href="/student" className="hover:text-slate-900">
                  학생·학부모 홈
                </Link>
              </li>
              <li>
                <Link href="/student/check" className="hover:text-slate-900">
                  학습·진로 점검
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              이용 안내 & 정책
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/pricing" className="hover:text-slate-900">
                  요금 및 이용 안내
                </Link>
              </li>
              {hydrated && tier === "subscriber" ? (
                <li>
                  <Link href="/workspace" className="hover:text-slate-900">
                    구독자 워크스페이스
                  </Link>
                </li>
              ) : (
                <li>
                  <Link href="/auth?mode=signup" className="hover:text-slate-900">
                    무료 회원가입 / 로그인
                  </Link>
                </li>
              )}
              <li>
                <Link href="/legal/privacy" className="hover:text-slate-900">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-slate-900">
                  서비스 이용약관
                </Link>
              </li>
              <li>
                <Link href="/legal/refund" className="hover:text-slate-900">
                  환불·취소 규정
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.brandEn}). All rights reserved.
          </p>
          <p>특정 합격·취업·성적 결과를 보장하지 않습니다.</p>
        </div>
      </div>
    </footer>
  );
}

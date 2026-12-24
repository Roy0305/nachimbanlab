import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "서비스 이용약관 | 나침반랩",
  description: "나침반랩 서비스 이용 조건 및 회원·운영자 권리와 의무 안내입니다.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold text-slate-500">법적 고지</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        서비스 이용약관
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        시행일: {SITE_CONFIG.legal.effectiveDate} · {SITE_CONFIG.legal.operatorLabel}
      </p>

      <div className="mt-8 space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. 서비스의 성격</h2>
          <p className="mt-2">
            나침반랩은 취준생·직장인 및 학생·학부모를 대상으로 진로·직무·학습 고민의 구조화를
            돕는 가이드, 사전 점검 도구, 상담 예약을 제공합니다. 본 서비스는 특정 채용·합격·성적
            결과를 보장하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">2. 회원 등급 및 이용 범위</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>비회원: 오픈 가이드 열람, 사전 점검, 1회 체험 진단 신청</li>
            <li>무료 회원: 회원전용 가이드 열람, 자료 북마크, 사전 점검 결과 저장</li>
            <li>구독 회원: 구독 전용 워크북, 목표·체크리스트 워크스페이스, 심층 컨설팅(60분) 예약</li>
          </ul>
          <p className="mt-2">
            상세 비교는{" "}
            <Link href="/pricing" className="font-semibold text-slate-900 underline">
              요금 및 이용 안내
            </Link>
            에서 확인할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">3. 콘텐츠 이용 주의사항</h2>
          <p className="mt-2">
            나침반랩이 제공하는 가이드·워크북·체크리스트는 회원 개인의 학습·진로 점검 목적에
            한해 이용할 수 있으며, 무단 복제·재배포·상업적 판매를 제한합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">4. 예약 변경 및 환불</h2>
          <p className="mt-2">
            유료 상담 및 구독의 취소·환불은{" "}
            <Link href="/legal/refund" className="font-semibold text-slate-900 underline">
              환불·취소 규정
            </Link>
            을 따릅니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">5. 문의처</h2>
          <div className="mt-3 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <p>이메일: {SITE_CONFIG.contact.email}</p>
            <p>카카오톡 채널: {SITE_CONFIG.contact.kakaoChannelLabel}</p>
            <p>운영 시간: {SITE_CONFIG.contact.hours}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 나침반랩",
  description: "나침반랩의 개인정보 수집·이용·보관 및 파기 기준 안내입니다.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold text-slate-500">법적 고지</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        개인정보처리방침
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        시행일: {SITE_CONFIG.legal.effectiveDate} · {SITE_CONFIG.legal.operatorLabel}
      </p>

      <div className="mt-8 space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. 수집하는 개인정보 항목</h2>
          <p className="mt-2">
            나침반랩은 서비스 제공에 필요한 최소한의 정보만을 수집합니다.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>회원가입 시: 이름(또는 닉네임), 이메일 주소, 비밀번호(암호화 저장)</li>
            <li>상담 예약 및 사전 점검 시: 선택한 상담 주제, 사전 메모, 진행 방식 및 일정 정보</li>
            <li>선택 동의 시: 이메일·카카오톡 맞춤형 정보 수신 여부, 휴대전화 번호(선택 입력)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">2. 개인정보의 이용 목적</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>회원 식별, 로그인 유지 및 등급별 서비스 제공</li>
            <li>사전 점검 결과 저장, 북마크 관리, 상담 예약 및 변경 안내</li>
            <li>별도 선택 동의자에 한한 맞춤형 진로·직무 정보 발송</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">3. 보유 기간 및 파기</h2>
          <p className="mt-2">
            수집된 정보는 회원 탈퇴 요청 시 또는 수집 목적이 달성된 후 지체 없이 파기합니다.
            다만 관계 법령에 따라 보관이 필요한 경우 해당 기간 동안 분리 보관합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">4. 선택 동의 철회</h2>
          <p className="mt-2">
            이메일 및 카카오톡 정보 수신 동의는 회원가입 이후에도 언제든지{" "}
            <Link href="/auth" className="font-semibold text-slate-900 underline">
              내 정보·수신 설정
            </Link>{" "}
            화면에서 변경하거나 철회할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">5. 문의처</h2>
          <p className="mt-2">
            개인정보 열람·정정·삭제 요청 및 문의는 아래 공식 채널로 연락해 주세요.
          </p>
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

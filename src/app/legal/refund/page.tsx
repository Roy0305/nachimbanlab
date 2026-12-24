import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "환불·취소 규정 | 나침반랩",
  description: "나침반랩 상담 예약 변경·취소 및 구독 해지·환불 안내입니다.",
};

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold text-slate-500">법적 고지</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        환불·취소 규정
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        시행일: {SITE_CONFIG.legal.effectiveDate} · {SITE_CONFIG.legal.operatorLabel}
      </p>

      <div className="mt-8 space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. 상담 예약 변경·취소 기준</h2>
          <p className="mt-2">
            정식 오픈 이후 유료 상담 예약에는 아래의 일반적인 변경·취소 원칙이 적용될 예정이며,
            세부 비율은 결제 화면에서 다시 고지합니다.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>상담 예정일 기준 충분한 사전 요청 시: 일정 변경 또는 전액 취소 가능</li>
            <li>임박 취소 또는 사전 연락 없는 불참(노쇼): 준비 시간 및 일정 손실을 고려한 부분 차감 기준 적용 예정</li>
            <li>운영자 사정으로 인한 취소: 100% 환불 또는 우선 일정 변경</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">2. 구독 서비스 해지 안내</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>구독은 다음 결제일 전까지 언제든지 해지를 요청할 수 있습니다.</li>
            <li>결제 직후 구독 전용 콘텐츠를 열람하지 않은 경우 전액 환불 기준을 적용합니다.</li>
            <li>콘텐츠 열람 또는 심층 컨설팅 이용 이후에는 이용 분량을 고려해 정산합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">3. 신청 및 문의 방법</h2>
          <p className="mt-2">
            예약 변경·취소 및 환불 관련 문의는 아래 공식 채널로 접수해 주세요.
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

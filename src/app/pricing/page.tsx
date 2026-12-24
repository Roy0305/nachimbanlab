import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Mail,
  MessageCircle,
  Minus,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "요금 및 이용 안내 | 나침반랩",
  description:
    "나침반랩 비회원·무료 회원·구독 회원의 이용 범위와 1회 체험 진단(30분) 안내입니다.",
  openGraph: {
    title: "요금 및 이용 안내 | 나침반랩",
    description:
      "비회원·무료 회원·구독 회원 등급별 차이 및 상담 이용 안내",
    locale: "ko_KR",
    type: "website",
  },
};

const COMPARISON_ROWS = [
  {
    feature: "오픈 입문 가이드 열람",
    guest: true,
    free: true,
    subscriber: true,
  },
  {
    feature: "분기형 커리어 / 학습·진로 점검",
    guest: "가능 (브라우저 저장)",
    free: true,
    subscriber: true,
  },
  {
    feature: "회원전용 체크리스트·대화 질문 가이드",
    guest: false,
    free: true,
    subscriber: true,
  },
  {
    feature: "자료 북마크(저장한 자료 모아보기)",
    guest: false,
    free: true,
    subscriber: true,
  },
  {
    feature: "1회 체험 진단 (30분) 예약",
    guest: true,
    free: true,
    subscriber: true,
  },
  {
    feature: "구독 전용 심화 워크북(예시·양식 포함)",
    guest: false,
    free: false,
    subscriber: true,
  },
  {
    feature: "목표·실행 체크리스트 워크스페이스",
    guest: false,
    free: false,
    subscriber: true,
  },
  {
    feature: "심층 컨설팅 (60분) 예약",
    guest: false,
    free: false,
    subscriber: true,
  },
  {
    feature: "맞춤형 진로·직무 정보 안내(선택 동의)",
    guest: false,
    free: "기본 안내",
    subscriber: "맞춤 안내",
  },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return <span className="text-xs font-medium text-slate-700">{value}</span>;
}

export default function PricingPage() {
  const { freeMember, trial30, subscriber, openNote } = SITE_CONFIG.pricing;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-indigo-700">요금 및 등급 안내</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          필요한 만큼만, 부담 없이 시작하세요
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {openNote}
        </p>
      </header>

      {/* 3 Pricing Cards */}
      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {/* Free Member */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-xs font-semibold text-slate-500">기본 시작</p>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">{freeMember.name}</h2>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {freeMember.priceLabel}
            </p>
            <p className="mt-1 text-xs text-slate-500">{freeMember.priceNote}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{freeMember.summary}</p>
          </div>
          <Link
            href="/auth?mode=signup"
            className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            무료 회원가입
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 1-Time Trial 30m */}
        <div className="flex flex-col justify-between rounded-3xl border border-indigo-200 bg-indigo-50/40 p-6 shadow-sm">
          <div>
            <p className="text-xs font-semibold text-indigo-700">추천 첫 단계</p>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">{trial30.name}</h2>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {trial30.priceLabel}
            </p>
            <p className="mt-1 text-xs text-indigo-700/80">{trial30.priceNote}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">{trial30.summary}</p>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/career/booking"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <CalendarDays className="h-4 w-4" />
              취준생·직장인 상담 신청
            </Link>
            <Link
              href="/student/booking"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              학생·학부모 상담 신청
            </Link>
          </div>
        </div>

        {/* Subscriber */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-xs font-semibold text-slate-500">꾸준한 실행 관리</p>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">{subscriber.name}</h2>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {subscriber.priceLabel}
            </p>
            <p className="mt-1 text-xs text-slate-500">{subscriber.priceNote}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{subscriber.summary}</p>
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            오픈·구독 문의하기
          </a>
        </div>
      </section>

      {/* Tier Comparison — Desktop Table */}
      <section className="mt-16">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          등급별 이용 범위 비교
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          특정 합격·취업·성적 결과를 보장하지 않으며, 필요한 범위만 선택해 이용할 수 있습니다.
        </p>

        <div className="mt-6 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-700">
                  제공 항목
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-600">
                  비회원
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-800">
                  무료 회원
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-indigo-700">
                  구독 회원
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/50">
                  <td className="px-6 py-3.5 text-sm font-medium text-slate-800">
                    {row.feature}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <CellValue value={row.guest} />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <CellValue value={row.free} />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <CellValue value={row.subscriber} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tier Comparison — Mobile Cards */}
        <div className="mt-6 space-y-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-semibold text-slate-900">{row.feature}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                <div>
                  <p className="text-[11px] font-medium text-slate-400">비회원</p>
                  <div className="mt-1 flex justify-center">
                    <CellValue value={row.guest} />
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-600">무료 회원</p>
                  <div className="mt-1 flex justify-center">
                    <CellValue value={row.free} />
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-indigo-700">구독 회원</p>
                  <div className="mt-1 flex justify-center">
                    <CellValue value={row.subscriber} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section
        id="contact"
        className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 className="text-lg font-bold text-slate-900">문의 및 운영 안내</h2>
        <p className="mt-1.5 text-sm text-slate-600">{SITE_CONFIG.contact.responseGuide}</p>

        <div className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Mail className="h-3.5 w-3.5" />
              이메일 문의
            </p>
            <p className="mt-1.5 break-all font-semibold text-slate-900">
              {SITE_CONFIG.contact.email}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <MessageCircle className="h-3.5 w-3.5" />
              카카오톡 채널
            </p>
            <p className="mt-1.5 font-semibold text-slate-900">
              {SITE_CONFIG.contact.kakaoChannelLabel}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              운영 시간
            </p>
            <p className="mt-1.5 font-semibold text-slate-900">{SITE_CONFIG.contact.hours}</p>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-500">
          예약 변경 및 환불 기준은{" "}
          <Link href="/legal/refund" className="font-semibold text-slate-700 underline">
            환불·취소 규정
          </Link>
          에서 확인하실 수 있습니다.
        </p>
      </section>
    </div>
  );
}

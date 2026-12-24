import type { Metadata } from "next";
import { TrackHomeClient } from "@/components/TrackHomeClient";

export const metadata: Metadata = {
  title: "취준생·직장인 커리어 상담",
  description:
    "이직·직무 전환 타이밍 판단, 경력기술서 구조화, 면접 답변 정리까지 현실적인 커리어 점검을 지원합니다.",
  openGraph: {
    title: "취준생·직장인 커리어 상담 | 나침반랩",
    description:
      "이직·직무 전환 타이밍 판단과 경력기술서 구조화를 위한 나침반랩 커리어 트랙",
    locale: "ko_KR",
    type: "website",
  },
};

export default function CareerHomePage() {
  return <TrackHomeClient track="career" />;
}

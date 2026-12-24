import type { Metadata } from "next";
import { TrackHomeClient } from "@/components/TrackHomeClient";

export const metadata: Metadata = {
  title: "학생·학부모 진로·학습 상담",
  description:
    "초·중·고·대 시기별 진로·전공 탐색, 수행평가 기록, 학부모·자녀 대화 질문을 차분히 정리하는 교육·진로 트랙입니다.",
  openGraph: {
    title: "학생·학부모 진로·학습 상담 | 나침반랩",
    description:
      "시기별 진로·전공 탐색과 학습 습관 점검을 위한 나침반랩 학생·학부모 트랙",
    locale: "ko_KR",
    type: "website",
  },
};

export default function StudentHomePage() {
  return <TrackHomeClient track="student" />;
}

import type { Metadata } from "next";
import { DemoProvider } from "@/lib/demo-provider";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "나침반랩 (NachimbanLab) — 진로·교육 컨설팅 플랫폼",
    template: "%s | 나침반랩",
  },
  description:
    "취준생·직장인과 학생·학부모를 위해 AI 시대의 진로·직무·학습 고민을 차분하게 구조화하는 컨설팅 플랫폼입니다.",
  openGraph: {
    title: "나침반랩 (NachimbanLab) — 진로·교육 컨설팅 플랫폼",
    description:
      "취준생·직장인과 학생·학부모를 위해 AI 시대의 진로·직무·학습 고민을 차분하게 구조화합니다.",
    locale: "ko_KR",
    type: "website",
    siteName: "나침반랩",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <DemoProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
        </DemoProvider>
      </body>
    </html>
  );
}

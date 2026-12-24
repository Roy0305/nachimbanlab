"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, LayoutDashboard, LogOut, User } from "lucide-react";
import { useDemo } from "@/lib/demo-provider";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { tier, setTier, hydrated } = useDemo();

  const isCareer = pathname.startsWith("/career");
  const isStudent = pathname.startsWith("/student");
  const baseTrack = isStudent ? "student" : "career";

  const accentText = isStudent
    ? "text-teal-700"
    : isCareer
      ? "text-indigo-700"
      : "text-slate-900";

  const activeNavClass = isStudent
    ? "text-teal-700 font-semibold"
    : "text-indigo-700 font-semibold";

  const navItems = isStudent
    ? [
        { href: "/student", label: "홈" },
        { href: "/student/check", label: "학습·진로 점검" },
        { href: "/student/resources", label: "자료·진로" },
        { href: "/student/booking", label: "상담 예약" },
        { href: "/pricing", label: "요금 안내" },
      ]
    : isCareer
      ? [
          { href: "/career", label: "홈" },
          { href: "/career/check", label: "커리어 점검" },
          { href: "/career/resources", label: "자료실" },
          { href: "/career/booking", label: "상담 예약" },
          { href: "/pricing", label: "요금 안내" },
        ]
      : [
          { href: "/career", label: "취준생·직장인" },
          { href: "/student", label: "학생·학부모" },
          { href: "/pricing", label: "요금 안내" },
        ];

  const handleLogout = () => {
    setTier("guest");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-slate-900">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl text-white ${
                isStudent ? "bg-teal-600" : isCareer ? "bg-indigo-600" : "bg-slate-900"
              }`}
            >
              <Compass className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <span className="text-base">나침반랩</span>
            {(isCareer || isStudent) && (
              <span
                className={`hidden rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold sm:inline-block ${accentText}`}
              >
                {isStudent ? "학생·학부모" : "취준생·직장인"}
              </span>
            )}
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => {
              const isActive =
                item.href === "/career" || item.href === "/student"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors hover:text-slate-900 ${
                    isActive ? activeNavClass : "text-slate-600"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {(isCareer || isStudent) && (
            <Link
              href={isStudent ? "/career" : "/student"}
              className="hidden rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 lg:inline-flex"
            >
              {isStudent ? "취준생·직장인" : "학생·학부모"}
            </Link>
          )}

          {hydrated && tier === "subscriber" && (
            <Link
              href="/workspace"
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>워크스페이스</span>
            </Link>
          )}

          {hydrated && tier !== "guest" ? (
            <>
              <Link
                href={`/auth?from=${baseTrack}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <User className="h-3.5 w-3.5" />
                <span>내 계정</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">로그아웃</span>
              </button>
            </>
          ) : (
            <Link
              href={`/auth?from=${baseTrack}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

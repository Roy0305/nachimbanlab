"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  Home,
  User,
} from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  const isStudent = pathname.startsWith("/student");
  const base = isStudent ? "/student" : "/career";
  const activeColor = isStudent ? "text-teal-700" : "text-indigo-700";

  const items = [
    { href: base, label: "홈", icon: Home, exact: true },
    {
      href: `${base}/check`,
      label: isStudent ? "학습·진로" : "커리어점검",
      icon: CheckSquare,
      exact: false,
    },
    {
      href: `${base}/resources`,
      label: isStudent ? "자료·진로" : "자료실",
      icon: BookOpen,
      exact: false,
    },
    {
      href: `${base}/booking`,
      label: "상담예약",
      icon: CalendarDays,
      exact: false,
    },
    {
      href: `/auth?from=${isStudent ? "student" : "career"}`,
      label: "MY",
      icon: User,
      exact: false,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 pb-safe backdrop-blur md:hidden">
      <div className="mx-auto grid h-16 max-w-md grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href.split("?")[0]);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                isActive ? activeColor : "text-slate-500"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

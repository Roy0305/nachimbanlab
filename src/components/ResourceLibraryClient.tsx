"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Clock, Compass, Search } from "lucide-react";
import { ALL_RESOURCES, PROMISING_ROLES } from "@/lib/data";
import { useDemo } from "@/lib/demo-provider";
import type { ResourceAccessTier, Track, UserTier } from "@/lib/types";
import { AccessTierBadge } from "./TierBadge";

function canSeeResource(accessTier: ResourceAccessTier, userTier: UserTier) {
  if (accessTier === "open") return true;
  if (accessTier === "member") return userTier === "free" || userTier === "subscriber";
  return userTier === "subscriber";
}

export function ResourceLibraryClient({ track }: { track: Track }) {
  const isStudent = track === "student";
  const { tier, hydrated, bookmarks, toggleBookmark } = useDemo();

  const [query, setQuery] = useState("");
  const [tierFilter, setTierFilter] = useState<"all" | "saved" | ResourceAccessTier>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("전체");
  const [guestBookmarkNotice, setGuestBookmarkNotice] = useState(false);

  // Strictly filter out any resource above the user's tier so zero locked cards leak
  const visibleTrackResources = useMemo(
    () =>
      ALL_RESOURCES.filter(
        (r) => r.track === track && canSeeResource(r.accessTier, tier)
      ),
    [track, tier]
  );

  const trackRoles = useMemo(
    () => PROMISING_ROLES.filter((role) => role.track === track),
    [track]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(visibleTrackResources.map((r) => r.category)));
    return ["전체", ...unique];
  }, [visibleTrackResources]);

  const savedCount = useMemo(
    () => visibleTrackResources.filter((r) => bookmarks.includes(r.id)).length,
    [visibleTrackResources, bookmarks]
  );

  const availableTierFilters = useMemo(() => {
    if (tier === "subscriber") {
      return [
        { value: "all" as const, label: "전체 등급" },
        { value: "open" as const, label: "오픈" },
        { value: "member" as const, label: "회원전용" },
        { value: "subscriber" as const, label: "구독전용" },
        { value: "saved" as const, label: `저장한 자료 (${savedCount})` },
      ];
    }
    if (tier === "free") {
      return [
        { value: "all" as const, label: "전체" },
        { value: "open" as const, label: "오픈" },
        { value: "member" as const, label: "회원전용" },
        { value: "saved" as const, label: `저장한 자료 (${savedCount})` },
      ];
    }
    return [];
  }, [tier, savedCount]);

  const filteredResources = useMemo(() => {
    return visibleTrackResources.filter((item) => {
      if (tierFilter === "saved" && !bookmarks.includes(item.id)) return false;
      if (tierFilter !== "all" && tierFilter !== "saved" && item.accessTier !== tierFilter) {
        return false;
      }
      if (categoryFilter !== "전체" && item.category !== categoryFilter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${item.title} ${item.summary} ${item.tags.join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [visibleTrackResources, tierFilter, categoryFilter, query, bookmarks]);

  const accentText = isStudent ? "text-teal-700" : "text-indigo-700";
  const accentActivePill = isStudent
    ? "bg-teal-600 text-white border-teal-600"
    : "bg-indigo-600 text-white border-indigo-600";

  const handleBookmarkClick = (resourceId: string) => {
    if (tier === "guest") {
      setGuestBookmarkNotice(true);
      return;
    }
    toggleBookmark(resourceId);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`text-xs font-semibold ${accentText}`}>
            {isStudent ? "학생·학부모 자료·진로" : "취준생·직장인 자료실"}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {isStudent
              ? "진로·전공 탐색 가이드와 2027 주목 분야"
              : "실무 중심 직무 가이드와 2027 유망 직무"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            {tier === "guest"
              ? "누구나 바로 읽을 수 있는 오픈 가이드와 2027 주목 분야를 모아두었습니다."
              : tier === "free"
                ? "무료 회원에게 열린 오픈·회원전용 자료를 바로 열람하고 저장해 활용할 수 있습니다."
                : "현재 등급에서 열람 가능한 가이드와 심화 워크북을 한곳에서 모아볼 수 있습니다."}
          </p>
        </div>
        <Link
          href="/pricing"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          등급별 열람 범위 보기
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isStudent
                  ? "키워드 검색 (예: 전공, 수행평가, 대화)"
                  : "키워드 검색 (예: 이직, 경력기술서, 면접)"
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
            />
          </div>

          {availableTierFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {availableTierFilters.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTierFilter(opt.value)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    tierFilter === opt.value
                      ? accentActivePill
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {categories.length > 2 && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  categoryFilter === cat
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {guestBookmarkNotice && tier === "guest" && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <p>자료 저장(북마크)은 무료 회원가입 후 이용할 수 있습니다.</p>
          <div className="flex items-center gap-3">
            <Link
              href={`/auth?mode=signup&from=${track}`}
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              무료 회원가입
            </Link>
            <button
              type="button"
              onClick={() => setGuestBookmarkNotice(false)}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* Resource Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {filteredResources.map((item) => {
          const isSaved = tier !== "guest" && bookmarks.includes(item.id);
          return (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AccessTierBadge tier={item.accessTier} />
                    <span className="text-xs font-medium text-slate-500">
                      {item.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="자료 저장하기"
                    onClick={() => handleBookmarkClick(item.id)}
                    className={`rounded-lg p-1.5 transition ${
                      isSaved
                        ? "bg-slate-900 text-white"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
                  </button>
                </div>

                <Link href={`/${track}/resources/${item.id}`} className="mt-4 block">
                  <h2 className="text-lg font-bold leading-snug text-slate-900 group-hover:underline">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </Link>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {item.readingTimeMin}분 분량 · {item.updatedAt} 기준
                </span>
                <Link
                  href={`/${track}/resources/${item.id}`}
                  className={`inline-flex items-center gap-1 font-semibold ${accentText}`}
                >
                  가이드 열기
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
          {tierFilter === "saved"
            ? "아직 저장한 자료가 없습니다. 자료 카드의 북마크 아이콘을 눌러 모아볼 수 있습니다."
            : "조건에 맞는 자료가 없습니다. 검색어나 필터를 초기화해 보세요."}
        </div>
      )}

      {tier === "guest" && (
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            무료 회원가입 후 로그인하시면 체크리스트·대화 질문 가이드와 북마크 기능을 이용할 수 있습니다.
          </p>
          <div className="flex shrink-0 gap-2">
            <Link
              href={`/auth?mode=signup&from=${track}`}
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              무료 회원가입
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              요금 안내
            </Link>
          </div>
        </div>
      )}

      {/* 2027 Promising Roles Section */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Compass className={`h-5 w-5 ${accentText}`} />
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {isStudent ? "2027 주목 융합 진로·분야" : "2027 유망 직무·역할 요약"}
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-slate-600">
          특정 연봉이나 채용 규모를 단정하지 않고, 실제 업무 방식과 탐색 출발점 중심으로 정리했습니다.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {trackRoles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <span className="w-fit rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                {role.category}
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{role.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{role.summary}</p>

              <div className="mt-4">
                <p className="text-[11px] font-semibold text-slate-500">핵심 역량</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {role.coreSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-800">AI 협업 포인트:</span>{" "}
                {role.aiCollaboration}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-800">작은 시작:</span>{" "}
                {role.explorationTip}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

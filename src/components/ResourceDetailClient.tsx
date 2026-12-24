"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Lock,
} from "lucide-react";
import { useDemo } from "@/lib/demo-provider";
import type { ResourceItem, UserTier } from "@/lib/types";
import { AccessTierBadge } from "./TierBadge";

function canAccess(required: ResourceItem["accessTier"], userTier: UserTier): boolean {
  if (required === "open") return true;
  if (required === "member") return userTier === "free" || userTier === "subscriber";
  return userTier === "subscriber";
}

function renderMarkdownBlocks(markdown: string) {
  const lines = markdown.split("\n");
  const elements: React.ReactNode[] = [];
  let tableBuffer: string[] = [];

  const flushTable = (keyPrefix: string) => {
    if (tableBuffer.length === 0) return;
    const rows = tableBuffer
      .filter((l) => !/^\|[\s-|]+\|$/.test(l.trim()))
      .map((l) =>
        l
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim())
      );
    if (rows.length > 0) {
      const [header, ...body] = rows;
      elements.push(
        <div key={`${keyPrefix}-table`} className="my-5 overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                {header.map((col, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 text-left text-xs font-semibold text-slate-700"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {body.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-2.5 text-xs leading-relaxed text-slate-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    tableBuffer = [];
  };

  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={i} className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      tableBuffer.push(trimmed);
      return;
    }
    flushTable(`line-${idx}`);

    if (!trimmed) return;
    if (trimmed.startsWith("# ")) {
      elements.push(
        <h2 key={idx} className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          {trimmed.slice(2)}
        </h2>
      );
    } else if (trimmed.startsWith("## ")) {
      elements.push(
        <h3 key={idx} className="mt-8 text-lg font-bold text-slate-900">
          {trimmed.slice(3)}
        </h3>
      );
    } else if (trimmed.startsWith("### ")) {
      elements.push(
        <h4 key={idx} className="mt-5 text-base font-semibold text-slate-900">
          {trimmed.slice(4)}
        </h4>
      );
    } else if (trimmed.startsWith("> ")) {
      elements.push(
        <blockquote
          key={idx}
          className="my-4 rounded-r-xl border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
        >
          {renderInline(trimmed.slice(2))}
        </blockquote>
      );
    } else if (trimmed.startsWith("- ")) {
      elements.push(
        <div key={idx} className="mt-2 flex items-start gap-2.5 pl-1 text-sm leading-relaxed text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
          <span>{renderInline(trimmed.slice(2))}</span>
        </div>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      const match = trimmed.match(/^(\d+)\.\s(.*)$/);
      if (match) {
        elements.push(
          <div key={idx} className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
              {match[1]}
            </span>
            <span>{renderInline(match[2])}</span>
          </div>
        );
      }
    } else {
      elements.push(
        <p key={idx} className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
          {renderInline(trimmed)}
        </p>
      );
    }
  });

  flushTable("final");
  return elements;
}

export function ResourceDetailClient({ resource }: { resource: ResourceItem }) {
  const { tier, bookmarks, toggleBookmark, hydrated } = useDemo();
  const [copied, setCopied] = useState(false);
  const [guestBookmarkNotice, setGuestBookmarkNotice] = useState(false);

  const isStudent = resource.track === "student";
  const hasAccess = canAccess(resource.accessTier, tier);
  const isSaved = tier !== "guest" && bookmarks.includes(resource.id);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resource.contentMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleBookmarkClick = () => {
    if (tier === "guest") {
      setGuestBookmarkNotice(true);
      return;
    }
    toggleBookmark(resource.id);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="h-56 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  if (!hasAccess) {
    const requiredLabel =
      resource.accessTier === "member" ? "무료 회원" : "구독 회원";
    return (
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            {requiredLabel} 전용 자료입니다
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {resource.accessTier === "member"
              ? "무료 회원가입 후 로그인하시면 바로 열람할 수 있습니다."
              : "구독 회원 전용 공간에 포함된 자료입니다."}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={
                resource.accessTier === "member"
                  ? `/auth?mode=signup&from=${resource.track}`
                  : "/pricing"
              }
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${
                isStudent
                  ? "bg-teal-600 hover:bg-teal-700"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {resource.accessTier === "member" ? "무료 회원가입 / 로그인" : "요금·구독 안내 보기"}
            </Link>
            <Link
              href={`/${resource.track}/resources`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              자료실로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href={`/${resource.track}/resources`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        목록으로 돌아가기
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <AccessTierBadge tier={resource.accessTier} />
          <span className="text-xs font-medium text-slate-500">{resource.category}</span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" /> {resource.readingTimeMin}분 분량
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {resource.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {resource.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleBookmarkClick}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              isSaved
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "저장됨" : "저장하기"}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "복사 완료" : "전체 복사"}
          </button>
        </div>

        {guestBookmarkNotice && tier === "guest" && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
            <span>자료 저장은 무료 회원가입 후 자료실 ‘저장한 자료’ 탭에서 모아볼 수 있습니다.</span>
            <Link
              href={`/auth?mode=signup&from=${resource.track}`}
              className="font-semibold text-slate-900 underline"
            >
              무료 회원가입
            </Link>
          </div>
        )}
      </header>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {renderMarkdownBlocks(resource.contentMarkdown)}
      </article>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            이 자료를 내 상황에 맞춰 함께 점검해 보고 싶다면
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            1회 체험 진단(30분)으로 현재 상태와 우선순위를 차분히 정리해 볼 수 있습니다.
          </p>
        </div>
        <Link
          href={`/${resource.track}/booking`}
          className={`mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition sm:mt-0 ${
            isStudent ? "bg-teal-600 hover:bg-teal-700" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          <CalendarDays className="h-4 w-4" />
          상담 예약하기
        </Link>
      </div>
    </div>
  );
}

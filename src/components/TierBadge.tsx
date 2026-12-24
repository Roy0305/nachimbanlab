import type { ResourceAccessTier, UserTier } from "@/lib/types";

export function AccessTierBadge({ tier }: { tier: ResourceAccessTier }) {
  if (tier === "open") {
    return (
      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
        오픈
      </span>
    );
  }
  if (tier === "member") {
    return (
      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-200">
        회원전용
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
      구독전용
    </span>
  );
}

export function UserTierBadge({ tier }: { tier: UserTier }) {
  const labels: Record<UserTier, string> = {
    guest: "비회원",
    free: "무료 회원",
    subscriber: "구독 회원",
  };
  const styles: Record<UserTier, string> = {
    guest: "bg-slate-100 text-slate-600 ring-slate-200",
    free: "bg-sky-50 text-sky-700 ring-sky-200",
    subscriber: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[tier]}`}
    >
      {labels[tier]}
    </span>
  );
}

import type { Track, UserTier } from "./types";

export interface EnginePreview {
  readinessPercent: number | null;
  topGap: string | null;
  topPreferred: string | null;
}

const DEFAULT_PROFILE: Record<Track, unknown> = {
  career: {
    target_job: "strategy_planning_pm",
    user_type: "job_seeker",
    competencies: {},
  },
  student: {
    target_job: "samsung_semiconductor_engineer",
    user_type: "student",
    competencies: {},
  },
};

export async function fetchEnginePreview(
  track: Track,
  tier: UserTier
): Promise<EnginePreview | null> {
  if (tier === "guest") return null;
  try {
    const res = await fetch("/api/consult", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tier, week: 1, profile: DEFAULT_PROFILE[track] }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const teaser = data?.teaser ?? data;
    return {
      readinessPercent: teaser?.readiness_percent ?? null,
      topGap: teaser?.top_gap?.label ?? null,
      topPreferred: teaser?.top_preferred?.label ?? null,
    };
  } catch {
    return null;
  }
}

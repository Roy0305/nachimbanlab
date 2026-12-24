"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { INITIAL_DEMO_GOALS } from "./data";
import type {
  Booking,
  ConsentPreferences,
  IntakeResult,
  SubscriberGoal,
  Track,
  UserTier,
} from "./types";

interface DemoState {
  tier: UserTier;
  preferredTrack: Track | null;
  displayName: string;
  email: string;
  consent: ConsentPreferences;
  bookmarks: string[];
  intakeHistory: IntakeResult[];
  bookings: Booking[];
  goals: SubscriberGoal[];
}

const DEFAULT_CONSENT: ConsentPreferences = {
  requiredTermsAccepted: false,
  marketingOptIn: false,
  channelEmail: true,
  channelKakao: false,
  phone: "",
  consentedAt: null,
};

const DEFAULT_STATE: DemoState = {
  tier: "guest",
  preferredTrack: null,
  displayName: "회원",
  email: "demo@nachimbanlab.example",
  consent: DEFAULT_CONSENT,
  bookmarks: [],
  intakeHistory: [],
  bookings: [],
  goals: INITIAL_DEMO_GOALS,
};

const STORAGE_KEY = "nachimbanlab_demo_state_v2";

interface DemoContextValue extends DemoState {
  hydrated: boolean;
  setTier: (tier: UserTier) => void;
  setPreferredTrack: (track: Track) => void;
  updateProfile: (displayName: string, email: string) => void;
  updateConsent: (patch: Partial<ConsentPreferences>) => void;
  toggleBookmark: (resourceId: string) => void;
  saveIntakeResult: (result: IntakeResult) => void;
  clearIntakeForTrack: (track: Track) => void;
  createBooking: (booking: Omit<Booking, "id" | "status" | "createdAt">) => {
    ok: boolean;
    error?: string;
    booking?: Booking;
  };
  cancelBooking: (bookingId: string) => void;
  addGoal: (track: Track, title: string, targetDate: string) => void;
  deleteGoal: (goalId: string) => void;
  addTask: (goalId: string, title: string, dueDate?: string) => void;
  toggleTask: (goalId: string, taskId: string) => void;
  deleteTask: (goalId: string, taskId: string) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DemoState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          consent: {
            ...DEFAULT_CONSENT,
            ...(parsed.consent ?? {}),
          },
          goals: Array.isArray(parsed.goals) ? parsed.goals : prev.goals,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : prev.bookings,
          bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : prev.bookmarks,
          intakeHistory: Array.isArray(parsed.intakeHistory)
            ? parsed.intakeHistory
            : prev.intakeHistory,
        }));
      }
    } catch {
      // Ignore storage errors and keep defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const setTier = useCallback((tier: UserTier) => {
    setState((prev) => ({ ...prev, tier }));
  }, []);

  const setPreferredTrack = useCallback((track: Track) => {
    setState((prev) => ({ ...prev, preferredTrack: track }));
    try {
      document.cookie = `nbl_track=${track}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
    } catch {
      // Ignore cookie write errors
    }
  }, []);

  const updateProfile = useCallback((displayName: string, email: string) => {
    setState((prev) => ({ ...prev, displayName, email }));
  }, []);

  const updateConsent = useCallback((patch: Partial<ConsentPreferences>) => {
    setState((prev) => {
      const nextMarketing =
        typeof patch.marketingOptIn === "boolean"
          ? patch.marketingOptIn
          : prev.consent.marketingOptIn;
      const consentedAt = nextMarketing
        ? prev.consent.consentedAt ?? new Date().toISOString()
        : null;
      return {
        ...prev,
        consent: {
          ...prev.consent,
          ...patch,
          consentedAt:
            "consentedAt" in patch ? patch.consentedAt ?? null : consentedAt,
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((resourceId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(resourceId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== resourceId)
          : [...prev.bookmarks, resourceId],
      };
    });
  }, []);

  const saveIntakeResult = useCallback((result: IntakeResult) => {
    setState((prev) => ({
      ...prev,
      intakeHistory: [
        result,
        ...prev.intakeHistory.filter((item) => item.track !== result.track),
      ].slice(0, 10),
    }));
  }, []);

  const clearIntakeForTrack = useCallback((track: Track) => {
    setState((prev) => ({
      ...prev,
      intakeHistory: prev.intakeHistory.filter((item) => item.track !== track),
    }));
  }, []);

  const createBooking = useCallback(
    (payload: Omit<Booking, "id" | "status" | "createdAt">) => {
      const duplicate = state.bookings.find(
        (b) =>
          b.status === "confirmed" &&
          b.date === payload.date &&
          b.time === payload.time &&
          b.consultantName === payload.consultantName
      );
      if (duplicate) {
        return {
          ok: false,
          error: "이미 같은 날짜·시간·컨설턴트로 확정된 예약이 있습니다.",
        };
      }

      const newBooking: Booking = {
        ...payload,
        id: `bk-${Date.now()}`,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        bookings: [newBooking, ...prev.bookings],
      }));

      return { ok: true, booking: newBooking };
    },
    [state.bookings]
  );

  const cancelBooking = useCallback((bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: "canceled" } : b
      ),
    }));
  }, []);

  const addGoal = useCallback((track: Track, title: string, targetDate: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      goals: [
        {
          id: `goal-${Date.now()}`,
          track,
          title: trimmed,
          targetDate,
          tasks: [],
        },
        ...prev.goals,
      ],
    }));
  }, []);

  const deleteGoal = useCallback((goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  }, []);

  const addTask = useCallback((goalId: string, title: string, dueDate?: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? {
              ...g,
              tasks: [
                ...g.tasks,
                {
                  id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  title: trimmed,
                  isDone: false,
                  dueDate,
                },
              ],
            }
          : g
      ),
    }));
  }, []);

  const toggleTask = useCallback((goalId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? {
              ...g,
              tasks: g.tasks.map((t) =>
                t.id === taskId ? { ...t, isDone: !t.isDone } : t
              ),
            }
          : g
      ),
    }));
  }, []);

  const deleteTask = useCallback((goalId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? { ...g, tasks: g.tasks.filter((t) => t.id !== taskId) }
          : g
      ),
    }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <DemoContext.Provider
      value={{
        ...state,
        hydrated,
        setTier,
        setPreferredTrack,
        updateProfile,
        updateConsent,
        toggleBookmark,
        saveIntakeResult,
        clearIntakeForTrack,
        createBooking,
        cancelBooking,
        addGoal,
        deleteGoal,
        addTask,
        toggleTask,
        deleteTask,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used within DemoProvider");
  }
  return ctx;
}

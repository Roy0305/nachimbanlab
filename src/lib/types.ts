export type Track = "career" | "student";

export type UserTier = "guest" | "free" | "subscriber";

export type ResourceAccessTier = "open" | "member" | "subscriber";

export interface ConsultantProfile {
  id: string;
  name: string;
  role: string;
  track: Track;
  focusAreas: string[];
  bio: string;
}

export interface ConsultingScenario {
  id: string;
  track: Track;
  audience: string;
  situation: string;
  approach: string;
  takeaway: string;
}

export interface ResourceItem {
  id: string;
  track: Track;
  title: string;
  summary: string;
  category: string;
  accessTier: ResourceAccessTier;
  readingTimeMin: number;
  updatedAt: string;
  tags: string[];
  contentMarkdown: string;
}

export interface PromisingRole {
  id: string;
  track: Track;
  title: string;
  category: string;
  summary: string;
  coreSkills: string[];
  aiCollaboration: string;
  explorationTip: string;
}

export interface IntakeQuestion {
  id: "stage" | "childStage" | "field" | "blocker" | "preparation";
  label: string;
  prompt: string;
  options: string[];
}

export interface IntakeAnswers {
  stage: string;
  childStage?: string;
  field: string;
  blocker: string;
  preparation: string;
  note: string;
}

export interface IntakeResult {
  id: string;
  track: Track;
  createdAt: string;
  answers: IntakeAnswers;
  archetype: string;
  coreDiagnosis: string;
  summaryText: string;
  recommendedResourceIds: string[];
  lightSuggestion: string;
  consultingQuestions: [string, string];
  bookingTopicHint: string;
  bookingMemo: string;
}

export interface ConsentPreferences {
  requiredTermsAccepted: boolean;
  marketingOptIn: boolean;
  channelEmail: boolean;
  channelKakao: boolean;
  phone: string;
  consentedAt: string | null;
}

export type SessionType = "trial_30" | "consulting_60";
export type SessionMode = "online" | "offline";

export interface ConsultingSlot {
  id: string;
  track: Track;
  date: string;
  time: string;
  consultantName: string;
  modes: SessionMode[];
}

export interface Booking {
  id: string;
  track: Track;
  sessionType: SessionType;
  topic: string;
  mode: SessionMode;
  date: string;
  time: string;
  consultantName: string;
  notes: string;
  status: "confirmed" | "canceled";
  createdAt: string;
}

export interface GoalTask {
  id: string;
  title: string;
  isDone: boolean;
  dueDate?: string;
}

export interface SubscriberGoal {
  id: string;
  track: Track;
  title: string;
  targetDate: string;
  tasks: GoalTask[];
}

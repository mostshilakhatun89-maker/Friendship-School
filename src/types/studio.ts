export type FeedbackSentiment = 'positive' | 'opportunity' | 'attention';

export type FeedbackCategory =
  | 'campus'
  | 'pedagogy'
  | 'engagement'
  | 'resources';

export interface CampusSpec {
  label: string;
  value: string;
}

export interface CampusZone {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
  metricValue: string;
  metricLabel: string;
  specs: CampusSpec[];
}

export interface LearningMethod {
  id: string;
  index: string;
  title: string;
  duration: string;
  ageGroup: string;
  summary: string;
  routineSteps: string[];
  teacherNote: string;
  engagementTraditional: number;
  engagementStudio: number;
  retentionRate: number;
  image: string;
  imageAlt: string;
}

export interface FeedbackEntry {
  id: string;
  teacherName: string;
  role: string;
  category: FeedbackCategory;
  sentiment: FeedbackSentiment;
  rating: number;
  date: string;
  monthKey: string;
  comment: string;
  actionTaken?: string;
  isUserAdded?: boolean;
}

export interface MonthlyTrendPoint {
  monthKey: string;
  monthLabel: string;
  campus: number;
  pedagogy: number;
  engagement: number;
  resources: number;
}

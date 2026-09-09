export interface StateCopyDetail {
  trendingIntro: string;
  recruitmentBodies: string[];
  majorRecruitersSummary: string;
  upcomingJobs: string;
}

export interface QualificationCopyDetail {
  shortIntro: string;
  keyInsights: string[];
}

export type OnboardingQualificationOption = {
  id: number;
  name: string;
  title: string;
  subtitle: string;
};

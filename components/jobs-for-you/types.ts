import { JobCardProps } from "@/types/job";

export type PersonalisedJobRow = {
  id: string;
  total_relevance_score: number;
  role_name?: string | null;
};

export type MatchedJob = {
  jobCardProps: JobCardProps & {
    roleName?: string | null;
  };
  score: number;
  salary: string;
};

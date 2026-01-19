export type JobStatus =
  | "PENDING"
  | "VALIDATED"
  | "DOWNLOADED"
  | "TRANSCRIBING"
  | "TRANSCRIBED"
  | "INSIGHTS_DONE"
  | "COMPLETED"
  | "FAILED";

export interface JobRecord {
  jobId: string;
  youtubeUrl: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  audioS3Key?: string;
  transcriptS3Key?: string;
  resultsS3Key?: string;
  errorMessage?: string;
}

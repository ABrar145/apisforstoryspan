export type JobStatus =
  | "QUEUED"
  | "FETCHING"
  | "SENDING_TO_VIZARD"
  | "PROCESSING"
  | "FINALIZING"
  | "DONE"
  | "FAILED";

export type HighlightJob = {
  id: string;
  videoId: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;

  // Vizard fields
  vizardJobId?: string;

  // output
  clips?: Array<{ id: string; url: string; localPath?: string }>;

  // error
  errorMessage?: string;
};
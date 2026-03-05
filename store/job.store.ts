import { HighlightJob, JobStatus } from "../types/job.types";

const jobs = new Map<string, HighlightJob>();

export const jobStore = {
  create(videoId: string, id: string): HighlightJob {
    const now = new Date().toISOString();

    const job: HighlightJob = {
      id,
      videoId,
      status: "QUEUED",
      createdAt: now,
      updatedAt: now,
    };

    jobs.set(id, job);
    return job;
  },

  get(id: string): HighlightJob | null {
    return jobs.get(id) ?? null;
  },

  update(id: string, patch: Partial<HighlightJob>): HighlightJob | null {
    const cur = jobs.get(id);
    if (!cur) return null;

    const next: HighlightJob = {
      ...cur,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    jobs.set(id, next);
    return next;
  },

  setStatus(id: string, status: JobStatus, errorMessage?: string) {
    const patch: Partial<HighlightJob> = { status };

    // exactOptionalPropertyTypes-safe
    if (typeof errorMessage === "string") {
      patch.errorMessage = errorMessage;
    }

    return jobStore.update(id, patch);
  },
};
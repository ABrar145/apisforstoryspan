import { JobRecord, JobStatus, Clip } from "../types/job.types";

type JobInternal = JobRecord & { clips?: Clip[] };

const jobs = new Map<string, JobInternal>();

export const jobStore = {
  create(job: JobInternal) {
    jobs.set(job.jobId, job);
    return job;
  },

  get(jobId: string) {
    return jobs.get(jobId) ?? null;
  },

updateStatus(jobId: string, status: JobStatus, errorMessage?: string) {
  const job = jobs.get(jobId);
  if (!job) return null;

  const updated = {
    ...job,
    status,
    ...(errorMessage !== undefined ? { errorMessage } : {}),
  };

  jobs.set(jobId, updated);
  return updated;
},

  setClips(jobId: string, clips: Clip[]) {
    const job = jobs.get(jobId);
    if (!job) return null;
    const updated = { ...job, clips };
    jobs.set(jobId, updated);
    return updated;
  },

  all() {
    return Array.from(jobs.values());
  },
};
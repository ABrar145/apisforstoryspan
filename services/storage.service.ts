import crypto from "node:crypto";
import { Clip, createJobBody, JobRecord, JobStatus } from "../types/job.types";

const jobs = new Map<string, JobRecord>();

function nowIso() {
  return new Date().toISOString();
}

const statusFlow: JobStatus[] = [
  "QUEUED",
  "FETCHING",
  "SENDING_TO_VIZARD",
  "PROCESSING",
  "FINALIZING",
  "DONE",
];

function clampStatus(next: JobStatus | undefined): JobStatus {
  return next ?? "QUEUED";
}

export const vizardMock = {
  createJob(body: createJobBody): JobRecord {
    const jobId = crypto.randomUUID();

    const normalizedBody: createJobBody = {
      videoUrl: body.videoUrl,
      format: body.format ?? "9:16",
      targetDurationSeconds: body.targetDurationSeconds ?? 180,
      maxClips: body.maxClips ?? 5,
    };

    const record: JobRecord = {
      jobId,
      status: "QUEUED",
      createdAt: nowIso(),
      request: normalizedBody,
    };

    jobs.set(jobId, record);
    return record;
  },

  getJob(jobId: string): JobRecord | null {
    return jobs.get(jobId) ?? null;
  },

  advanceStatus(jobId: string): JobRecord | null {
    const job = jobs.get(jobId);
    if (!job) return null;

    if (job.status === "FAILED" || job.status === "DONE") return job;

    const idx = statusFlow.indexOf(job.status);

    // if somehow status got corrupted, reset safely
    if (idx === -1) {
      const updated: JobRecord = { ...job, status: "QUEUED" };
      jobs.set(jobId, updated);
      return updated;
    }

    const nextIndex = Math.min(idx + 1, statusFlow.length - 1);
    const next = clampStatus(statusFlow[nextIndex]);

    const updated: JobRecord = { ...job, status: next };
    jobs.set(jobId, updated);
    return updated;
  },

  getClips(jobId: string): { jobId: string; clips: Clip[] } | null {
    const job = jobs.get(jobId);
    if (!job) return null;

    if (job.status !== "DONE") {
      return { jobId, clips: [] };
    }

    const max = job.request.maxClips ?? 5;

    const clips: Clip[] = Array.from({ length: Math.min(max, 6) }, (_, i) => {
      const n = i + 1;
      return {
        id: `clip_${n}`,
        title: `Auto highlight ${n}`,
        downloadUrl: `http://localhost:4000/mock/${jobId}/clip_${n}.mp4`,
      };
    });

    return { jobId, clips };
  },
};
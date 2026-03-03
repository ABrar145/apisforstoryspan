import { jobStore } from "../store/job.store";
import { JobStatus } from "../types/job.types";

// Fake “Vizard polling”
const statusFlow: JobStatus[] = [
  "QUEUED",
  "FETCHING",
  "SENDING_TO_VIZARD",
  "PROCESSING",
  "FINALIZING",
  "DONE",
];

function nextStatus(current: JobStatus): JobStatus {
  const idx = statusFlow.indexOf(current);

  const next =
    statusFlow[Math.min(idx + 1, statusFlow.length - 1)];

  return next as JobStatus;
}

export function startJobPoller() {
  setInterval(() => {
    const jobs = jobStore.all();

    for (const job of jobs) {
      if (job.status === "DONE" || job.status === "FAILED") continue;

      const updatedStatus = nextStatus(job.status);
      jobStore.updateStatus(job.jobId, updatedStatus);

      
      if (updatedStatus === "DONE") {
        jobStore.setClips(job.jobId, [
          {
            id: "clip_1",
            title: "Key moment 1",
            
            downloadUrl: `http://localhost:4000/mock/${job.jobId}/clip_1.mp4`,
          },
          {
            id: "clip_2",
            title: "Key moment 2",
            downloadUrl: `http://localhost:4000/mock/${job.jobId}/clip_2.mp4`,
          },
        ]);
      }
    }
  }, 5000); // every 5 seconds
}
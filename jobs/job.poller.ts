// import { jobStore } from "../store/job.store";
// import { JobStatus } from "../types/job.types";
// import { vizardService } from "../services/vizard.service";

// function mapVizardToInternalStatus(vizardStatus: string): JobStatus {
//   switch (vizardStatus) {
//     case "queued":
//       return "QUEUED";
//     case "processing":
//       return "PROCESSING";
//     case "completed":
//     case "done":
//       return "DONE";
//     case "failed":
//       return "FAILED";
//     default:
//       // if Vizard returns something unexpected
//       return "PROCESSING";
//   }
// }

// export function startJobPoller() {
//   setInterval(async () => {
//     const jobs = jobStore.all();

//     for (const job of jobs) {
//       // Skip jobs that are finished
//       if (job.status === "DONE" || job.status === "FAILED") continue;

//       // If we haven't created a vizard job yet, skip
//       if (!job.vizardJobId) continue;

//       try {
//         // 1) Poll status from Vizard
//         const vStatus = await vizardService.getJobStatus(job.vizardJobId);
//         const internalStatus = mapVizardToInternalStatus(vStatus.status);

//         jobStore.updateStatus(job.jobId, internalStatus);

//         // 2) If DONE, fetch clips ONCE
//         if (internalStatus === "DONE") {
//           const current = jobStore.get(job.jobId);
//           const alreadyHasClips = (current?.clips?.length ?? 0) > 0;

//           if (!alreadyHasClips) {
//             const clipsResp = await vizardService.getJobClips(job.vizardJobId);

//             jobStore.setClips(
//               job.jobId,
//               clipsResp.clips.map((c) => ({
//                 id: c.id,
//                 title: c.title ?? "Clip",
//                 startSeconds: c.startSeconds ?? 0,
//                 endSeconds: c.endSeconds ?? 0,
//                 downloadUrl: c.downloadUrl, 
//               }))
//             );
//           }
//         }

//         // 3) If FAILED, store error message if provided
//         if (internalStatus === "FAILED") {
//           jobStore.updateStatus(job.jobId, "FAILED", "Vizard job failed");
//         }
//       } catch (err: any) {
//         // Network issues or temporary errors shouldn’t immediately fail jobs
//         jobStore.updateStatus(job.jobId, "PROCESSING", err?.message || "Polling error");
//       }
//     }
//   }, 5000);
// }
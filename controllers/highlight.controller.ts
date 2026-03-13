import { FastifyReply, FastifyRequest } from "fastify";
import crypto from "node:crypto";
import { jobStore } from "../store/job.store";
import type { VizardClient } from "../services/vizard.service";
import { VizardProfile } from "../config/vizard_config";

export function buildHighlightsController(vizard: VizardClient) {
  return {
    // POST /api/highlights/from-url
    async createFromUrl(
      req: FastifyRequest<{ Body: { videoUrl: string; experiment?: VizardProfile[] } }>,
      reply: FastifyReply
    ) {
      const jobId = crypto.randomUUID();
      const { videoUrl, experiment } = req.body;
       const selectedExperiments: VizardProfile[] =
        experiment && experiment.length > 0
          ? experiment
          : ["shortClips"];

      try {
        const results = [];

        for (const profile of selectedExperiments) {
          const jobId = crypto.randomUUID();

          jobStore.create("url-video", jobId);
          jobStore.setStatus(jobId, "SENDING_TO_VIZARD");

          try {
            const result = await vizard.createHighlightJob(videoUrl, profile);
            const vizardJobId = result.projectId ?? result.data?.projectId;

            if (!vizardJobId) {
              throw new Error("Vizard did not return projectId");
            }

        jobStore.update(jobId, { vizardJobId });
        jobStore.setStatus(jobId, "PROCESSING");
        results.push({
              profile,
              jobId,
              vizardJobId,
              status: "PROCESSING",
            });}

        catch (err: any) {
            const message = err?.response?.data ?? err?.message ?? "Unknown error";

            jobStore.setStatus(jobId, "FAILED", String(message));

            results.push({
              profile,
              jobId,
              status: "FAILED",
              error: message,
            });
          }
        }

        return reply.code(201).send({
          message: "Experimental jobs created",
          total: results.length,
          jobs: results,
        });
      } catch (err: any) {
  const status = err?.response?.status;         // axios HTTP status
  const data = err?.response?.data;             // axios response body
  const message = err?.message;

  req.log.error({ status, data, message }, "Vizard request failed");

  jobStore.setStatus(jobId, "FAILED", message ?? "Unknown error");

  return reply.code(status ?? 500).send({
    error: "Failed to create Vizard job",
    status,
    details: data ?? message,
  });
}
    },
  };
}


export function buildJobsController(vizard: VizardClient) {
  return {
    // GET /api/jobs/:jobId
    async getJob(req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) {
      const job = jobStore.get(req.params.jobId);
      if (!job) return reply.code(404).send({ error: "Job not found" });
      return reply.send(job);
    },

    // POST /api/jobs/:jobId/poll
    async poll(req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) {
      const job = jobStore.get(req.params.jobId);
      if (!job) return reply.code(404).send({ error: "Job not found" });
      if (!job.vizardJobId) return reply.code(400).send({ error: "No vizardJobId yet" });

      try {
        const statusRes = await vizard.getJobStatus(job.vizardJobId);

        // normalize status (depends on Vizard response)
        const status = statusRes.status ?? statusRes.state;

        if (status === "DONE") jobStore.setStatus(job.id, "FINALIZING");
        if (status === "FAILED") jobStore.setStatus(job.id, "FAILED", "Vizard failed");

        return reply.send(jobStore.get(job.id));
      } catch (err: any) {
        jobStore.setStatus(job.id, "FAILED", err?.message ?? "Polling error");
        return reply.code(500).send({ error: "Failed to poll status" });
      }
    },
  };
}

export function buildClipsController(vizard: VizardClient) {
  return {
    // POST /api/jobs/:jobId/clips/sync
    async syncClips(req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) {
      const job = jobStore.get(req.params.jobId);
      if (!job) return reply.code(404).send({ error: "Job not found" });
      if (!job.vizardJobId) return reply.code(400).send({ error: "No vizardJobId yet" });

      try {
        const clips = await vizard.getClips(job.vizardJobId);
        jobStore.update(job.id, { clips });

        jobStore.setStatus(job.id, "DONE");
        return reply.send(jobStore.get(job.id));
      } catch (err: any) {
        jobStore.setStatus(job.id, "FAILED", err?.message ?? "Clip sync error");
        return reply.code(500).send({ error: "Failed to retrieve clips" });
      }
    },
  };
}
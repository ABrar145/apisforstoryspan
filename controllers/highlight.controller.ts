import { FastifyReply, FastifyRequest } from "fastify";
import crypto from "node:crypto";
import { createJobBody } from "../types/job.types";
import { jobStore } from "../store/job.store";

export async function createHighlightJob(
  req: FastifyRequest<{ Body: createJobBody }>,
  reply: FastifyReply
) {
  const body = req.body;

  if (!body?.videoUrl || typeof body.videoUrl !== "string") {
    return reply.code(400).send({ error: "videoUrl is required (string)" });
  }

  const jobId = crypto.randomUUID();

  const job = jobStore.create({
    jobId,
    status: "QUEUED",
    createdAt: new Date().toISOString(),
    request: {
      videoUrl: body.videoUrl,
      format: body.format ?? "9:16",
      targetDurationSeconds: body.targetDurationSeconds ?? 180,
    },
  });

  return reply.code(201).send({
    jobId: job.jobId,
    status: job.status,
    createdAt: job.createdAt,
  });
}

export async function getJobStatus(
  req: FastifyRequest<{ Params: { jobId: string } }>,
  reply: FastifyReply
) {
  const { jobId } = req.params;
  const job = jobStore.get(jobId);

  if (!job) return reply.code(404).send({ error: "Job not found" });

  return reply.send({
    jobId: job.jobId,
    status: job.status,
    createdAt: job.createdAt,
    errorMessage: job.errorMessage,
  });
}

export async function getJobClips(
  req: FastifyRequest<{ Params: { jobId: string } }>,
  reply: FastifyReply
) {
  const { jobId } = req.params;
  const job = jobStore.get(jobId);

  if (!job) return reply.code(404).send({ error: "Job not found" });

  const clips = job.clips ?? [];

  return reply.send({
    jobId: job.jobId,
    status: job.status,
    clips,
    message:
      job.status === "DONE"
        ? "Clips ready"
        : "Clips not ready yet. Poll /status until DONE.",
  });
}
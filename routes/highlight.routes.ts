import { FastifyInstance } from "fastify";
import { createHighlightJob, getJobClips, getJobStatus } from "../controllers/highlight.controller";

export async function highlightRoutes(app: FastifyInstance) {
  app.post("/", createHighlightJob);
  app.get("/:jobId/status", getJobStatus);
  app.get("/:jobId/clips", getJobClips);
}
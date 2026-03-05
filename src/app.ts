import dotenv from "dotenv";
import Fastify, { FastifyInstance } from "fastify";


import { vizardService } from "../services/vizard.service";
import { buildHighlightsController, buildJobsController, buildClipsController, } from "../controllers/highlight.controller";

dotenv.config();

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: true });

  // Health check
  app.get("/health", async () => ({ ok: true, service: "storyspan-api" }));

  const highlights = buildHighlightsController(vizardService);
  const jobs = buildJobsController(vizardService);
  const clips = buildClipsController(vizardService);

  // Routes
  app.register(async function apiRoutes(api) {
    // Highlights
    api.post("/api/highlights/from-url", highlights.createFromUrl);

    // Jobs
    api.get("/api/jobs/:jobId", jobs.getJob);
    api.post("/api/jobs/:jobId/poll", jobs.poll);

    // Clips
    api.post("/api/jobs/:jobId/clips/sync", clips.syncClips);
  });

  // Global error handler
  app.setErrorHandler((err, req, reply) => {
    req.log.error(err);
    reply.code(500).send({ error: "Server error" });
  });

  return app;
}
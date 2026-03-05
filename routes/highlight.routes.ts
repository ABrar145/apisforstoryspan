import { FastifyInstance } from "fastify";
import { vizardService } from "../services/vizard.service";
import { buildHighlightsController, buildJobsController, buildClipsController, } from "../controllers/highlight.controller";

export async function highlightRoutes(app: FastifyInstance) {
  const highlights = buildHighlightsController(vizardService);
  const jobs = buildJobsController(vizardService);
  const clips = buildClipsController(vizardService);

  // Highlights
  app.post("/from-url", highlights.createFromUrl);

  // Jobs
  app.get("/jobs/:jobId", jobs.getJob);
  app.post("/jobs/:jobId/poll", jobs.poll);

  // Clips
  app.post("/jobs/:jobId/clips/sync", clips.syncClips);
}
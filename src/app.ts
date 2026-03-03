import Fastify from "fastify";
import cors from "@fastify/cors";
import { highlightRoutes } from "../routes/highlight.routes";
import { startJobPoller } from "../jobs/job.poller";

export async function buildApp() {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: true });

  app.get("/", async () => ({
  ok: true,
  message: "StorySpan API is running",
  health: "/health",
  highlights: "/api/highlights"
}));

app.get("/mock/:jobId/:clipName", async (req, reply) => {
  return reply.send({
    ok: true,
    message: "Mock clip endpoint. Not a real video yet.",
    params: req.params,
  });
});

  await app.register(highlightRoutes, { prefix: "/api/highlights" });
  startJobPoller();
  return app;
}
import { buildApp } from "./app";

async function start() {
  const app = await buildApp();
  const port = Number(process.env.PORT || 4000);

  try {
    await app.listen({ port, host: "0.0.0.0" });
    app.log.info(`Server running on http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
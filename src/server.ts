import dotenv from "dotenv";
dotenv.config();

import { buildApp } from "./app";

async function start() {
  const app = buildApp();

  await app.listen({
    port: Number(process.env.PORT ?? 4000),
    host: "0.0.0.0"
  });
}

start();
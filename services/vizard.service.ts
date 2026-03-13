import axios from "axios";
import { vizardConfig, VizardProfile  } from "../config/vizard_config";
import { profile } from "node:console";

const API_KEY = process.env.VIZARD_API_KEY;
const BASE_URL = "https://elb-api.vizard.ai";

if (!API_KEY) {
  throw new Error("Missing VIZARD_API_KEY in .env");
}

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    VIZARDAI_API_KEY: API_KEY,
  },
});

export const vizardService = {
  async createHighlightJob(videoUrl: string, experiment: VizardProfile) {
    const payload = {
      ...vizardConfig.experiments[experiment],
      videoUrl
    };

    const res = await client.post(
      "/hvizard-server-front/open-api/v1/project/create",
      payload
    );

    return res.data; 
  },

  async getJobStatus(projectId: string) {
    const res = await client.get(
      `/hvizard-server-front/open-api/v1/project/query/${projectId}`
    );
    return res.data;
  },

  async getClips(projectId: string) {
  const res = await client.get(
    `/hvizard-server-front/open-api/v1/project/query/${projectId}`
  );

  console.log("Vizard response:", res.data);

  return res.data;
}
};

export type VizardClient = typeof vizardService;
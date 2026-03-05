import axios from "axios";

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
  async createHighlightJob(videoUrl: string) {
    const payload = {
      lang: "en",
      preferLength: [0],
      videoUrl,
      videoType: 2,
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
    return res.data;
  },
};

export type VizardClient = typeof vizardService;
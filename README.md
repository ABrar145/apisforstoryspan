Instructions for retrieving request/reply from POSTMAN.

Dependencies:
npm install --fastify
            --dotenv
            --axios
            --typescript
            --ts-node-dev

Environment Variables:
create dotenev file route directory

PORT=4000
VIZARD_BASE_URL=https://elb-api.vizard.ai
VIZARD_API_KEY="VIZARD_API_KEY"

// Start the server
npm run dev
Server will start on http://localhost:4000

// API Endpoints
--healthcheck GET /health/
response:
{
    "ok": true,
    "service": "storyspan-api"
}

--Create Highlight Job:
POST /api/highlights/from-url/
request body(JSON):
{
  "videoUrl": "https://example.com/video.mp4"
}
reponse:
{
  "jobId": "uuid",
  "status": "PROCESSING",
  "vizardJobId": 28752182
}

--Check Job Status:
POST /api/jobs/{jobId}/pull/
response:
{
  "id": "12345",
  "status": "PROCESSING"
}

-- Possible Statuses
QUEUED = job created
PROCESSING = vizard is processing
DONE = clips retrieved
FAIL = error occurred

-- Retrieved Clips
POST /api/jobs/{jobId}/clips/sync/
reponse:
{
  "status": "DONE",
  "clips": [
    {
      "videoUrl": "https://cdn.vizard.ai/clip1.mp4"
    },
    {
      "videoUrl": "https://cdn.vizard.ai/clip2.mp4"
    }
  ]
}

--Processing Workflow
1. User submits videos via URL.
2. Backend sends to Vizard.
3. Vizard processes video.
4. Backend polls status.
5. Backend retrives the clips.
6. Clips returned to frontend.

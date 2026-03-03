export type JobStatus = | "QUEUED" |"FETCHING" | "SENDING_TO_VIZARD" | "PROCESSING" | "FINALIZING" | "DONE" |"FAILED" ;

export type createJobBody = {
    videoUrl: string;
    format?: "9:16" | "16:9";
    targetDurationSeconds?: number;
    maxClips?: number;
}

export type Clip = {
    id: string;
    title: string;
    downloadUrl: String;
}

export type JobRecord = {
    jobId: string;
    vizardJobId?: string;
    status: JobStatus;
    createdAt: string;
    request: createJobBody;
    errorMessage?: string;
}
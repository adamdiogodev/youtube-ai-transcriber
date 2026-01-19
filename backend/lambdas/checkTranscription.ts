import {
  TranscribeClient,
  GetTranscriptionJobCommand,
} from "@aws-sdk/client-transcribe";

const transcribe = new TranscribeClient({});

export const handler = async (event: any) => {
  const { jobId, transcriptionJobName } = event;
  const response = await transcribe.send(
    new GetTranscriptionJobCommand({ TranscriptionJobName: transcriptionJobName })
  );

  const status = response.TranscriptionJob?.TranscriptionJobStatus || "FAILED";

  if (status === "COMPLETED") {
    return {
      status,
      transcriptS3Key: `transcripts/${jobId}.json`,
    };
  }

  if (status === "FAILED") {
    return { status, errorMessage: response.TranscriptionJob?.FailureReason };
  }

  return { status };
};

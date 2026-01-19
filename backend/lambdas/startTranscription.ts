import {
  TranscribeClient,
  StartTranscriptionJobCommand,
} from "@aws-sdk/client-transcribe";

const transcribe = new TranscribeClient({});

export const handler = async (event: any) => {
  const { jobId, audioS3Key } = event;
  const jobName = `yt-${jobId}`;
  const mediaUri = `s3://${process.env.S3_AUDIO_BUCKET}/${audioS3Key}`;

  await transcribe.send(
    new StartTranscriptionJobCommand({
      TranscriptionJobName: jobName,
      LanguageCode: "pt-BR",
      MediaFormat: "mp3",
      Media: { MediaFileUri: mediaUri },
      OutputBucketName: process.env.TRANSCRIBE_OUTPUT_BUCKET,
      OutputKey: `transcripts/${jobId}.json`,
    })
  );

  return { transcriptionJobName: jobName };
};

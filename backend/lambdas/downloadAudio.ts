import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import ytdl from "ytdl-core";

const s3 = new S3Client({});

const streamToBuffer = async (stream: NodeJS.ReadableStream) => {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
};

export const handler = async (event: any) => {
  const { jobId, youtubeUrl } = event;
  const audioKey = `audio/${jobId}.mp3`;

  const audioStream = ytdl(youtubeUrl, { filter: "audioonly", quality: "highestaudio" });
  const audioBuffer = await streamToBuffer(audioStream);

  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.S3_AUDIO_BUCKET,
      Key: audioKey,
      Body: audioBuffer,
      ContentType: "audio/mpeg",
    })
  );

  return { audioS3Key: audioKey };
};

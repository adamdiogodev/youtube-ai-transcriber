import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const s3 = new S3Client({});
const bedrock = new BedrockRuntimeClient({});

const streamToString = async (stream: NodeJS.ReadableStream) => {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf-8");
};

const buildPrompt = (transcript: string) => `
Voce e um analista senior de conteudo. Gere respostas em portugues.

TRANSCRICAO:
${transcript}

TAREFAS:
1) Resumo em ate 8 linhas
2) Topicos principais (bullet points)
3) Highlights com timestamps aproximados
4) 5 perguntas e respostas sobre o conteudo

Responda em JSON com as chaves:
summary, topics, highlights, qa
`;

export const handler = async (event: any) => {
  const { jobId, transcriptS3Key } = event;
  const transcriptObject = await s3.send(
    new GetObjectCommand({
      Bucket: process.env.TRANSCRIBE_OUTPUT_BUCKET,
      Key: transcriptS3Key,
    })
  );

  const rawTranscript = await streamToString(transcriptObject.Body as NodeJS.ReadableStream);
  const transcriptJson = JSON.parse(rawTranscript);
  const transcriptText = transcriptJson.results?.transcripts?.[0]?.transcript || "";

  const prompt = buildPrompt(transcriptText);
  const modelId = process.env.BEDROCK_MODEL_ID || "";

  const response = await bedrock.send(
    new InvokeModelCommand({
      modelId,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1200,
        temperature: 0.2,
        messages: [{ role: "user", content: prompt }],
      }),
    })
  );

  const responseBody = JSON.parse(Buffer.from(response.body).toString("utf-8"));
  const content = responseBody?.content?.[0]?.text || "{}";
  const insights = JSON.parse(content);

  const resultsKey = `results/${jobId}.json`;
  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.S3_RESULTS_BUCKET,
      Key: resultsKey,
      Body: JSON.stringify({ transcript: transcriptText, insights }),
      ContentType: "application/json",
    })
  );

  return { resultsS3Key: resultsKey };
};

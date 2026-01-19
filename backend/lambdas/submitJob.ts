import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import {
  SFNClient,
  StartExecutionCommand,
} from "@aws-sdk/client-sfn";
import { randomUUID } from "crypto";

const ddb = new DynamoDBClient({});
const sfn = new SFNClient({});

export const handler = async (event: any) => {
  const body = JSON.parse(event.body || "{}");
  const youtubeUrl = String(body.youtubeUrl || "").trim();

  if (!youtubeUrl) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "URL do YouTube obrigatoria." }),
    };
  }

  const jobId = randomUUID();
  const now = new Date().toISOString();

  await ddb.send(
    new PutItemCommand({
      TableName: process.env.DYNAMODB_TABLE,
      Item: {
        jobId: { S: jobId },
        youtubeUrl: { S: youtubeUrl },
        status: { S: "PENDING" },
        createdAt: { S: now },
        updatedAt: { S: now },
      },
    })
  );

  await sfn.send(
    new StartExecutionCommand({
      stateMachineArn: process.env.STATE_MACHINE_ARN,
      input: JSON.stringify({ jobId, youtubeUrl }),
    })
  );

  return {
    statusCode: 202,
    body: JSON.stringify({ jobId }),
  };
};

import { DynamoDBClient, UpdateItemCommand } from "@aws-sdk/client-dynamodb";

const ddb = new DynamoDBClient({});

export const handler = async (event: any) => {
  const { jobId, audioS3Key, transcriptS3Key, resultsS3Key } = event;
  const now = new Date().toISOString();

  await ddb.send(
    new UpdateItemCommand({
      TableName: process.env.DYNAMODB_TABLE,
      Key: { jobId: { S: jobId } },
      UpdateExpression:
        "SET #status = :status, updatedAt = :updatedAt, audioS3Key = :audioS3Key, transcriptS3Key = :transcriptS3Key, resultsS3Key = :resultsS3Key",
      ExpressionAttributeNames: { "#status": "status" },
      ExpressionAttributeValues: {
        ":status": { S: "COMPLETED" },
        ":updatedAt": { S: now },
        ":audioS3Key": { S: audioS3Key },
        ":transcriptS3Key": { S: transcriptS3Key },
        ":resultsS3Key": { S: resultsS3Key },
      },
    })
  );

  return { ok: true };
};

import { PutItemCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";
import { v4 as uuidv4 } from "uuid";

export const handler = async (event) => {
  try {
    const message = JSON.parse(event.body);

    if (!message.username || !message.text) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Username och text är obligatoriska.",
        }),
      };
    }

    const messageId = uuidv4(); 
    const createdAt = new Date().toISOString();
    const gsiKey = "ALL_MESSAGES";

    const command = new PutItemCommand({
      TableName: "shuiTable",
      Item: {
        pk: { S: message.username },
        sk: { S: messageId },
        text: { S: message.text },
        createdAt: { S: createdAt },
        GSIPK: { S: gsiKey },
        GSISK: { S: createdAt },
      },
    });

    await client.send(command);

    return {
      statusCode: 201,
      body: JSON.stringify({
        message: "Meddelande postat!",
        data: {
          id: messageId,
          username: message.username,
          text: message.text,
          createdAt,
        },
      }),
    };
  } catch (error) {
    console.error("Fel vid postning av meddelande:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internt serverfel." }),
    };
  }
};

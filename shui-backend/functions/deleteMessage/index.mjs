import { DeleteItemCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";

export const handler = async (event) => {
  try {
    const { username, id } = event.pathParameters;
    
    if (!username || !id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Användarnamn och tidsstämpel är obligatoriska." }),
      };
    }

    const command = new DeleteItemCommand({
      TableName: "shuiTable",
      Key: {
        pk: { S: username },
        sk: { S: id },
      },
    });

    await client.send(command);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Meddelande raderat." }),
    };

  } catch (error) {
    console.error("Fel vid radering av meddelande:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internt serverfel." }),
    };
  }
};
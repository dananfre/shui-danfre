import { QueryCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";

export const handler = async (event) => {
  try {
    const { username } = event.pathParameters; 

    if (!username) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Användarnamn är obligatoriskt." }),
      };
    }

    const command = new QueryCommand({
      TableName: "shuiTable",
      KeyConditionExpression: "pk = :pkValue", 
      ExpressionAttributeValues: {
        ":pkValue": { S: username }, 
      }, 
    });

    const result = await client.send(command);

    const cleanItems = result.Items.map((item) => ({
      id: item.sk.S,
      username: item.pk.S,
      createdAt: item.createdAt.S,
      text: item.text.S,
    }));

    if (cleanItems.length === 0) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: "Inga meddelanden hittades för denna användare." }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(cleanItems),
    };

  } catch (error) {
    console.error("Fel vid hämtning av meddelanden:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internt serverfel." }),
    };
  }
};
import { QueryCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";

export const handler = async (event) => {
  try {
    const { username, id } = event.pathParameters; 

    if (!username || !id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Username och id är obligatoriska. Du kan inte ändra på ett meddelande som inte finns!" }),
      };
    }

    const command = new QueryCommand({
      TableName: "shuiTable",
      KeyConditionExpression: "pk = :pkValue AND sk = :skValue",
      ExpressionAttributeValues: {
        ":pkValue": { S: username }, 
        ":skValue": { S: id },
      },
    });

    const result = await client.send(command);

    const item = result.Items[0]; 

    if (!item) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: "Meddelandet hittades inte." }),
      };
    }

    const cleanItem = {
      pk: item.pk.S,
      sk: item.sk.S,
      text: item.text.S,
    };

    return {
      statusCode: 200,
      body: JSON.stringify(cleanItem),
    };

  } catch (error) {
    console.error("Fel vid hämtning av meddelande:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internt serverfel." }),
    };
  }
};
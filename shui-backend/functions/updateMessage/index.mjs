import { UpdateItemCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";

export const handler = async (event) => {
  try {
    const { username, id } = event.pathParameters;
    const body = JSON.parse(event.body);

    if (!username || !id || !body.text) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Användarnamn, id och text är obligatoriska." }),
      };
    }

    const command = new UpdateItemCommand({ 
      TableName: "shuiTable",
      Key: {
        pk: { S: username }, 
        sk: { S: id },
      },
      UpdateExpression: "SET #text = :newText, modifiedAt = :modifiedAt",
      ExpressionAttributeNames: {
        "#text": "text",
      },
      ExpressionAttributeValues: {
        ":newText": { S: body.text },
        ":modifiedAt": { S: new Date().toISOString() },
      },
      ReturnValues: "ALL_NEW", 
    });

    const result = await client.send(command); 

    // Funktionen omvandlar DynamoDB's taggade format till ett rent JSON-objekt
    const unmarshall = (item) => {
      if (!item) return null;
      const unmarshalledItem = {};
      for (const key in item) {
        if (item[key].S) unmarshalledItem[key] = item[key].S;
        if (item[key].N) unmarshalledItem[key] = Number(item[key].N);
      }
      return unmarshalledItem;
    };

    const updatedMessage = unmarshall(result.Attributes);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `Meddelande för ${username} uppdaterat`,
        updatedMessage: updatedMessage,
      }),
    };
  } catch (error) {
    console.error("Fel vid uppdatering av meddelande:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internt serverfel." }),
    };
  }
};
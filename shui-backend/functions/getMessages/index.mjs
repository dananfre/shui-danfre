import { QueryCommand } from "@aws-sdk/client-dynamodb";
import { client } from "../../services/db.mjs";

export const handler = async (event) => {
    try {
        const gsiKey = "ALL_MESSAGES";
        
        const command = new QueryCommand({
            TableName: "shuiTable",
            IndexName: "AllMessagesIndex", 
            KeyConditionExpression: "GSIPK = :gsiKey",
            ExpressionAttributeValues: {
                ":gsiKey": { S: gsiKey },
            },
            ScanIndexForward: false,
        });

        const result = await client.send(command);

        const messages = result.Items.map((item) => ({
            id: item.sk.S,
            username: item.pk.S,
            createdAt: item.createdAt.S,
            text: item.text.S,
        }));

        return {
            statusCode: 200,
            body: JSON.stringify(messages),
        }
    } catch (error) {
        console.error("Fel vid hämtning av meddelanden:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: "Internt serverfel." }),
        };    
    }
}
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {
    const category = event.queryStringParameters?.category;
    let command;
    
    if (category) {
      command = new QueryCommand({
        TableName: 'Products110420251712',
        IndexName: 'CategoryIndex110420251712',
        KeyConditionExpression: 'category = :category',
        ExpressionAttributeValues: { ':category': category }
      });
    } else {
      command = new ScanCommand({
        TableName: 'Products110420251712'
      });
    }
    
    const result = await docClient.send(command);
    
    return {
      statusCode: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      },
      body: JSON.stringify({
        success: true,
        data: result.Items,
        count: result.Items.length
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: error.message }
      })
    };
  }
};

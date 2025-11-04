import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ProductApiStack110420251712 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable110420251712', {
      tableName: 'Products110420251712',
      partitionKey: { name: 'product_id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // GSI for category filtering
    productsTable.addGlobalSecondaryIndex({
      indexName: 'CategoryIndex110420251712',
      partitionKey: { name: 'category', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction110420251712', {
      functionName: 'GetProducts110420251712',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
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
        TableName: process.env.TABLE_NAME,
        IndexName: process.env.GSI_NAME,
        KeyConditionExpression: 'category = :category',
        ExpressionAttributeValues: { ':category': category }
      });
    } else {
      command = new ScanCommand({
        TableName: process.env.TABLE_NAME
      });
    }
    
    const result = await docClient.send(command);
    
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        data: result.Items,
        count: result.Items.length
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: error.message }
      })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: productsTable.tableName,
        GSI_NAME: 'CategoryIndex110420251712'
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 512,
    });

    const getProductByIdFunction = new lambda.Function(this, 'GetProductByIdFunction110420251712', {
      functionName: 'GetProductById110420251712',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {
    const productId = event.pathParameters?.id;
    
    if (!productId) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: { code: 'MISSING_PARAMETER', message: 'Product ID is required' }
        })
      };
    }
    
    const command = new GetCommand({
      TableName: process.env.TABLE_NAME,
      Key: { product_id: productId }
    });
    
    const result = await docClient.send(command);
    
    if (!result.Item) {
      return {
        statusCode: 404,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: { code: 'PRODUCT_NOT_FOUND', message: \`Product with ID \${productId} not found\` }
        })
      };
    }
    
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        data: result.Item
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { code: 'INTERNAL_ERROR', message: error.message }
      })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.seconds(30),
      memorySize: 512,
    });

    // Grant DynamoDB permissions
    productsTable.grantReadData(getProductsFunction);
    productsTable.grantReadData(getProductByIdFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi110420251712', {
      restApiName: 'ProductApi110420251712',
      description: 'Product API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    const productById = products.addResource('{id}');
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Custom resource for data initialization
    const initDataFunction = new lambda.Function(this, 'InitDataFunction110420251712', {
      functionName: 'InitData110420251712',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    product_id: 'PROD-001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    brand: 'TechBrand',
    attributes: { color: 'Black', wireless: true, battery_life: '20 hours', price: 99.99, weight: '250g' },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-002',
    name: 'Gaming Laptop',
    category: 'Electronics',
    brand: 'GameTech',
    attributes: { screen_size: '15.6 inch', ram: '16GB', storage: '512GB SSD', price: 1299.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-003',
    name: 'Cotton T-Shirt',
    category: 'Clothing',
    brand: 'FashionCo',
    attributes: { material: '100% Cotton', sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Blue'], price: 19.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-004',
    name: 'Running Shoes',
    category: 'Clothing',
    brand: 'SportWear',
    attributes: { type: 'Running', sizes: [7, 8, 9, 10, 11], color: 'Blue', price: 89.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-005',
    name: 'Office Chair',
    category: 'Furniture',
    brand: 'ComfortSeating',
    attributes: { material: 'Leather', adjustable: true, color: 'Black', price: 249.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-006',
    name: 'JavaScript Guide',
    category: 'Books',
    brand: 'TechBooks',
    attributes: { pages: 450, format: 'Paperback', isbn: '978-1234567890', price: 39.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-007',
    name: 'Smartphone',
    category: 'Electronics',
    brand: 'MobileTech',
    attributes: { screen_size: '6.1 inch', storage: '128GB', camera: '12MP', price: 699.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-008',
    name: 'Winter Jacket',
    category: 'Clothing',
    brand: 'WarmWear',
    attributes: { material: 'Down', waterproof: true, sizes: ['S', 'M', 'L'], price: 149.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-009',
    name: 'Garden Tool Set',
    category: 'Garden',
    brand: 'GreenThumb',
    attributes: { pieces: 5, material: 'Steel', includes: ['Shovel', 'Rake', 'Hoe'], price: 79.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-010',
    name: 'Cooking Pot',
    category: 'Kitchen',
    brand: 'ChefWare',
    attributes: { material: 'Stainless Steel', capacity: '3L', dishwasher_safe: true, price: 49.99 },
    created_at: new Date().toISOString()
  }
];

exports.handler = async (event) => {
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: product
      }));
    }
    
    return {
      Status: 'SUCCESS',
      Data: { message: 'Sample data inserted successfully' }
    };
  } catch (error) {
    return {
      Status: 'FAILED',
      Reason: error.message
    };
  }
};
      `),
      environment: {
        TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.minutes(5),
    });

    productsTable.grantWriteData(initDataFunction);

    // Custom resource to trigger data initialization
    new cdk.CustomResource(this, 'InitDataResource110420251712', {
      serviceToken: initDataFunction.functionArn,
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL'
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name'
    });
  }
}

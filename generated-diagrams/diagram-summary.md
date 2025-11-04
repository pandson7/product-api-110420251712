# Product API Architecture Diagrams

## Generated Diagrams

### 1. Product API Architecture (High-Level)
- **File**: `product-api-architecture.png`
- **Description**: High-level serverless architecture showing the main components
- **Components**:
  - Client/User interface
  - API Gateway (REST API)
  - Lambda Functions (getProducts, getProductById)
  - DynamoDB Products Table with Category GSI

### 2. Product API Detailed Flow
- **File**: `product-api-detailed-flow.png`
- **Description**: Detailed architecture with API endpoints and data flow
- **Components**:
  - Client Application
  - API Gateway with specific endpoints:
    - GET /products (list all)
    - GET /products/{id} (get by ID)
    - GET /products?category={category} (filter by category)
  - Lambda Functions with specifications (Node.js 18.x, 512MB, 30s timeout)
  - DynamoDB Products Table with Primary Key and Category GSI
  - IAM Role for Lambda execution permissions

## Architecture Summary

The Product API follows a serverless architecture pattern using:

1. **API Gateway**: Exposes REST endpoints with request validation, CORS, and throttling
2. **AWS Lambda**: Two functions handle product operations with proper resource allocation
3. **DynamoDB**: NoSQL database with Products table and Category GSI for efficient filtering
4. **IAM**: Least privilege access for Lambda functions to DynamoDB

## Key Features

- **Scalability**: Serverless components auto-scale based on demand
- **Cost-Effective**: Pay-per-use pricing model
- **Security**: IAM roles with minimal required permissions
- **Performance**: DynamoDB GSI enables efficient category-based queries
- **Reliability**: Managed AWS services with built-in redundancy

## API Endpoints

- `GET /products` - List all products
- `GET /products/{id}` - Get product by ID
- `GET /products?category={category}` - Filter products by category

All endpoints return JSON responses with success/error status and appropriate data structures.

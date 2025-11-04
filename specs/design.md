# Design Document

## Architecture Overview

The Product API system follows a serverless architecture using AWS services to provide a scalable and cost-effective solution for product data management.

## System Components

### 1. API Gateway
- **Purpose**: Expose REST endpoints for product operations
- **Endpoints**:
  - `GET /products` - List all products
  - `GET /products/{id}` - Get product by ID
  - `GET /products?category={category}` - Filter products by category
- **Features**: Request validation, CORS support, throttling

### 2. AWS Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handle product listing and filtering
  - `getProductById` - Handle single product retrieval
- **Configuration**: 512MB memory, 30-second timeout

### 3. DynamoDB Database
- **Table Name**: `Products`
- **Primary Key**: `product_id` (String)
- **Attributes**:
  - `product_id` (String) - Unique identifier
  - `name` (String) - Product name
  - `category` (String) - Product category
  - `brand` (String) - Product brand
  - `attributes` (Map) - Flexible JSON attributes
  - `created_at` (String) - ISO timestamp
- **Indexes**: GSI on `category` for filtering

## Data Model

### Product Schema
```json
{
  "product_id": "PROD-001",
  "name": "Wireless Headphones",
  "category": "Electronics",
  "brand": "TechBrand",
  "attributes": {
    "color": "Black",
    "wireless": true,
    "battery_life": "20 hours",
    "price": 99.99,
    "weight": "250g"
  },
  "created_at": "2024-11-04T22:14:27.513Z"
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": [...],
  "count": 10
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID PROD-999 not found"
  }
}
```

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: REST API with resource definitions
- **Lambda Functions**: With proper IAM roles and environment variables
- **DynamoDB Table**: With GSI and sample data initialization
- **IAM Roles**: Least privilege access for Lambda to DynamoDB

## Sample Data

The system will include 10 sample products across different categories:
- Electronics (headphones, smartphones, laptops)
- Clothing (shirts, shoes, jackets)
- Home & Garden (furniture, tools, decor)
- Books (fiction, technical, educational)

## Security Considerations

- **IAM Roles**: Lambda functions have minimal required permissions
- **API Gateway**: Request validation and rate limiting
- **DynamoDB**: Encryption at rest enabled
- **Environment Variables**: Sensitive configuration stored securely

## Deployment Strategy

1. **CDK Deployment**: Single stack deployment
2. **Database Initialization**: Automated sample data population
3. **API Testing**: Automated endpoint validation
4. **Local Development**: CDK local testing capabilities

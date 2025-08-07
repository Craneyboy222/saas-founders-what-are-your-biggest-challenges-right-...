# API Endpoints Documentation

## User Registration and Authentication

### POST /api/register
- **Description**: Register a new user.
- **Request**:
  - `name`: string (required)
  - `email`: string (required, email format)
  - `password`: string (required)
- **Response**:
  - `201`: User created successfully.
  - `400`: Invalid input.

### POST /api/login
- **Description**: Authenticate a user.
- **Request**:
  - `email`: string (required, email format)
  - `password`: string (required)
- **Response**:
  - `200`: Authentication successful.
  - `401`: Unauthorized.

## Customer Management

### GET /api/customers
- **Description**: Retrieve customer list.
- **Response**:
  - `200`: List of customers.

## Campaign Management

### POST /api/campaigns
- **Description**: Create a new marketing campaign.
- **Request**:
  - `name`: string (required)
  - `description`: string
  - `segment`: string
  - `status`: string
- **Response**:
  - `201`: Campaign created successfully.

### GET /api/campaigns/:id
- **Description**: Get campaign details.
- **Response**:
  - `200`: Campaign details.

## Analytics

### GET /api/analytics
- **Description**: Fetch analytics data.
- **Response**:
  - `200`: Analytics data.

## Integrations

### POST /api/integrations
- **Description**: Add a new integration.
- **Request**:
  - `platform`: string (required)
  - `apiKey`: string (required)
- **Response**:
  - `201`: Integration added successfully.

### GET /api/integrations
- **Description**: List all integrations.
- **Response**:
  - `200`: List of integrations.
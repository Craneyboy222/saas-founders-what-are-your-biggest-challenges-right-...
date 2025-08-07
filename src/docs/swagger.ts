import { SwaggerUI } from 'swagger-typescript';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Enterprise Application API',
    version: '1.0.0',
    description: 'API documentation for the enterprise application.'
  },
  servers: [
    {
      url: 'https://api.enterpriseapp.com/v1',
      description: 'Production server'
    }
  ],
  paths: {
    '/api/register': {
      post: {
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' }
                },
                required: ['name', 'email', 'password']
              }
            }
          }
        },
        responses: {
          '201': { description: 'User created successfully' },
          '400': { description: 'Invalid input' }
        }
      }
    },
    '/api/login': {
      post: {
        summary: 'Authenticate a user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' }
                },
                required: ['email', 'password']
              }
            }
          }
        },
        responses: {
          '200': { description: 'Authentication successful' },
          '401': { description: 'Unauthorized' }
        }
      }
    }
    // Additional paths to be added for other endpoints
  }
};

export default swaggerDocument;
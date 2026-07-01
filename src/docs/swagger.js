import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Pedidos - Loja Virtual',
      version: '1.0.0',
      description: 'API REST event-driven para gerenciamento de pedidos.',
    },
    servers: [{ url: '/api/v1', description: 'API server' }],
  },
  apis: ['./src/routes/*.js'],
});

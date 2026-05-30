import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import path from 'path';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Eigen test',
            version: '1.0.0',
            description: 'API Documentation for Library system (Members, Books, Borrow/Return)',
        },
        servers: [
            {
                url: 'http://localhost:8080/api', 
                description: 'Development server',
            },
        ],
        paths: {
            '/books': {
                get: {
                    summary: 'Get all books',
                    description: 'Shows all existing books and quantities.',
                    tags: ['Books'],
                    responses: {
                        '200': { description: 'Successful response' }
                    }
                }
            },
            '/members': {
                get: {
                    summary: 'Get all members',
                    description: 'Shows all existing members and their borrowed books count.',
                    tags: ['Members'],
                    responses: {
                        '200': { description: 'Successful response' }
                    }
                }
            },
            '/borrows': {
                post: {
                    summary: 'Borrow a book',
                    tags: ['Transactions'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['memberCode', 'bookCode'],
                                    properties: {
                                        memberCode: { type: 'string', example: 'M001' },
                                        bookCode: { type: 'string', example: 'JK-45' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        '201': { description: 'Book borrowed successfully' },
                        '400': { description: 'Validation error or Rule violation' },
                        '403': { description: 'Member is penalized' },
                        '404': { description: 'Not found' }
                    }
                }
            },
            '/borrows/return': {
                post: {
                    summary: 'Return a book',
                    tags: ['Transactions'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['memberCode', 'bookCode'],
                                    properties: {
                                        memberCode: { type: 'string', example: 'M001' },
                                        bookCode: { type: 'string', example: 'JK-45' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        '200': { description: 'Book returned successfully' },
                        '404': { description: 'Borrow record not found' }
                    }
                }
            }
        }
    },
    apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

export const setupSwagger = (app: Express) => {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    console.log('Swagger Docs available at http://localhost:8080/api-docs');
};
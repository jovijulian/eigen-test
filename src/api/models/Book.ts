import { Model } from '../../config/database';

export class Book extends Model {
    code!: string;
    title!: string;
    author!: string;
    stock!: number;

    static get tableName() {
        return 'books';
    }

    static get idColumn() {
        return 'code';
    }

    static get jsonSchema() {
        return {
            type: 'object',
            required: ['code', 'title', 'author'],
            properties: {
                code: { type: 'string', minLength: 1, maxLength: 50 },
                title: { type: 'string', minLength: 1, maxLength: 255 },
                author: { type: 'string', minLength: 1, maxLength: 255 },
                stock: { type: 'integer', default: 1 }
            }
        };
    }
}
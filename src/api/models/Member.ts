import { Model } from '../../config/database';

export class Member extends Model {
    code!: string;
    name!: string;
    penalty_until!: string | null;

    static get tableName() {
        return 'members';
    }

    static get idColumn() {
        return 'code';
    }

    static get jsonSchema() {
        return {
            type: 'object',
            required: ['code', 'name'],
            properties: {
                code: { type: 'string', minLength: 1, maxLength: 50 },
                name: { type: 'string', minLength: 1, maxLength: 255 },
                penalty_until: { type: ['string', 'null'], format: 'date-time' }
            }
        };
    }
}
import { Model } from '../../config/database';
import { Book } from './Book';
import { Member } from './Member';

export class BorrowRecord extends Model {
    id!: number;
    member_code!: string;
    book_code!: string;
    borrowed_at!: string;
    returned_at!: string | null;

    static get tableName() {
        return 'borrow_records';
    }

    static get jsonSchema() {
        return {
            type: 'object',
            required: ['member_code', 'book_code'],
            properties: {
                id: { type: 'integer' },
                member_code: { type: 'string', maxLength: 50 },
                book_code: { type: 'string', maxLength: 50 },
                borrowed_at: { type: 'string', format: 'date-time' },
                returned_at: { type: ['string', 'null'], format: 'date-time' }
            }
        };
    }

    static get relationMappings() {
        return {
            member: {
                relation: Model.BelongsToOneRelation,
                modelClass: Member,
                join: {
                    from: 'borrow_records.member_code',
                    to: 'members.code'
                }
            },
            book: {
                relation: Model.BelongsToOneRelation,
                modelClass: Book,
                join: {
                    from: 'borrow_records.book_code',
                    to: 'books.code'
                }
            }
        };
    }
}
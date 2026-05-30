import { BaseRepository } from './base.repository';
import { Book } from '../models/Book';
import type { Transaction } from 'objection';

class BookRepository extends BaseRepository<Book> {
    constructor() {
        super(Book);
    }

    async findAllWithAvailableQty(trx?: Transaction) {
        return Book.query(trx)
            .select(
                'code',
                'title',
                'author',
                Book.raw('stock - COALESCE((SELECT COUNT(*) FROM borrow_records WHERE borrow_records.book_code = books.code AND borrow_records.returned_at IS NULL), 0) AS qty')
            );
    }
}

export default new BookRepository();
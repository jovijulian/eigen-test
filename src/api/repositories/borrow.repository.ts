import { BaseRepository } from './base.repository';
import { BorrowRecord } from '../models/BorrowRecord';
import type { Transaction } from 'objection';

class BorrowRepository extends BaseRepository<BorrowRecord> {
    constructor() {
        super(BorrowRecord);
    }

    async countActiveBorrowsByMember(memberCode: string, trx?: Transaction): Promise<number> {
        const result = await BorrowRecord.query(trx)
            .where('member_code', memberCode)
            .whereNull('returned_at')
            .count('* as total')
            .first();
        
        return result ? Number((result as any).total) : 0;
    }

    async isBookCurrentlyBorrowed(bookCode: string, trx?: Transaction): Promise<boolean> {
        const record = await BorrowRecord.query(trx)
            .where('book_code', bookCode)
            .whereNull('returned_at')
            .first();
        
        return !!record;
    }

    async findActiveBorrow(memberCode: string, bookCode: string, trx?: Transaction): Promise<BorrowRecord | undefined> {
        return BorrowRecord.query(trx)
            .where('member_code', memberCode)
            .where('book_code', bookCode)
            .whereNull('returned_at')
            .first();
    }
}

export default new BorrowRepository();
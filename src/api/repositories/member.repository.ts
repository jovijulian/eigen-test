import { BaseRepository } from './base.repository';
import { Member } from '../models/Member';
import type { Transaction } from 'objection';

class MemberRepository extends BaseRepository<Member> {
    constructor() {
        super(Member);
    }

    async findAllWithBorrowCount(trx?: Transaction) {
        return Member.query(trx)
            .select(
                'code',
                'name',
                Member.raw('COALESCE((SELECT COUNT(*) FROM borrow_records WHERE borrow_records.member_code = members.code AND borrow_records.returned_at IS NULL), 0) AS borrowed_books_count')
            );
    }
}

export default new MemberRepository();
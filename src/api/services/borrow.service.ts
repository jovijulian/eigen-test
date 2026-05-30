import borrowRepository from '../repositories/borrow.repository';
import memberRepository from '../repositories/member.repository';
import bookRepository from '../repositories/book.repository';
import { knexConnection } from '../../config/database';

const throwError = (message: string, statusCode: number): never => {
    const error: any = new Error(message);
    error.statusCode = statusCode;
    throw error;
};

const formatDatetime = (date: Date) => {
    return date.toISOString().slice(0, 19).replace('T', ' ');
};

class BorrowService {
    
    async borrowBook(memberCode: string, bookCode: string) {
        return knexConnection.transaction(async (trx) => {
            const member = await memberRepository.findById(memberCode, trx);
            if (!member) throwError('Member not found.', 404);

            const book = await bookRepository.findById(bookCode, trx);
            if (!book) throwError('Book not found.', 404);

            if (member!.penalty_until) {
                const penaltyDate = new Date(member!.penalty_until);
                const now = new Date();
                if (now < penaltyDate) {
                    throwError('Member is currently penalized and cannot borrow books.', 403);
                }
            }

            const activeBorrows = await borrowRepository.countActiveBorrowsByMember(memberCode, trx);
            if (activeBorrows >= 2) {
                throwError('Member may not borrow more than 2 books.', 400);
            }

            const isBorrowed = await borrowRepository.isBookCurrentlyBorrowed(bookCode, trx);
            if (isBorrowed) {
                throwError('This book is currently borrowed by another member.', 400);
            }

            const borrowRecord = await borrowRepository.create({
                member_code: memberCode,
                book_code: bookCode,
                borrowed_at: formatDatetime(new Date()),
            }, trx);

            return borrowRecord;
        });
    }

    async returnBook(memberCode: string, bookCode: string) {
        return knexConnection.transaction(async (trx) => {
            const activeBorrow = await borrowRepository.findActiveBorrow(memberCode, bookCode, trx);
            if (!activeBorrow) {
                throwError('Borrow record not found or book already returned.', 404);
            }

            const now = new Date();
            const borrowedAt = new Date(activeBorrow!.borrowed_at);
            
            const diffTime = Math.abs(now.getTime() - borrowedAt.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            let penaltyMessage: string | null = null;

            if (diffDays > 7) {
                const penaltyUntil = new Date();
                penaltyUntil.setDate(now.getDate() + 3); 

                await memberRepository.update(memberCode, {
                    penalty_until: formatDatetime(penaltyUntil)
                }, trx);

                penaltyMessage = 'Member returned the book late and is penalized for 3 days.';
            }

            await borrowRepository.update(activeBorrow!.id, {
                returned_at: formatDatetime(now)
            }, trx);

            return {
                message: 'Book returned successfully.',
                penalty: penaltyMessage,
                borrowed_duration_days: diffDays
            };
        });
    }
}

export default new BorrowService();
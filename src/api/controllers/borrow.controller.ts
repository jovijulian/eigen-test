import { Request, Response } from 'express';
import borrowService from '../services/borrow.service';
import { success, error } from '../../utils/response';

class BorrowController {
    async borrowBook(req: Request, res: Response) {
        try {
            const { memberCode, bookCode } = req.body;
            const data = await borrowService.borrowBook(memberCode, bookCode);
            return success(res, 201, data, 'Book borrowed successfully');
        } catch (err: any) {
            return error(res, err.statusCode || 500, err);
        }
    }

    async returnBook(req: Request, res: Response) {
        try {
            const { memberCode, bookCode } = req.body;
            const data = await borrowService.returnBook(memberCode, bookCode);
            return success(res, 200, data, 'Book returned successfully');
        } catch (err: any) {
            return error(res, err.statusCode || 500, err);
        }
    }
}

export default new BorrowController();
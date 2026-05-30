import { Request, Response } from 'express';
import bookService from '../services/book.service';
import { success, error } from '../../utils/response';

class BookController {
    async getAll(req: Request, res: Response) {
        try {
            const data = await bookService.getAllBooks();
            return success(res, 200, data, 'Books retrieved successfully');
        } catch (err: any) {
            return error(res, err.statusCode || 500, err);
        }
    }
}

export default new BookController();
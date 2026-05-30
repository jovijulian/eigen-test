import { Request, Response, NextFunction } from 'express';
import { error } from '../utils/response';

const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    return error(res, statusCode, err.message || err);
};

export default errorHandler;
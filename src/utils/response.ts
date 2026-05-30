import { Response } from 'express';

export const success = (res: Response, code: number, data: any, message?: string) => {
    res.status(code).json({
        success: true,
        message: message || 'Operation successful',
        data: data,
    });
};

export const error = (res: Response, code: number, err: any, data?: any) => {
    res.status(code).json({
        success: false,
        message: err.message || err,
        data: data || null,
    });
};

export const validationError = (res: Response, code: number, message: string, errors: any) => {
    res.status(code).json({
        success: false,
        message: message,
        errors: errors,
    });
};

export const paginated = (res: Response, code: number, paginatedData: any, message?: string) => {
    const { results, total, page, per_page } = paginatedData;

    const responseData = {
        data: results,
        pagination: {
            total: total,
            page: page,
            per_page: per_page,
            total_pages: Math.ceil(total / per_page),
        },
    };

    success(res, code, responseData, message || 'Data retrieved successfully');
};
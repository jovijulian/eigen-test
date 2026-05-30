import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { validationError } from '../utils/response';

const formatZodError = (error: ZodError) => {
    const formattedErrors: Record<string, string> = {};
    error.issues.forEach((issue) => {
        const fieldName = issue.path[issue.path.length - 1] as string;
        if (!formattedErrors[fieldName]) {
            formattedErrors[fieldName] = issue.message;
        }
    });
    return formattedErrors;
};

const validate = (schema: any) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (err: any) {
        if (err instanceof ZodError) {
            const errors = formatZodError(err);
            return validationError(res, 422, 'Validation Error', errors);
        }

        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

export default validate;
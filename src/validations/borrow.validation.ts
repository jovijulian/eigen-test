import { z } from 'zod';

export const borrowSchema = z.object({
    body: z.object({
        memberCode: z.string({ message: 'Member code is required' }).min(1),
        bookCode: z.string({ message: 'Book code is required' }).min(1),
    }),
});
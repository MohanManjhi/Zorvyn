import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { sendError } from '../utils/apiResponse';

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const issues = (result as any).error.issues || (result as any).error.errors || [];
      const errors = issues.map((e: any) => `${e.path.join('.')}: ${e.message}`);
      return sendError(res, errors.join(', '), 422);
    }

    req.body = result.data;
    next();
  };
}

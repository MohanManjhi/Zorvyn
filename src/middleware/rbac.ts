import { Response, NextFunction } from 'express';
import { AuthRequest, Role } from '../types';
import { sendError } from '../utils/apiResponse';

// pass in allowed roles, returns middleware that checks against them
export function authorize(...allowedRoles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 'Authentication required', 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return sendError(res, 'You do not have permission to perform this action', 403);
    }

    next();
  };
}

import { Request } from 'express';

export type Role = 'viewer' | 'analyst' | 'admin';

export interface JwtPayload {
  userId: string;
  role: Role;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

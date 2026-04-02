import { Request, Response } from 'express';
import { registerUser, loginUser, getProfile } from './auth.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { AuthRequest } from '../../types';

export async function register(req: Request, res: Response) {
  try {
    const { email, password, name } = req.body;
    const result = await registerUser(email, password, name);
    return sendSuccess(res, result, 'Registration successful', 201);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    return sendSuccess(res, result, 'Login successful');
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function me(req: AuthRequest, res: Response) {
  try {
    const user = await getProfile(req.user!.userId);
    return sendSuccess(res, user);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

import { Request, Response } from 'express';
import { listUsers, getUserById, updateUser, deactivateUser } from './user.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export async function getUsers(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const result = await listUsers(page, limit);
    return sendSuccess(res, result);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function getUser(req: Request, res: Response) {
  try {
    const user = await getUserById(req.params.id as string);
    return sendSuccess(res, user);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function patchUser(req: Request, res: Response) {
  try {
    const user = await updateUser(req.params.id as string, req.body);
    return sendSuccess(res, user, 'User updated');
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function deleteUser(req: Request, res: Response) {
  try {
    await deactivateUser(req.params.id as string);
    return sendSuccess(res, null, 'User deactivated');
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

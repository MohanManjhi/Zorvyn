import { Response } from 'express';
import { getSummary, getCategoryBreakdown, getMonthlyTrends, getRecentActivity } from './dashboard.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { AuthRequest } from '../../types';

export async function summary(_req: AuthRequest, res: Response) {
  try {
    const data = await getSummary();
    return sendSuccess(res, data);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function categoryBreakdown(_req: AuthRequest, res: Response) {
  try {
    const data = await getCategoryBreakdown();
    return sendSuccess(res, data);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function trends(_req: AuthRequest, res: Response) {
  try {
    const data = await getMonthlyTrends();
    return sendSuccess(res, data);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function recentActivity(req: AuthRequest, res: Response) {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const data = await getRecentActivity(limit);
    return sendSuccess(res, data);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

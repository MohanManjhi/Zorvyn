import { Response } from 'express';
import { createRecord, getRecords, getRecordById, updateRecord, softDeleteRecord } from './record.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { AuthRequest } from '../../types';

export async function create(req: AuthRequest, res: Response) {
  try {
    const record = await createRecord({
      ...req.body,
      createdById: req.user!.userId,
    });
    return sendSuccess(res, record, 'Record created', 201);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function list(req: AuthRequest, res: Response) {
  try {
    const filters = {
      type: req.query.type as string,
      category: req.query.category as string,
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 20,
    };
    const result = await getRecords(filters);
    return sendSuccess(res, result);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function getOne(req: AuthRequest, res: Response) {
  try {
    const record = await getRecordById(req.params.id as string);
    return sendSuccess(res, record);
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function update(req: AuthRequest, res: Response) {
  try {
    const record = await updateRecord(req.params.id as string, req.body);
    return sendSuccess(res, record, 'Record updated');
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

export async function remove(req: AuthRequest, res: Response) {
  try {
    await softDeleteRecord(req.params.id as string);
    return sendSuccess(res, null, 'Record deleted');
  } catch (err: any) {
    return sendError(res, err.message, err.statusCode || 500);
  }
}

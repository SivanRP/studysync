import { z } from 'zod';

export const TaskCreateSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z.string().optional(),
  points: z.number().int().min(1).max(100).default(1),
  assigneeId: z.string().optional(),
  dueDate: z.date().optional(),
  groupId: z.string().min(1, 'Group ID is required'),
});

export const TaskUpdateSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  description: z.string().optional(),
  points: z.number().int().min(1).max(100).optional(),
  assigneeId: z.string().optional(),
  dueDate: z.date().optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
});

export const TaskQuerySchema = z.object({
  groupId: z.string().optional(),
  assigneeId: z.string().optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

export type TaskCreateInput = z.infer<typeof TaskCreateSchema>;
export type TaskUpdateInput = z.infer<typeof TaskUpdateSchema>;
export type TaskQueryInput = z.infer<typeof TaskQuerySchema>;
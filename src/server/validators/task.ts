import { z } from 'zod';

export const TaskCreateSchema = z.object({
  groupId: z.string().min(1),
  title: z.string().min(1).max(200),
  description: z.string().max(5000).optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).default('TODO'),
  points: z.number().int().min(0).max(100).optional(),
  assigneeId: z.string().optional(),
  dueDate: z.coerce.date().optional(),
});

export const TaskUpdateSchema = TaskCreateSchema.partial().extend({ id: z.string().min(1) });

export type TaskCreateInput = z.infer<typeof TaskCreateSchema>;
export type TaskUpdateInput = z.infer<typeof TaskUpdateSchema>;



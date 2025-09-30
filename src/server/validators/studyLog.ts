import { z } from 'zod';

export const StudyLogCreateSchema = z.object({
  userId: z.string().min(1),
  groupId: z.string().min(1),
  taskId: z.string().optional(),
  startAt: z.coerce.date(),
  endAt: z.coerce.date(),
});

export type StudyLogCreateInput = z.infer<typeof StudyLogCreateSchema>;



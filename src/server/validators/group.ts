import { z } from 'zod';

export const GroupCreateSchema = z.object({
  name: z.string().min(1).max(100),
});

export const InviteCreateSchema = z.object({
  groupId: z.string().min(1),
  email: z.string().email(),
});

export type GroupCreateInput = z.infer<typeof GroupCreateSchema>;
export type InviteCreateInput = z.infer<typeof InviteCreateSchema>;



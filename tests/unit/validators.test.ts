import { describe, it, expect } from 'vitest';
import { TaskCreateSchema } from '@/server/validators/task';

describe('validators', () => {
  it('validates task creation', () => {
    const parsed = TaskCreateSchema.safeParse({ groupId: 'g1', title: 'T' });
    expect(parsed.success).toBe(true);
  });

  it('rejects empty title', () => {
    const parsed = TaskCreateSchema.safeParse({ groupId: 'g1', title: '' });
    expect(parsed.success).toBe(false);
  });
});



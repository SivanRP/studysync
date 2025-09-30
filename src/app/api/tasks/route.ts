import { NextResponse } from 'next/server';
import { requireSession } from '@/server/auth/session';
import { TaskCreateSchema } from '@/server/validators/task';
import { createTask, listTasksByGroup } from '@/server/services/taskService';

export async function GET(req: Request) {
  await requireSession();
  const { searchParams } = new URL(req.url);
  const groupId = searchParams.get('groupId');
  if (!groupId) return NextResponse.json({ error: 'groupId required' }, { status: 400 });
  const tasks = await listTasksByGroup(groupId);
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  await requireSession();
  const json = await req.json();
  const parsed = TaskCreateSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const task = await createTask(parsed.data);
  return NextResponse.json(task, { status: 201 });
}



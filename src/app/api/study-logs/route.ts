import { NextResponse } from 'next/server';
import { requireSession } from '@/server/auth/session';
import { StudyLogCreateSchema } from '@/server/validators/studyLog';
import { createStudyLog } from '@/server/services/studyLogService';

export async function POST(req: Request) {
  const session = await requireSession();
  const json = await req.json();
  const parsed = StudyLogCreateSchema.safeParse({ ...json, userId: (session.user as any)?.id });
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const log = await createStudyLog(parsed.data);
  return NextResponse.json(log, { status: 201 });
}



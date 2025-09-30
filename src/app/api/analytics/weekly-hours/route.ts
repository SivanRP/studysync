import { NextResponse } from 'next/server';
import { requireSession } from '@/server/auth/session';
import { getWeeklyHoursByUser } from '@/server/services/studyLogService';

export async function GET(req: Request) {
  await requireSession();
  const { searchParams } = new URL(req.url);
  const groupId = searchParams.get('groupId');
  if (!groupId) return NextResponse.json({ error: 'groupId required' }, { status: 400 });
  const data = await getWeeklyHoursByUser(groupId);
  return NextResponse.json(data);
}



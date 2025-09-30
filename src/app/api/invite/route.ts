import { NextResponse } from 'next/server';
import { requireSession } from '@/server/auth/session';
import { InviteCreateSchema } from '@/server/validators/group';
import { createInvite } from '@/server/services/groupService';

export async function POST(req: Request) {
  await requireSession();
  const json = await req.json();
  const parsed = InviteCreateSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const result = await createInvite(parsed.data);
  return NextResponse.json(result, { status: 201 });
}



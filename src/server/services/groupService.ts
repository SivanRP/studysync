import { prisma } from '@/server/db/client';
import type { GroupCreateInput, InviteCreateInput } from '@/server/validators/group';

export async function listGroupsForUser(userId: string) {
  return prisma.group.findMany({
    where: { memberships: { some: { userId } } },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createGroup(userId: string, input: GroupCreateInput) {
  return prisma.group.create({
    data: {
      name: input.name,
      memberships: { create: { userId, role: 'OWNER' } as any },
    },
  });
}

export async function createInvite(_input: InviteCreateInput) {
  // Stub: in production, persist invite tokens and send email. Return mock link.
  return { link: `/api/invite/accept?token=mock-token` };
}



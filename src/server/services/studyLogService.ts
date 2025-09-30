import { prisma } from '@/server/db/client';
import type { StudyLogCreateInput } from '@/server/validators/studyLog';

export async function createStudyLog(input: StudyLogCreateInput) {
  const durationSeconds = Math.max(
    0,
    Math.floor((input.endAt.getTime() - input.startAt.getTime()) / 1000),
  );
  return prisma.studyLog.create({
    data: { ...input, durationSeconds },
  });
}

export async function getWeeklyHoursByUser(groupId: string) {
  const since = new Date();
  since.setDate(since.getDate() - 7);
  const rows = await prisma.studyLog.groupBy({
    by: ['userId'],
    where: { groupId, startAt: { gte: since } },
    _sum: { durationSeconds: true },
  });
  return rows.map((r) => ({ userId: r.userId, hours: (r._sum.durationSeconds ?? 0) / 3600 }));
}



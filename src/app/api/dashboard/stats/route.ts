import { NextResponse } from 'next/server';
import { requireSession } from '@/server/auth/session';
import { prisma } from '@/server/db/client';

export async function GET() {
  const session = await requireSession();
  const userId = (session.user as any).id;

  // Get user's groups
  const userGroups = await prisma.group.findMany({
    where: { memberships: { some: { userId } } },
    include: { memberships: true },
  });

  const groupIds = userGroups.map(g => g.id);

  // Weekly study hours
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  
  const weeklyHours = await prisma.studyLog.aggregate({
    where: {
      userId,
      startAt: { gte: weekAgo },
    },
    _sum: { durationSeconds: true },
  });

  // Top contributors (by study hours this week)
  const topContributors = await prisma.studyLog.groupBy({
    by: ['userId'],
    where: {
      groupId: { in: groupIds },
      startAt: { gte: weekAgo },
    },
    _sum: { durationSeconds: true },
    orderBy: { _sum: { durationSeconds: 'desc' } },
    take: 5,
  });

  const contributorsWithNames = await Promise.all(
    topContributors.map(async (contributor) => {
      const user = await prisma.user.findUnique({
        where: { id: contributor.userId },
        select: { name: true, email: true },
      });
      return {
        name: user?.name || user?.email || 'Unknown',
        hours: (contributor._sum.durationSeconds || 0) / 3600,
      };
    })
  );

  // Tasks completed this week
  const tasksCompleted = await prisma.task.count({
    where: {
      groupId: { in: groupIds },
      status: 'DONE',
      updatedAt: { gte: weekAgo },
    },
  });

  // Recent activity
  const recentTasks = await prisma.task.findMany({
    where: { groupId: { in: groupIds } },
    include: { assignee: { select: { name: true, email: true } } },
    orderBy: { updatedAt: 'desc' },
    take: 5,
  });

  const recentLogs = await prisma.studyLog.findMany({
    where: { groupId: { in: groupIds } },
    include: { 
      user: { select: { name: true, email: true } },
      task: { select: { title: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  return NextResponse.json({
    weeklyHours: (weeklyHours._sum.durationSeconds || 0) / 3600,
    topContributors: contributorsWithNames,
    tasksCompleted,
    recentTasks: recentTasks.map(t => ({
      id: t.id,
      title: t.title,
      status: t.status,
      assignee: t.assignee?.name || t.assignee?.email || 'Unassigned',
      updatedAt: t.updatedAt,
    })),
    recentLogs: recentLogs.map(l => ({
      id: l.id,
      user: l.user.name || l.user.email || 'Unknown',
      task: l.task?.title || 'General Study',
      duration: l.durationSeconds / 60, // minutes
      createdAt: l.createdAt,
    })),
  });
}

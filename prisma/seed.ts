import { PrismaClient, TaskStatus, Role, Plan, SubscriptionStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const [alice, bob] = await prisma.$transaction([
    prisma.user.upsert({
      where: { email: 'alice@example.com' },
      update: {},
      create: {
        name: 'Alice',
        email: 'alice@example.com',
        image: 'https://i.pravatar.cc/150?img=1',
        subscription: { create: { plan: Plan.FREE, status: SubscriptionStatus.ACTIVE } },
      },
    }),
    prisma.user.upsert({
      where: { email: 'bob@example.com' },
      update: {},
      create: {
        name: 'Bob',
        email: 'bob@example.com',
        image: 'https://i.pravatar.cc/150?img=2',
        subscription: { create: { plan: Plan.FREE, status: SubscriptionStatus.ACTIVE } },
      },
    }),
  ]);

  const group = await prisma.group.upsert({
    where: { id: 'seed-group' },
    update: {},
    create: { id: 'seed-group', name: 'Seed Study Group' },
  });

  await prisma.membership.createMany({
    data: [
      { userId: alice.id, groupId: group.id, role: Role.OWNER },
      { userId: bob.id, groupId: group.id, role: Role.MEMBER },
    ],
    skipDuplicates: true,
  });

  const [task1, task2] = await prisma.$transaction([
    prisma.task.create({
      data: {
        groupId: group.id,
        title: 'Read chapter 1',
        description: 'Intro to algorithms',
        status: TaskStatus.TODO,
        points: 3,
        assigneeId: alice.id,
      },
    }),
    prisma.task.create({
      data: {
        groupId: group.id,
        title: 'Practice problems',
        status: TaskStatus.IN_PROGRESS,
        points: 5,
        assigneeId: bob.id,
      },
    }),
  ]);

  const now = new Date();
  const oneHour = 60 * 60;
  await prisma.studyLog.createMany({
    data: [
      {
        userId: alice.id,
        groupId: group.id,
        taskId: task1.id,
        startAt: new Date(now.getTime() - 2 * oneHour * 1000),
        endAt: new Date(now.getTime() - 1 * oneHour * 1000),
        durationSeconds: oneHour,
      },
      {
        userId: bob.id,
        groupId: group.id,
        taskId: task2.id,
        startAt: new Date(now.getTime() - 90 * 60 * 1000),
        endAt: new Date(now.getTime() - 30 * 60 * 1000),
        durationSeconds: 60 * 60,
      },
    ],
  });

  await prisma.message.createMany({
    data: [
      { groupId: group.id, userId: alice.id, content: 'Welcome to the group!' },
      { groupId: group.id, userId: bob.id, content: 'Let’s crush our goals.' },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });



import { prisma } from '@/server/db/client';
import type { TaskCreateInput, TaskUpdateInput } from '@/server/validators/task';

export async function listTasksByGroup(groupId: string) {
  return prisma.task.findMany({ where: { groupId }, orderBy: { createdAt: 'desc' } });
}

export async function createTask(input: TaskCreateInput) {
  return prisma.task.create({ data: input });
}

export async function updateTask(input: TaskUpdateInput) {
  const { id, ...data } = input;
  return prisma.task.update({ where: { id }, data });
}

export async function deleteTask(id: string) {
  return prisma.task.delete({ where: { id } });
}



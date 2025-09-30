import type { NextApiRequest } from 'next';
import type { NextApiResponseServerIO } from '@/server/realtime/types';
import { Server as IOServer } from 'socket.io';
import { prisma } from '@/server/db/client';

export const config = {
  api: { bodyParser: false },
};

export default function handler(req: NextApiRequest, res: NextApiResponseServerIO) {
  if (!res.socket.server.io) {
    const io = new IOServer(res.socket.server as any, {
      path: process.env.SOCKET_PATH || '/api/socket',
    });

    io.on('connection', (socket) => {
      socket.on('join', (groupId: string) => {
        socket.join(groupId);
      });

      socket.on('presence:update', (groupId: string, presence: any) => {
        socket.to(groupId).emit('presence:update', presence);
      });

      socket.on('chat:message', async (payload: { groupId: string; userId: string; content: string }) => {
        try {
          const msg = await prisma.message.create({ data: payload });
          io.to(payload.groupId).emit('chat:message', msg);
        } catch (e) {
          // ignore
        }
      });

      socket.on('timer:started', (groupId: string, data: any) => {
        socket.to(groupId).emit('timer:started', data);
      });
      socket.on('timer:stopped', (groupId: string, data: any) => {
        socket.to(groupId).emit('timer:stopped', data);
      });
    });

    res.socket.server.io = io;
  }
  res.end();
}



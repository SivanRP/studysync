type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function base(level: LogLevel, message: string, meta?: Record<string, unknown>) {
  const requestId = (globalThis as any).__requestId as string | undefined;
  const payload = { level, message, requestId, ts: new Date().toISOString(), ...meta };
  // eslint-disable-next-line no-console
  console[level](JSON.stringify(payload));
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => base('debug', message, meta),
  info: (message: string, meta?: Record<string, unknown>) => base('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>) => base('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>) => base('error', message, meta),
};



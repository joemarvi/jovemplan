import { z } from 'zod';

const schema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'test', 'staging', 'production'])
      .default('development'),
    HOST: z.string().min(1).default('127.0.0.1'),
    PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    APP_URL: z.url({ protocol: /^https?$/ }).optional(),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
      .default('info'),
    TRUST_LOOPBACK_PROXY: z.enum(['true', 'false']).default('false'),
  })
  .superRefine((env, context) => {
    if (
      (env.NODE_ENV === 'production' || env.NODE_ENV === 'staging') &&
      !env.APP_URL?.startsWith('https://')
    ) {
      context.addIssue({
        code: 'custom',
        path: ['APP_URL'],
        message: 'Informe uma URL HTTPS',
      });
    }
  });

export function parseEnv(values: NodeJS.ProcessEnv) {
  const result = schema.safeParse(values);
  if (!result.success) {
    const fields = result.error.issues.map((issue) => issue.path.join('.'));
    throw new Error(`Configuração inválida: ${fields.join(', ')}`);
  }
  const env = result.data;
  return {
    host: env.HOST,
    port: env.PORT,
    origin: new URL(env.APP_URL ?? 'http://localhost:4200').origin,
    logLevel: env.LOG_LEVEL,
    trustLoopbackProxy: env.TRUST_LOOPBACK_PROXY === 'true',
  };
}

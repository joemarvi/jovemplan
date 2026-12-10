import { randomUUID } from 'node:crypto';
import cors from 'cors';
import express from 'express';
import type { ErrorRequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import type { Logger } from 'pino';
import { healthRoutes } from './modules/health/health.routes.ts';

interface AppOptions {
  origin: string;
  logger: Logger;
  isReady: () => boolean;
  trustLoopbackProxy: boolean;
}

export function createApp({
  origin,
  logger,
  isReady,
  trustLoopbackProxy,
}: AppOptions) {
  const app = express();
  app.disable('x-powered-by');
  if (trustLoopbackProxy) app.set('trust proxy', 'loopback');

  app.use((request, response, next) => {
    const requestId = randomUUID();
    const startedAt = performance.now();
    response.locals.requestId = requestId;
    response.set('X-Request-ID', requestId);
    response.on('finish', () => {
      logger.info(
        {
          requestId,
          method: request.method,
          statusCode: response.statusCode,
          durationMs: Math.round(performance.now() - startedAt),
        },
        'Requisição concluída',
      );
    });
    next();
  });

  app.use(helmet({ strictTransportSecurity: false }));
  app.use(cors({ origin: [origin], methods: ['GET', 'HEAD'] }));
  app.use(
    '/api/v1',
    rateLimit({
      windowMs: 60_000,
      limit: 120,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      handler: (_request, response) => {
        response.status(429).json({
          code: 'RATE_LIMITED',
          requestId: response.locals.requestId,
        });
      },
    }),
    healthRoutes(isReady),
  );
  app.use((_request, response) => {
    response
      .status(404)
      .json({ code: 'NOT_FOUND', requestId: response.locals.requestId });
  });

  const handleError: ErrorRequestHandler = (
    _error,
    _request,
    response,
    next,
  ) => {
    const { requestId } = response.locals;
    logger.error({ requestId }, 'Falha na requisição');
    if (response.headersSent) return next(_error);
    response.status(500).json({ code: 'INTERNAL_ERROR', requestId });
  };
  app.use(handleError);
  return app;
}

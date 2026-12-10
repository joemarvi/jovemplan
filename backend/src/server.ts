import pino from 'pino';
import { createApp } from './app.ts';
import { parseEnv } from './config/env.ts';

const config = parseEnv(process.env);
const logger = pino({ level: config.logLevel });
let ready = false;
const app = createApp({ ...config, logger, isReady: () => ready });
const server = app.listen(config.port, config.host, () => {
  ready = true;
  logger.info({ port: config.port }, 'API iniciada');
});

server.on('error', (error: NodeJS.ErrnoException) => {
  logger.fatal({ code: error.code }, 'Falha ao iniciar a API');
  process.exitCode = 1;
});

function shutdown() {
  if (!ready) return;
  ready = false;
  logger.info('Encerrando a API');
  const timeout = setTimeout(() => server.closeAllConnections(), 10_000);
  timeout.unref();
  server.close((error) => {
    clearTimeout(timeout);
    if (error) {
      logger.error('Falha durante o encerramento');
      process.exitCode = 1;
    }
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

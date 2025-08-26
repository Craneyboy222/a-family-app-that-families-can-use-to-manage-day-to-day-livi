import { Logger } from 'winston';
import { createLogger, format, transports } from 'winston';

const logger: Logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.File({ filename: 'audit.log' }),
    new transports.Console(),
  ],
});

export const logSecurityEvent = (message: string, meta?: any) => {
  logger.info(message, meta);
};
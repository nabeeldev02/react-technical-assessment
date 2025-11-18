/**
 * Logger utility for consistent error logging
 * In production, this can be extended to send logs to a service like Sentry
 */

type LogLevel = 'error' | 'warn' | 'info' | 'debug';

interface LogContext {
  [key: string]: unknown;
}

class Logger {
  private isDevelopment = import.meta.env.DEV;

  private log(level: LogLevel, message: string, context?: LogContext) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    if (this.isDevelopment) {
      switch (level) {
        case 'error':
          console.error(logMessage, context || '');
          break;
        case 'warn':
          console.warn(logMessage, context || '');
          break;
        case 'info':
          console.info(logMessage, context || '');
          break;
        case 'debug':
          console.debug(logMessage, context || '');
          break;
      }
    } else {
      // In production, send to error tracking service
      // Example: Sentry.captureException(new Error(message), { extra: context });
      if (level === 'error') {
        // Only log errors in production
        console.error(logMessage, context || '');
      }
    }
  }

  error(message: string, context?: LogContext) {
    this.log('error', message, context);
  }

  warn(message: string, context?: LogContext) {
    this.log('warn', message, context);
  }

  info(message: string, context?: LogContext) {
    this.log('info', message, context);
  }

  debug(message: string, context?: LogContext) {
    this.log('debug', message, context);
  }
}

export const logger = new Logger();


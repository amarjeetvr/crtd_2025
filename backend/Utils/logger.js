import winston from 'winston';
import path from 'path';
import fs from 'fs';

// Ensure logs/ folder exists
const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf((info) => {
      return `[${info.timestamp}] ${info.level.toUpperCase()}: ${info.message}`;
    })
  ),
  transports: [
    new winston.transports.Console(), // ◀ for dev
    new winston.transports.File({ filename: path.join(logDir, 'combined.log') }),
    new winston.transports.File({ filename: path.join(logDir, 'errors.log'), level: 'error' }),
    new winston.transports.File({ filename: path.join(logDir, 'razorpay-events.log'), level: 'info' }),
  ],
});

export default logger;
import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import xss from 'xss-clean';
import bcrypt from 'bcrypt';
import { validationResult, check } from 'express-validator';
import { logSecurityEvent } from '../utils/audit';

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
};

// CORS configuration
export const configureCORS = () => {
  return cors({
    origin: 'https://www.example.com', // Adjust as needed
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
  });
};

// Security headers
export const setSecurityHeaders = () => {
  return helmet();
};

// Rate limiting
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

// Input validation
export const validateInputs = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  };
};

// XSS protection
export const xssProtection = () => {
  return xss();
};

// Audit logging
export const auditLogger = (req: Request, res: Response, next: NextFunction) => {
  logSecurityEvent({
    ip: req.ip,
    method: req.method,
    url: req.originalUrl,
    user: req.user ? req.user.id : 'Anonymous'
  });
  next();
};

// Session timeout handling
export const sessionTimeoutHandler = (req: Request, res: Response, next: NextFunction) => {
  if (req.session) {
    req.session.cookie.maxAge = 30 * 60 * 1000; // 30 minutes
  }
  next();
};

// Example usage
export const someRouteValidations = [
  check('email').isEmail().withMessage('Invalid email address'),
  check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
];
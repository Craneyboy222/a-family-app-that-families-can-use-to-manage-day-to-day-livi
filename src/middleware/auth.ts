import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import { Logger } from '../utils/logger';
import { ValidationError, UnauthorizedError } from '../errors';
import { User } from '../models/user';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h';

// Promisify jwt.verify to use with async/await
const verifyTokenAsync = promisify(jwt.verify);

/**
 * Authentication middleware to verify JWT tokens.
 */
export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Authorization header missing or malformed');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new UnauthorizedError('Token is missing from authorization header');
    }

    // Verify token
    const decoded = await verifyTokenAsync(token, JWT_SECRET);
    if (!decoded || typeof decoded !== 'object' || !('id' in decoded)) {
      throw new UnauthorizedError('Invalid token');
    }

    // Attach user to request
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      Logger.error('JWT Error', error);
      return res.status(401).json({ message: 'Invalid token' });
    } else if (error instanceof ValidationError) {
      Logger.warn('Validation Error', error);
      return res.status(400).json({ message: error.message });
    } else if (error instanceof UnauthorizedError) {
      Logger.warn('Unauthorized Access', error);
      return res.status(401).json({ message: error.message });
    }

    Logger.error('Unexpected Error', error);
    return res.status(500).json({ message: 'An unexpected error occurred' });
  }
};

/**
 * Generates a JWT token for a user.
 * @param userId - The ID of the user.
 */
export const generateToken = (userId: string): string => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

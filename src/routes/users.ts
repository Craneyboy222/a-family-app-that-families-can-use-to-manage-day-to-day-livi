import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { User, Role } from '../types';
import { logger } from '../utils/logger';

const router = express.Router();
const pool = new Pool();

// Utility function to generate JWT
function generateAccessToken(user: User) {
  return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET as string, { expiresIn: '1h' });
}

// Register a new user
router.post('/register', [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 })
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password } = req.body;

  try {
    const hash = await bcrypt.hash(password, 10);
    const client = await pool.connect();
    const result = await client.query('INSERT INTO Users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email', [username, email, hash]);
    client.release();

    const user: User = result.rows[0];
    const token = generateAccessToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    logger.error('Error registering user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login a user
router.post('/login', [
  body('username').isString(),
  body('password').isString()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM Users WHERE username = $1', [username]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user: User = result.rows[0];

    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateAccessToken(user);
    res.json({ token });
  } catch (err) {
    logger.error('Error logging in user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user profile
router.get('/profile', authenticateToken, async (req: Request, res: Response) => {
  const user = req.user as User;

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT id, username, email FROM Users WHERE id = $1', [user.id]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    logger.error('Error retrieving user profile', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user profile
router.put('/profile', authenticateToken, [
  body('email').optional().isEmail(),
  body('password').optional().isString().isLength({ min: 6 })
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  const user = req.user as User;
  const { email, password } = req.body;

  try {
    const client = await pool.connect();
    if (email) {
      await client.query('UPDATE Users SET email = $1 WHERE id = $2', [email, user.id]);
    }
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      await client.query('UPDATE Users SET password_hash = $1 WHERE id = $2', [hash, user.id]);
    }
    client.release();

    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (err) {
    logger.error('Error updating user profile', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Middleware for error handling
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error', err);
  res.status(500).json({ error: 'Something went wrong' });
});

export default router;

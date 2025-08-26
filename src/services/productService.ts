import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

// Database connection
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// TypeScript interfaces
interface IUser {
  id: number;
  username: string;
  password_hash: string;
  email: string;
}

interface IFamily {
  id: number;
  name: string;
}

interface IEvent {
  id: number;
  family_id: number;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
}

// Authentication middleware
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: IUser) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
};

// Product management service
class ProductService {
  // Create a new family
  async createFamily(req: Request, res: Response) {
    await body('name').isString().notEmpty().run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name } = req.body;
    try {
      const client = await pool.connect();
      const result = await client.query('INSERT INTO Family (name) VALUES ($1) RETURNING *', [name]);
      client.release();
      res.status(201).json(result.rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Retrieve family details
  async getFamily(req: Request, res: Response) {
    const familyId = parseInt(req.params.id);
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM Family WHERE id = $1', [familyId]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Family not found' });
      }
      res.status(200).json(result.rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Update family details
  async updateFamily(req: Request, res: Response) {
    await body('name').isString().notEmpty().run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const familyId = parseInt(req.params.id);
    const { name } = req.body;
    try {
      const client = await pool.connect();
      const result = await client.query('UPDATE Family SET name = $1 WHERE id = $2 RETURNING *', [name, familyId]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Family not found' });
      }
      res.status(200).json(result.rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Delete a family
  async deleteFamily(req: Request, res: Response) {
    const familyId = parseInt(req.params.id);
    try {
      const client = await pool.connect();
      const result = await client.query('DELETE FROM Family WHERE id = $1 RETURNING *', [familyId]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Family not found' });
      }
      res.status(200).json({ message: 'Family deleted successfully' });
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }
}

export default new ProductService();
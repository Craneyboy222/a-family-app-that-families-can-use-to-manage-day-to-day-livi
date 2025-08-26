import { Request, Response, NextFunction } from 'express';
import { User, Family } from '../models';
import { logger } from '../utils/logger';

export class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async getAllFamilies(req: Request, res: Response, next: NextFunction) {
    try {
      const families = await Family.findAll();
      res.status(200).json(families);
    } catch (error) {
      logger.error('Error fetching families', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async updateRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, role } = req.body;
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      user.role = role;
      await user.save();
      res.status(200).json({ message: 'Role updated successfully' });
    } catch (error) {
      logger.error('Error updating role', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}
import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Logger } from '../utils/logger';
import { UserService } from '../services/userService';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public async getUserDetails(req: Request, res: Response): Promise<Response> {
    try {
      const userId = req.params.id;
      const user = await this.userService.getUserById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(user);
    } catch (error) {
      Logger.error('Error fetching user details', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  public async updateUserDetails(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const userId = req.params.id;
      const updatedUser = await this.userService.updateUser(userId, req.body);
      return res.status(200).json(updatedUser);
    } catch (error) {
      Logger.error('Error updating user details', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}
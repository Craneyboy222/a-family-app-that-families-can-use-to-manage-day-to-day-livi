import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Logger } from '../utils/logger';
import { AuthService } from '../services/authService';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  public async login(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { email, password } = req.body;
      const token = await this.authService.authenticate(email, password);
      if (!token) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      return res.status(200).json({ token });
    } catch (error) {
      Logger.error('Error during login', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  public async register(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const userData = req.body;
      const newUser = await this.authService.register(userData);
      return res.status(201).json(newUser);
    } catch (error) {
      Logger.error('Error during registration', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}
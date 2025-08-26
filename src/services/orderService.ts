import { Request, Response, NextFunction } from 'express';
import { Order, OrderStatus } from '../models/orderModel';
import { User } from '../models/userModel';
import { verifyToken } from '../middlewares/authentication';
import { validateOrderRequest } from '../middlewares/validation';
import { Logger } from '../utils/logger';

export class OrderService {
  /**
   * Get all orders for a user
   * @param req Express request object
   * @param res Express response object
   * @param next Express next function
   */
  public static async getOrders(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user.id;
      const orders = await Order.findAll({ where: { userId } });
      res.status(200).json(orders);
    } catch (error) {
      Logger.error('Error fetching orders', error);
      next(error);
    }
  }

  /**
   * Create a new order
   * @param req Express request object
   * @param res Express response object
   * @param next Express next function
   */
  public static async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user.id;
      const { items, totalAmount } = req.body;
      const newOrder = await Order.create({ userId, items, totalAmount, status: OrderStatus.PENDING });
      res.status(201).json(newOrder);
    } catch (error) {
      Logger.error('Error creating order', error);
      next(error);
    }
  }

  /**
   * Update an order
   * @param req Express request object
   * @param res Express response object
   * @param next Express next function
   */
  public static async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId = req.params.id;
      const { status } = req.body;
      const order = await Order.findByPk(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      order.status = status;
      await order.save();
      res.status(200).json(order);
    } catch (error) {
      Logger.error('Error updating order', error);
      next(error);
    }
  }

  /**
   * Delete an order
   * @param req Express request object
   * @param res Express response object
   * @param next Express next function
   */
  public static async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId = req.params.id;
      const order = await Order.findByPk(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      await order.destroy();
      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (error) {
      Logger.error('Error deleting order', error);
      next(error);
    }
  }
}

// Middleware for order routes
export const orderMiddleware = [verifyToken, validateOrderRequest];

// Order model and status definitions (for reference)
export interface Order {
  id: number;
  userId: number;
  items: string[];
  totalAmount: number;
  status: OrderStatus;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

// User model definition (for reference)
export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}
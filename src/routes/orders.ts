import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, checkFamilyMember } from '../middleware/authMiddleware';
import { Order, OrderStatus } from '../models/order';
import { logError, logInfo } from '../utils/logger';

const router = express.Router();

// Middleware for validating order ID
const validateOrderId = [
  param('id').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'),
];

// Middleware for validating order creation
const validateOrderCreation = [
  body('familyId').isInt({ gt: 0 }).withMessage('Family ID must be a positive integer'),
  body('items').isArray({ min: 1 }).withMessage('Items must be an array with at least one item'),
  body('items.*.itemName').isString().withMessage('Each item must have a name'),
  body('items.*.quantity').isInt({ gt: 0 }).withMessage('Each item must have a quantity'),
  body('totalPrice').isFloat({ gt: 0 }).withMessage('Total price must be a positive number'),
];

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logError('Validation error', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all orders for a family
router.get('/orders', verifyToken, checkFamilyMember, async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({ familyId: req.family.id });
    logInfo('Fetched orders', { familyId: req.family.id });
    res.json(orders);
  } catch (error) {
    logError('Error fetching orders', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create a new order
router.post('/orders', verifyToken, checkFamilyMember, validateOrderCreation, handleErrors, async (req: Request, res: Response) => {
  try {
    const order = new Order({ ...req.body, status: OrderStatus.PENDING });
    await order.save();
    logInfo('Created new order', { orderId: order.id });
    res.status(201).json(order);
  } catch (error) {
    logError('Error creating order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update an existing order
router.put('/orders/:id', verifyToken, checkFamilyMember, validateOrderId, validateOrderCreation, handleErrors, async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    Object.assign(order, req.body);
    await order.save();
    logInfo('Updated order', { orderId: order.id });
    res.json(order);
  } catch (error) {
    logError('Error updating order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete an order
router.delete('/orders/:id', verifyToken, checkFamilyMember, validateOrderId, handleErrors, async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    await order.remove();
    logInfo('Deleted order', { orderId: order.id });
    res.status(204).send();
  } catch (error) {
    logError('Error deleting order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
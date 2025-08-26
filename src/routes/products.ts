import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { createProduct, getProduct, updateProduct, deleteProduct } from '../controllers/productController';
import { Product } from '../types';
import logger from '../utils/logger';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.message);
    res.status(500).json({ error: 'Internal Server Error' });
};

// Request validation and error handling
const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Create a new product
router.post('/api/products',
    authenticateToken,
    authorizeRole(['admin', 'manager']),
    body('name').isString().withMessage('Name is required'),
    body('description').optional().isString(),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
    validate,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const product: Product = await createProduct(req.body);
            res.status(201).json(product);
        } catch (err) {
            next(err);
        }
    }
);

// Retrieve a product
router.get('/api/products/:id',
    authenticateToken,
    param('id').isInt().withMessage('Invalid product ID'),
    validate,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const product = await getProduct(parseInt(req.params.id));
            if (!product) {
                return res.status(404).json({ error: 'Product not found' });
            }
            res.json(product);
        } catch (err) {
            next(err);
        }
    }
);

// Update a product
router.put('/api/products/:id',
    authenticateToken,
    authorizeRole(['admin', 'manager']),
    param('id').isInt().withMessage('Invalid product ID'),
    body('name').optional().isString(),
    body('description').optional().isString(),
    body('price').optional().isFloat({ gt: 0 }),
    validate,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const updatedProduct = await updateProduct(parseInt(req.params.id), req.body);
            if (!updatedProduct) {
                return res.status(404).json({ error: 'Product not found' });
            }
            res.json(updatedProduct);
        } catch (err) {
            next(err);
        }
    }
);

// Delete a product
router.delete('/api/products/:id',
    authenticateToken,
    authorizeRole(['admin']),
    param('id').isInt().withMessage('Invalid product ID'),
    validate,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await deleteProduct(parseInt(req.params.id));
            if (!result) {
                return res.status(404).json({ error: 'Product not found' });
            }
            res.status(204).send();
        } catch (err) {
            next(err);
        }
    }
);

// Apply error handling middleware
router.use(errorHandler);

export default router;

import { Request, Response, NextFunction } from 'express';

// Define roles and their permissions
const rolesPermissions = {
  'admin': ['create', 'read', 'update', 'delete'],
  'member': ['read', 'update'],
  'guest': ['read']
};

// Middleware to check permissions
export const checkRolePermission = (action: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assume role is attached to req.user
    const permissions = rolesPermissions[userRole];

    if (!permissions || !permissions.includes(action)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
};
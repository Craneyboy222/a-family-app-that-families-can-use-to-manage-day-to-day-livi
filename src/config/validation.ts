import { body, param } from 'express-validator';

export const validateFamilyCreation = [
  body('name').isString().notEmpty().withMessage('Family name is required.')
];

export const validateEventId = [
  param('id').isInt().withMessage('Event ID must be an integer.')
];

export const validateUserRegistration = [
  body('username').isString().isLength({ min: 5 }).withMessage('Username must be at least 5 characters long.'),
  body('email').isEmail().withMessage('Email is not valid.'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.')
];
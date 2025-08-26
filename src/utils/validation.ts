import Joi from 'joi';

export const validateUser = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(8).required(),
    email: Joi.string().email().required()
  });
  return schema.validate(data);
};

export const validateTask = (data) => {
  const schema = Joi.object({
    title: Joi.string().max(255).required(),
    description: Joi.string().allow(''),
    due_date: Joi.date().required(),
    status: Joi.string().valid('pending', 'completed').required()
  });
  return schema.validate(data);
};

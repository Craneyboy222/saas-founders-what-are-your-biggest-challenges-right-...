import Joi from 'joi';

export const userRegistrationSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const campaignCreationSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500),
  segment: Joi.string().required(),
  status: Joi.string().valid('draft', 'active', 'paused').required()
});
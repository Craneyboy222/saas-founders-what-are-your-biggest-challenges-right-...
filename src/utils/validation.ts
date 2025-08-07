import Joi from 'joi';

export const validateUserRegistration = (data: any) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  });
  return schema.validate(data);
};

export const validateCampaign = (data: any) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    description: Joi.string().max(500),
    segment: Joi.string().valid('segment1', 'segment2', 'segment3').required(),
    status: Joi.string().valid('draft', 'active', 'completed').required()
  });
  return schema.validate(data);
};
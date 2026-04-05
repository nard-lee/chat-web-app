import Joi from 'joi';

export const createGroupSchema = Joi.object({
    name: Joi.string().min(2).required().messages({
        'string.empty': 'Group name is required',
        'string.min': 'Group name must be at least 2 characters',
    }),

    type: Joi.string().valid('GROUP', 'DIRECT').required().messages({
        'any.only': 'Type must be either GROUP or DIRECT',
        'string.empty': 'Type is required',
    }),

    avatar: Joi.string().uri().optional().messages({
        'string.uri': 'Avatar must be a valid URL',
    }),
});
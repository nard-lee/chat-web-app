import { Request, Response, NextFunction } from 'express';
import { ObjectSchema } from 'joi';

export const validate = (schema: ObjectSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            return res.status(422).json({
                errors: error.details.map(d => ({
                    path: d.path[0],
                    message: d.message,
                }))
            });
        }
        next();
    };
};
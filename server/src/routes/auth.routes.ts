import { Router } from 'express';
import { authCheck, loginUser, logoutUser, signupUser } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { loginSchema, signupSchema } from '../validators/auth.schema';

const router = Router();

router.get('/auth/check', authenticate, authCheck);
router.post('/login', validate(loginSchema), loginUser);
router.post('/signup', validate(signupSchema), signupUser);
router.post('/logout', authenticate, logoutUser);

export default router;

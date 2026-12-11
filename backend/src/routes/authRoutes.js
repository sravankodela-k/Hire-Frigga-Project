import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, me } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.post('/register', 
    [body('name').trim().isLength({ min: 2, max: 60 }), body('email').isEmail(), body('password').isLength({ min: 8 })], validate, register);

router.post('/login',
     [body('email').isEmail(), body('password').notEmpty()], validate, login);

router.get('/me', requireAuth, me);

export default router;

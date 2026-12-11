import { Router } from 'express';
import { body } from 'express-validator';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { list, create, getOne, update, remove, summary } from '../controllers/candidateController.js';


const router = Router();
router.use(requireAuth);
router.get('/stats/summary', summary);
router.get('/', list);

const rules = [
  body('name').optional().trim().isLength({ min: 2, max: 100 }),
  body('email').optional().isEmail(),
  body('role').optional().trim().isLength({ min: 2, max: 100 }),
  body('phone').optional().isLength({ max: 25 }),
  body('experience').optional().isFloat({ min: 0, max: 60 }),
  body('source').optional().isIn(['LinkedIn', 'Naukri', 'Referral', 'Company Website', 'Other']),
  body('stage').optional().isIn(['Applied', 'Screening', 'Interview', 'Offered', 'Hired', 'Rejected']),
  body('notes').optional().isLength({ max: 1200 })
];
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 100 }),
  body('email').isEmail(),
  body('role').trim().isLength({ min: 2, max: 100 }),
  body('experience').optional().isFloat({ min: 0, max: 60 }),
  body('stage').optional().isIn(['Applied', 'Screening', 'Interview', 'Offered', 'Hired', 'Rejected'])
], validate, create);
router.get('/:id', getOne);
router.patch('/:id', rules, validate, update);
router.delete('/:id', remove);


export default router;
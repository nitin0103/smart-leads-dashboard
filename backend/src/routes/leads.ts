 import { Router } from 'express';
import { body } from 'express-validator';
import { getLeads, getLead, createLead, updateLead, deleteLead, exportLeadsCSV } from '../controllers/leadsController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.use(protect);

const leadValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('status').optional().isIn(['New', 'Contacted', 'Qualified', 'Lost']).withMessage('Invalid status'),
  body('source').isIn(['Website', 'Instagram', 'Referral']).withMessage('Invalid source'),
];

router.get('/', getLeads);
router.get('/export/csv', exportLeadsCSV);
router.get('/:id', getLead);
router.post('/', leadValidation, createLead);
router.put('/:id', leadValidation, updateLead);
router.delete('/:id', deleteLead);

export default router;
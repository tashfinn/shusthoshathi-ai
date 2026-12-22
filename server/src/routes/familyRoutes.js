import express from 'express';
import {
  getFamily,
  addFamilyMember,
  updateFamilyMember,
  deleteFamilyMember,
  getMemberOverview,
} from '../controllers/familyController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getFamily);
router.post('/members', addFamilyMember);
router.put('/members/:id', updateFamilyMember);
router.delete('/members/:id', deleteFamilyMember);
router.get('/members/:id/overview', getMemberOverview);

export default router;


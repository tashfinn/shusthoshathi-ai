import express from 'express';
import {
  getMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  logAdherence,
  getDailySchedule,
} from '../controllers/medicineController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/schedule/daily', getDailySchedule);
router.get('/', getMedicines);
router.post('/', addMedicine);
router.put('/:id', updateMedicine);
router.delete('/:id', deleteMedicine);
router.post('/:id/adherence', logAdherence);

export default router;


import { Router } from 'express';
import Metric from '../models/Metric.js';

const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.politicianId) filter.politicianId = req.query.politicianId;
    if (req.query.termId) filter.termId = req.query.termId;
    if (req.query.category) filter.category = req.query.category.toUpperCase();
    res.json(await Metric.find(filter).populate('sourceId').lean());
  } catch (e) { next(e); }
});
export default router;

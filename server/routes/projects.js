import { Router } from 'express';
import Project from '../models/Project.js';

const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status.toUpperCase();
    if (req.query.locality) filter['location.locality'] = { $regex: req.query.locality, $options: 'i' };
    if (req.query.constituencyId) filter.constituencyIds = req.query.constituencyId;
    res.json(await Project.find(filter).sort({ createdAt: -1 }).limit(100).lean());
  } catch (e) { next(e); }
});
export default router;

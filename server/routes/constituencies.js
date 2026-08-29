import { Router } from 'express';
import Constituency from '../models/Constituency.js';
import Term from '../models/Term.js';
import Politician from '../models/Politician.js';
import Project from '../models/Project.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const q = req.query.q?.trim();
    const filter = q ? { $or: [
      { name: { $regex: q, $options: 'i' } },
      { district: { $regex: q, $options: 'i' } },
      { localities: { $regex: q, $options: 'i' } }
    ] } : {};
    const items = await Constituency.find(filter).sort({ state: 1, district: 1, name: 1 }).limit(50).lean();
    res.json(items);
  } catch (e) { next(e); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const constituency = await Constituency.findOne({ slug: req.params.slug }).lean();
    if (!constituency) return res.status(404).json({ message: 'Constituency not found' });
    const terms = await Term.find({ constituencyId: constituency._id }).populate('politicianId').sort({ electionYear: -1 }).lean();
    const projects = await Project.find({ constituencyIds: constituency._id }).sort({ createdAt: -1 }).limit(100).lean();
    res.json({ constituency, representatives: terms, projects });
  } catch (e) { next(e); }
});

export default router;

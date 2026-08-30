import { Router } from 'express';
import Politician from '../models/Politician.js';
import Term from '../models/Term.js';
import Metric from '../models/Metric.js';
import Project from '../models/Project.js';
import { calculateScore } from '../services/scoring.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const q = req.query.q?.trim();
    const filter = q
  ? {
      $or: [
        {
          name: {
            $regex: q,
            $options: 'i',
          },
        },
        {
          'party.name': {
            $regex: q,
            $options: 'i',
          },
        },
        {
          'party.abbreviation': {
            $regex: q,
            $options: 'i',
          },
        },
      ],
    }
  : {};
    const items = await Politician.find(filter).sort({ name: 1 }).limit(50).lean();
    res.json(items);
  } catch (e) { next(e); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const politician = await Politician.findOne({ slug: req.params.slug }).lean();
    if (!politician) return res.status(404).json({ message: 'Politician not found' });
    const [terms, metrics, projects] = await Promise.all([
      Term.find({ politicianId: politician._id })
  .populate('constituencyId')
  .sort({ electionYear: -1 })
  .lean(),
      Metric.find({ politicianId: politician._id }).populate('sourceId').lean(),
      Project.find({ 'politicianAssociations.politicianId': politician._id }).populate('sourceIds').lean()
    ]);
    const score = calculateScore(metrics);
    res.json({ politician, terms, metrics, projects, score });
  } catch (e) { next(e); }
});

export default router;

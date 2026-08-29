import { Router } from 'express';
import Source from '../models/Source.js';

const router = Router();
router.get('/', async (_req, res, next) => {
  try { res.json(await Source.find().sort({ accessedAt: -1 }).limit(100).lean()); }
  catch (e) { next(e); }
});
export default router;

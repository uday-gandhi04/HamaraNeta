import mongoose from 'mongoose';

const metricSchema = new mongoose.Schema({
  politicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'Politician', required: true, index: true },
  termId: { type: mongoose.Schema.Types.ObjectId, ref: 'Term', index: true },
  category: { type: String, enum: ['LEGISLATIVE', 'DEVELOPMENT', 'PUBLIC_MONEY', 'REPRESENTATION', 'TRANSPARENCY'], required: true },
  metric: { type: String, required: true, index: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  benchmark: { nationalAverage: mongoose.Schema.Types.Mixed, stateAverage: mongoose.Schema.Types.Mixed },
  sourceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Source' },
  confidence: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], default: 'MEDIUM' },
  verified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Metric', metricSchema);

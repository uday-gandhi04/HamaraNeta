import mongoose from 'mongoose';

const sourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  publisher: { type: String, required: true },
  type: { type: String, enum: ['OFFICIAL', 'SECONDARY', 'NEWS', 'DATASET'], default: 'OFFICIAL' },
  url: { type: String, required: true },
  publishedDate: Date,
  accessedAt: { type: Date, default: Date.now },
  sourceRecordId: String,
  reliability: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], default: 'HIGH' }
}, { timestamps: true });

export default mongoose.model('Source', sourceSchema);

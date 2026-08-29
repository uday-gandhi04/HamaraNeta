import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: String,
  location: { locality: String, district: String, state: String },
  department: String,
  cost: { sanctioned: Number, spent: Number, currency: { type: String, default: 'INR' } },
  dates: { sanctioned: Date, started: Date, expectedCompletion: Date, actualCompletion: Date },
  status: { type: String, enum: ['ANNOUNCED', 'SANCTIONED', 'ONGOING', 'COMPLETED', 'DELAYED', 'CANCELLED'], default: 'ANNOUNCED', index: true },
  constituencyIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Constituency', index: true }],
  politicianAssociations: [{ politicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'Politician' }, role: String, evidenceSourceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Source' } }],
  sourceIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Source' }]
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);

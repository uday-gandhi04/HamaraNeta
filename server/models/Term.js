import mongoose from 'mongoose';

const termSchema = new mongoose.Schema({
  politicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'Politician', required: true, index: true },
  constituencyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Constituency', required: true, index: true },
  office: { type: String, enum: ['MLA', 'MP'], required: true },
  electionYear: { type: Number, required: true, index: true },
  startDate: Date,
  endDate: Date,
  party: String,
  status: { type: String, enum: ['CURRENT', 'COMPLETED'], default: 'CURRENT' },
  dataConfidence: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], default: 'MEDIUM' }
}, { timestamps: true });

export default mongoose.model('Term', termSchema);

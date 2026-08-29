import mongoose from 'mongoose';

const constituencySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  type: { type: String, enum: ['ASSEMBLY', 'LOKSABHA', 'LOCAL'], required: true },
  state: String,
  district: String,
  assemblyNumber: Number,
  parentConstituencyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Constituency' },
  localities: [String]
}, { timestamps: true });

export default mongoose.model('Constituency', constituencySchema);

import mongoose from 'mongoose';

const politicianSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  slug: { type: String, required: true, unique: true, index: true },
  type: { type: String, enum: ['MLA', 'MP', 'MINISTER', 'OTHER'], required: true },
  party: { name: String, abbreviation: String },
  photoUrl: String,
  biography: String,
  identifiers: { prsId: String, eciId: String },
}, { timestamps: true });

export default mongoose.model('Politician', politicianSchema);

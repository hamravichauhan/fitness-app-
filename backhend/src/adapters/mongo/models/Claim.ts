import { Schema, model } from 'mongoose';

const ClaimSchema = new Schema({
  userId: String,
  activityId: String,
  seasonId: { type: String, default: null },
  cells: [String],
}, { timestamps: true });

export default model('Claim', ClaimSchema);

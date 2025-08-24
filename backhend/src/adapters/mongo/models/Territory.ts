import { Schema, model } from 'mongoose';

const TerritorySchema = new Schema({
  h3: { type: String, required: true, index: true },
  seasonId: { type: String, default: null, index: true },
  ownerUserId: { type: String, default: null, index: true },
  claimedAt: { type: Date, default: null },
}, { timestamps: true });

TerritorySchema.index({ h3: 1, seasonId: 1 }, { unique: true });

export default model('Territory', TerritorySchema);

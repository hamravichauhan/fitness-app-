import { Schema, model } from 'mongoose';

const ActivitySchema = new Schema({
  userId: { type: String, index: true },
  type: { type: String, enum: ['RUN','WALK','RIDE'] },
  startTs: { type: Date, default: () => new Date(), index: true },
  endTs: { type: Date, default: null },
  distanceM: { type: Number, default: 0 },
  durationS: { type: Number, default: 0 },
  geojson: { type: Schema.Types.Mixed, default: null },
  private: { type: Boolean, default: false },
}, { timestamps: true });

export default model('Activity', ActivitySchema);

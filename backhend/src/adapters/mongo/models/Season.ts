import { Schema, model } from 'mongoose';

const SeasonSchema = new Schema({
  name: String,
  startTs: Date,
  endTs: Date,
}, { timestamps: true });

export default model('Season', SeasonSchema);

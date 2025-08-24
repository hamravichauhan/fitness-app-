import { Schema, model, type InferSchemaType } from 'mongoose';

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    displayName: { type: String, required: true, default: 'Anonymous' },
    color: { type: String, required: true, default: '#888888' },
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema>; // { email: string, ... }
const User = model<UserDoc>('User', UserSchema);
export default User;

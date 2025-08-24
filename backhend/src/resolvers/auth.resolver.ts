import { z } from 'zod';
import type { AppContext } from '../context';
import User from '../adapters/mongo/models/User';
import Territory from '../adapters/mongo/models/Territory';
import { hashPassword, checkPassword } from '../auth/password';
import { signToken } from '../auth/jwt';

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  displayName: z.string().min(2),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export default {
  Query: {
    me: async (_p: unknown, _a: unknown, ctx: AppContext) => {
      if (!ctx.user) return null;
      const u = await User.findById(ctx.user.id).lean();
      if (!u) return null;
      const tilesOwned = await Territory.countDocuments({ ownerUserId: String(u._id) });
      return {
        id: String(u._id),
        email: u.email,
        displayName: u.displayName,
        color: u.color,
        tilesOwned,
      };
    },
  },

  Mutation: {
    signup: async (_: unknown, args: unknown) => {
      const { email, password, displayName } = signupSchema.parse(args);
      const emailNorm = email.toLowerCase().trim();

      const existing = await User.findOne({ email: emailNorm });
      if (existing) throw new Error('Email already exists');

      const passwordHash = await hashPassword(password);
      const u = await User.create({
        email: emailNorm,
        passwordHash,
        displayName,
      });

      return signToken({
        id: String(u._id),
        email: u.email,
        displayName: u.displayName,
        color: u.color,
      });
    },

    login: async (_: unknown, args: unknown) => {
      const { email, password } = loginSchema.parse(args);
      const emailNorm = email.toLowerCase().trim();

      const u = await User.findOne({ email: emailNorm });
      if (!u) throw new Error('Invalid email or password');

      const ok = await checkPassword(password, u.passwordHash);
      if (!ok) throw new Error('Invalid email or password');

      return signToken({
        id: String(u._id),
        email: u.email,
        displayName: u.displayName,
        color: u.color,
      });
    },
  },
};

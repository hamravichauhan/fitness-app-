import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET!;
if (!SECRET) {
  throw new Error('JWT_SECRET env var is required');
}

export type JwtUser = {
  id: string;
  email: string;
  displayName: string; // guaranteed by model defaults
  color: string;       // guaranteed by model defaults
};

export function signToken(user: JwtUser) {
  return jwt.sign(user, SECRET, { expiresIn: '30d' });
}

export function verifyToken(token: string): JwtUser | null {
  try {
    return jwt.verify(token, SECRET) as JwtUser;
  } catch {
    return null;
  }
}

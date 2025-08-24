import type { Request, Response, NextFunction } from 'express';
import { verifyToken, type JwtUser } from '../auth/jwt';

declare global {
  namespace Express {
    interface Request {
      authUser?: JwtUser | null;
    }
  }
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) {
    const token = auth.slice('Bearer '.length).trim();
    req.authUser = verifyToken(token);
  } else {
    req.authUser = null;
  }
  next();
}

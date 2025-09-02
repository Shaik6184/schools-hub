import jwt from 'jsonwebtoken';
import type { Secret, SignOptions } from 'jsonwebtoken';
import { serialize, parse } from 'cookie';
import type { IncomingHttpHeaders } from 'http';

const JWT_SECRET: Secret = (process.env.JWT_SECRET || 'dev_secret_change_me') as Secret;
const COOKIE_NAME = 'schoolhub_token';

export function signToken(payload: object, expiresIn: string | number = '7d') {
  const options: SignOptions = {};
  (options as unknown as { expiresIn?: unknown }).expiresIn = expiresIn as unknown;
  return jwt.sign(payload, JWT_SECRET, options);
}

export function verifyToken<T = Record<string, unknown>>(token: string): T | null {
  try {
    return jwt.verify(token, JWT_SECRET) as T;
  } catch {
    return null;
  }
}

export function createAuthCookie(token: string) {
  return serialize(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearAuthCookie() {
  return serialize(COOKIE_NAME, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export function readTokenFromCookie(req: { headers?: IncomingHttpHeaders }) {
  const header = req.headers?.cookie as string | undefined;
  if (!header) return null;
  const cookies = parse(header);
  return cookies[COOKIE_NAME] || null;
}



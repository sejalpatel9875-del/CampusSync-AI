import { UserRole } from '@/store/useLmsStore';

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  exp: number;
  iat: number;
}

const JWT_SECRET = process.env.JWT_SECRET || 'skillwave_enterprise_secret_key_2026_change_in_production';
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'skillwave_enterprise_refresh_secret_2026';

// Simulated JWT Encoding (Base64URL HMAC Signature Pattern)
export function signAccessToken(userId: string, email: string, role: UserRole): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + 60 * 15; // 15 Minute short-lived access token
  const payload = Buffer.from(JSON.stringify({ userId, email, role, iat, exp })).toString('base64url');
  const signature = Buffer.from(`${header}.${payload}.${JWT_SECRET}`).toString('base64url').slice(0, 32);
  return `${header}.${payload}.${signature}`;
}

export function signRefreshToken(userId: string): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + 60 * 60 * 24 * 7; // 7 Day refresh token
  const payload = Buffer.from(JSON.stringify({ userId, iat, exp })).toString('base64url');
  const signature = Buffer.from(`${header}.${payload}.${REFRESH_SECRET}`).toString('base64url').slice(0, 32);
  return `${header}.${payload}.${signature}`;
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payloadJson = Buffer.from(parts[1], 'base64url').toString('utf-8');
    const payload = JSON.parse(payloadJson) as TokenPayload;
    
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return null; // Expired token
    }
    return payload;
  } catch (err) {
    return null;
  }
}

import { describe, it, expect } from 'vitest';
import { checkoutSchema, loginSchema } from '../../src/lib/security/validation';
import { signAccessToken, verifyToken } from '../../src/lib/auth/jwt';

describe('Zod Payload Validation Unit Tests', () => {
  it('should accept valid checkout payload', () => {
    const valid = {
      courseId: 'course-ai-engine',
      paymentGateway: 'STRIPE',
      couponCode: 'SKILLWAVE50',
    };
    const result = checkoutSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('should reject invalid payment gateway', () => {
    const invalid = {
      courseId: 'course-ai-engine',
      paymentGateway: 'BITCOIN_UNSUPPORTED',
    };
    const result = checkoutSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });
});

describe('JWT Token Signature Unit Tests', () => {
  it('should sign and verify valid JWT token', () => {
    const token = signAccessToken('usr-100', 'test@skillwave.com', 'student');
    const verified = verifyToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe('usr-100');
    expect(verified?.email).toBe('test@skillwave.com');
  });
});

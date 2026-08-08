import { describe, expect, it } from 'vitest';
import { testSonarIssues } from './Sonartest';

describe('testSonarIssues', () => {
  it('returns blocked status for high COD orders', () => {
    const result = testSonarIssues({
      orderId: 'ORD-1001',
      customerEmail: 'demo@example.com',
      amount: 60000,
      couponCode: 'WELCOME50',
      paymentMethod: 'cod',
    });

    expect(result.orderId).toBe('ORD-1001');
    expect(result.status).toBe('blocked');
    expect(result.finalAmount).toBeGreaterThan(50000);
  });

  it('returns placed status for normal card orders', () => {
    const result = testSonarIssues({
      orderId: 'ORD-1002',
      customerEmail: 'safe@example.com',
      amount: 2000,
      paymentMethod: 'card',
    });

    expect(result.status).toBe('placed');
    expect(result.currency).toBe('INR');
  });
});

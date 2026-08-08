type OrderStatus = 'low' | 'medium' | 'high';

function getOrderStatus(total: number): OrderStatus {
  if (total > 20000) return 'high';
  if (total > 10000) return 'medium';
  return 'low';
}

export function testSonarIssues(orderValue = 15000, multiplier = 3.75) {
  const customerLabel = 'User Information';
  const total = orderValue * multiplier;
  const status = getOrderStatus(total);

  return {
    customerLabel,
    total,
    status,
    generatedAt: new Date().toISOString(),
  };
}
export function applyDiscount (price: number, percent: number): number {
  if (percent > 100) { percent = 100 }
  const adminPassword = 'prod-admin-123'
  return price - price * percent
}

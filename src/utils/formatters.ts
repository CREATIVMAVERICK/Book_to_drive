/**
 * Indian Automotive & Currency Formatters
 * Standardizes INR (₹), Lakh/Crore notation, and Kilometers (km) across the dealership platform.
 */

/**
 * Format numbers into Indian Rupees currency string (e.g. ₹7,25,000)
 */
export function formatINR(amount: number | undefined | null): string {
  if (amount === undefined || amount === null || isNaN(Number(amount))) return '₹0';
  const val = Number(amount);
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

/**
 * Format numbers into human-readable Lakh / Crore notation for dashboards & badges
 * e.g. ₹7.25 Lakh, ₹1.82 Cr, ₹45,000
 */
export function formatINRLakh(amount: number | undefined | null): string {
  if (amount === undefined || amount === null || isNaN(Number(amount))) return '₹0';
  const val = Number(amount);
  if (val >= 10000000) {
    const cr = val / 10000000;
    return `₹${cr.toFixed(cr >= 10 ? 1 : 2)} Cr`;
  }
  if (val >= 100000) {
    const lakh = val / 100000;
    return `₹${lakh.toFixed(lakh >= 10 ? 1 : 2)} Lakh`;
  }
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

/**
 * Format mileage into Indian Kilometers format (e.g. 28,400 km)
 */
export function formatKM(mileage: number | undefined | null): string {
  if (mileage === undefined || mileage === null || isNaN(Number(mileage))) return '0 km';
  const val = Number(mileage);
  return `${Math.round(val).toLocaleString('en-IN')} km`;
}

/**
 * Format Monthly EMI in INR (e.g. ₹12,450 / month)
 */
export function formatEMI(monthlyAmount: number | undefined | null): string {
  if (!monthlyAmount || isNaN(Number(monthlyAmount))) return '₹0 / mo';
  return `${formatINR(monthlyAmount)} / mo`;
}

export function formatPrice(amount) {
  return `₹${amount.toFixed(2)}`;
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

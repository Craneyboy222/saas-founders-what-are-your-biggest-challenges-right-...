export function formatCurrency(amount: number, currency: string = 'USD'): string {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    throw new Error('Currency error');
  }
}

export function convertCurrency(amount: number, rate: number): number {
  try {
    return amount * rate;
  } catch (error) {
    console.error('Error converting currency:', error);
    throw new Error('Currency error');
  }
}
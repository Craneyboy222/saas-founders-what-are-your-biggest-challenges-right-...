export function formatNumber(number: number, decimals: number = 2): string {
  try {
    return number.toFixed(decimals);
  } catch (error) {
    console.error('Error formatting number:', error);
    throw new Error('Formatting error');
  }
}

export function capitalizeFirstLetter(string: string): string {
  try {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } catch (error) {
    console.error('Error capitalizing string:', error);
    throw new Error('Formatting error');
  }
}
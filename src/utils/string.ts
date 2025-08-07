export function isEmailValid(email: string): boolean {
  try {
    const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return regex.test(email);
  } catch (error) {
    console.error('Error validating email:', error);
    throw new Error('String error');
  }
}

export function truncateString(str: string, num: number): string {
  try {
    return str.length > num ? str.slice(0, num) + '...' : str;
  } catch (error) {
    console.error('Error truncating string:', error);
    throw new Error('String error');
  }
}
import { format, parseISO } from 'date-fns';

export function formatDate(date: Date | string, formatStr: string = 'yyyy-MM-dd'): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  } catch (error) {
    console.error('Error formatting date:', error);
    throw new Error('Date error');
  }
}

export function addDays(date: Date, days: number): Date {
  try {
    return new Date(date.setDate(date.getDate() + days));
  } catch (error) {
    console.error('Error adding days:', error);
    throw new Error('Date error');
  }
}
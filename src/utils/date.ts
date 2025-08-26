import { format, parseISO, addDays, subDays } from 'date-fns';

export function formatDate(date: Date | string, formatStr: string = 'yyyy-MM-dd HH:mm:ss'): string {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return format(parsedDate, formatStr);
}

export function addDaysToDate(date: Date, days: number): Date {
  return addDays(date, days);
}

export function subtractDaysFromDate(date: Date, days: number): Date {
  return subDays(date, days);
}
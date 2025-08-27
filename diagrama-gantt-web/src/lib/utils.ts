import { format } from 'date-fns';

export function formatDate(date: string): string {
  return format(new Date(date), 'dd/MM/yyyy');
}

export function formatDateRange(startDate: string, endDate: string): string {
  const start = formatDate(startDate);
  const end = formatDate(endDate);
  return `${start} — ${end}`;
}

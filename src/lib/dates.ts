// Date math for the seed data. All dates are counted from the phone's today, in local time.

// ISO date for `days` from today at "HH:mm" (negative days = in the past).
export const getDateFromToday = (days: number, time: string): string => {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

// ISO date for `hours` before now.
export const getDateHoursAgo = (hours: number): string =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

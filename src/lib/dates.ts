// Date math and labels. All dates are counted from the phone's today, in local time.

const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
const weekdayFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
const shortDateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const longDayFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
});
export const minuteInMs = 60 * 1000;
const dayInMs = 24 * 60 * minuteInMs;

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

// ISO date about `minutes` from now, rounded down to a 5-minute mark (4:35 PM, not 4:37 PM).
export const getDateInMinutes = (minutes: number): string => {
  const step = 5 * minuteInMs;
  return new Date(Math.floor((Date.now() + minutes * minuteInMs) / step) * step).toISOString();
};

// Same key for any two times on the same calendar day.
export const toDayKey = (day: Date): string =>
  `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;

export const toStartOfDay = (day: Date): Date =>
  new Date(day.getFullYear(), day.getMonth(), day.getDate());

// Whole days from today to `date` (0 = today, 1 = tomorrow, -1 = yesterday).
export const getDaysFromToday = (date: Date): number =>
  Math.round((toStartOfDay(date).getTime() - toStartOfDay(new Date()).getTime()) / dayInMs);

// "4:30 PM", from an ISO date or an "HH:mm" time.
export const formatTime = (value: string): string => {
  if (!value.includes('T')) {
    const [hours, minutes] = value.split(':').map(Number);
    return timeFormat.format(new Date(2000, 0, 1, hours, minutes));
  }
  return timeFormat.format(new Date(value));
};

// "Today", "Tomorrow", "Tue" for this week, else "Dec 12".
export const formatDay = (iso: string): string => {
  const date = new Date(iso);
  const days = getDaysFromToday(date);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days > 1 && days < 7) return weekdayFormat.format(date);
  return shortDateFormat.format(date);
};

// "Today", else "Tue 24" (Book's day chips).
export const formatDayChip = (iso: string): string => {
  const date = new Date(iso);
  if (getDaysFromToday(date) === 0) return 'Today';
  return `${weekdayFormat.format(date)} ${date.getDate()}`;
};

// "Today, 4:30 PM" or "Tue, 10:00 AM".
export const formatDayAndTime = (iso: string): string => `${formatDay(iso)}, ${formatTime(iso)}`;

// "today at 4:30 PM" or "Tue at 10:00 AM", for inside a sentence.
export const formatWhen = (iso: string): string => {
  const day = formatDay(iso);
  const dayInSentence = day === 'Today' || day === 'Tomorrow' ? day.toLowerCase() : day;
  return `${dayInSentence} at ${formatTime(iso)}`;
};

// "Nov 22", for past sessions and Credits history.
export const formatShortDate = (iso: string): string => shortDateFormat.format(new Date(iso));

// "Tuesday, December 1".
export const formatLongDay = (day: Date): string => longDayFormat.format(day);

// Community feed headings: "Today", "Yesterday", then "Earlier".
export const getDayGroup = (iso: string): string => {
  const days = getDaysFromToday(new Date(iso));
  return days === 0 ? 'Today' : days === -1 ? 'Yesterday' : 'Earlier';
};

// "Just now", "2h ago", "3d ago".
export const formatTimeAgo = (iso: string): string => {
  const minutes = Math.floor((Date.now() - Date.parse(iso)) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / (24 * 60))}d ago`;
};

// "Good morning" until noon, "Good afternoon" until 6 PM, then "Good evening".
export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

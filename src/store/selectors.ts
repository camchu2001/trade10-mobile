import type { Booking, Teacher } from '@/data/types';
import { getDateFromToday } from '@/lib/dates';

// Your credit: minutes taught minus minutes learned. Only joined calls count.
export const getBalance = (bookings: Booking[]): number =>
  bookings.reduce((sum, booking) => {
    if (!booking.joinedAt) return sum;
    return booking.role === 'teacher' ? sum + booking.length : sum - booking.length;
  }, 0);

// A teacher's open times for the next `days` days, minus the ones you've booked.
// Today is always open, so the demo shows times today whatever the weekday.
export const getOpenTimes = (teacher: Teacher, bookings: Booking[], days = 14): string[] => {
  const now = Date.now();
  const booked = new Set(
    bookings.filter((booking) => booking.status === 'upcoming').map((booking) => booking.startsAt),
  );
  const open: string[] = [];
  for (let day = 0; day < days; day++) {
    const weekday = new Date(getDateFromToday(day, '00:00')).getDay();
    if (day > 0 && !teacher.weekdays.includes(weekday)) continue;
    for (const time of teacher.times) {
      const startsAt = getDateFromToday(day, time);
      if (Date.parse(startsAt) > now && !booked.has(startsAt)) open.push(startsAt);
    }
  }
  return open;
};

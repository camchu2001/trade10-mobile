import { ME } from '@/data/teachers';
import type { Availability, Booking, Session, Teacher } from '@/data/types';
import { getDateFromToday, getDaysFromToday, toDayKey } from '@/lib/dates';

// Minutes taught and learned. Only joined calls count.
export const getCreditTotals = (bookings: Booking[]): { earned: number; spent: number } =>
  bookings.reduce(
    (totals, booking) => {
      if (!booking.joinedAt) return totals;
      if (booking.role === 'teacher') return { ...totals, earned: totals.earned + booking.length };
      return { ...totals, spent: totals.spent + booking.length };
    },
    { earned: 0, spent: 0 },
  );

// Your credit: minutes taught minus minutes learned.
export const getBalance = (bookings: Booking[]): number => {
  const { earned, spent } = getCreditTotals(bookings);
  return earned - spent;
};

// Sessions you can find and book: not your own, and not from a teacher you blocked.
export const getBookableSessions = (sessions: Session[], blockedIds: string[]): Session[] =>
  sessions.filter((session) => session.teacherId !== ME && !blockedIds.includes(session.teacherId));

// Why this booking can't happen, or null when it can. The Book button shows the reason.
export const getBookingProblem = (
  session: Session | undefined,
  length: number,
  bookings: Booking[],
  blockedIds: string[],
): string | null => {
  if (!session || blockedIds.includes(session.teacherId)) return "This session isn't available.";
  if (session.teacherId === ME) return "This is your own session, so you can't book it.";
  const balance = getBalance(bookings);
  if (balance < length) return `You have ${balance} min credit; you need ${length}.`;
  return null;
};

// Why you can't join this call, or null when you can. Teaching, or a call you already
// joined, needs no credit.
export const getJoinProblem = (
  booking: Booking | undefined,
  bookings: Booking[],
): string | null => {
  if (!booking) return "This session isn't available.";
  if (booking.joinedAt || booking.role === 'teacher') return null;
  const balance = getBalance(bookings);
  if (balance < booking.length) {
    return `You have ${balance} min credit; this session needs ${booking.length}. Teach a session to earn more.`;
  }
  return null;
};

// A teacher's open times from today to the end of next month (the calendar's two months),
// minus the ones you've booked. Today is always open, so the demo shows times today.
export const getOpenTimes = (teacher: Teacher, bookings: Booking[]): string[] => {
  const today = new Date();
  const dayCount = getDaysFromToday(new Date(today.getFullYear(), today.getMonth() + 2, 0)) + 1;
  const now = Date.now();
  const booked = new Set(
    bookings.filter((booking) => booking.status === 'upcoming').map((booking) => booking.startsAt),
  );
  const open: string[] = [];
  for (let day = 0; day < dayCount; day++) {
    const weekday = new Date(getDateFromToday(day, '00:00')).getDay();
    if (day > 0 && !teacher.weekdays.includes(weekday)) continue;
    for (const time of teacher.times) {
      const startsAt = getDateFromToday(day, time);
      if (Date.parse(startsAt) > now && !booked.has(startsAt)) open.push(startsAt);
    }
  }
  return open;
};

// True when the day follows your weekly times; false when it has its own one-day times.
export const isRepeatingWeekly = (availability: Availability, day: Date): boolean =>
  !(toDayKey(day) in availability.dayTimes);

// Your open times on one day ("HH:mm"): its one-day times, else that weekday's.
export const getMyTimes = (availability: Availability, day: Date): string[] =>
  availability.dayTimes[toDayKey(day)] ?? availability.weeklyTimes[day.getDay()] ?? [];

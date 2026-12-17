import { ME } from '@/data/teachers';
import type { Availability, Booking, Session, Teacher } from '@/data/types';
import {
  formatTime,
  formatWhen,
  getDateFromToday,
  getDaysFromToday,
  minuteInMs,
  toDayKey,
} from '@/lib/dates';

export type CreditLine = {
  id: string;
  booking: Booking;
  kind: 'taught' | 'booked' | 'refund';
  // + for teaching and refunds, − for booking.
  minutes: number;
  at: string;
};

// Every move in your credit, newest first: + when you teach (once the call is joined), − when
// you book, and + back when you cancel or the session ends without you joining.
export const getCreditLines = (bookings: Booking[], now: number = Date.now()): CreditLine[] =>
  bookings
    .flatMap((booking): CreditLine[] => {
      const { id, length } = booking;
      if (booking.role === 'teacher') {
        if (!booking.joinedAt) return [];
        return [{ id, booking, kind: 'taught', minutes: length, at: booking.joinedAt }];
      }
      const booked: CreditLine = {
        id: `${id}-booked`,
        booking,
        kind: 'booked',
        minutes: -length,
        at: booking.bookedAt,
      };
      const isMissed =
        booking.status === 'upcoming' && !booking.joinedAt && getEndTime(booking) <= now;
      const refundAt =
        booking.canceledAt ?? (isMissed ? new Date(getEndTime(booking)).toISOString() : null);
      if (!refundAt) return [booked];
      return [
        booked,
        { id: `${id}-refund`, booking, kind: 'refund', minutes: length, at: refundAt },
      ];
    })
    .sort((a, b) => b.at.localeCompare(a.at));

// Minutes taught, and minutes spent learning (bookings minus refunds).
export const getCreditTotals = (bookings: Booking[]): { earned: number; spent: number } =>
  getCreditLines(bookings).reduce(
    (totals, line) =>
      line.kind === 'taught'
        ? { ...totals, earned: totals.earned + line.minutes }
        : { ...totals, spent: totals.spent - line.minutes },
    { earned: 0, spent: 0 },
  );

// Your credit: minutes taught minus minutes spent.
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

// Join opens this many minutes before a session starts, and closes when it ends.
const joinEarlyMinutes = 10;

// When a booking ends (ms).
const getEndTime = (booking: { startsAt: string; length: number }): number =>
  Date.parse(booking.startsAt) + booking.length * minuteInMs;

// When Join opens for a booking (ms).
const getJoinOpensTime = (booking: Booking): number =>
  Date.parse(booking.startsAt) - joinEarlyMinutes * minuteInMs;

// Whether Join is open yet, open now, or closed because the session ended.
export const getJoinTiming = (booking: Booking, now: number): 'early' | 'open' | 'ended' => {
  if (now < getJoinOpensTime(booking)) return 'early';
  return now < getEndTime(booking) ? 'open' : 'ended';
};

// On a booking's turned-off Join button.
export const joinOpensLabel = `Join opens ${joinEarlyMinutes} min before the start`;

// "This session ended today at 4:45 PM.", plus the refund when you booked it and didn't join.
export const getEndedNote = (booking: Booking): string => {
  const note = `This session ended ${formatWhen(new Date(getEndTime(booking)).toISOString())}.`;
  if (booking.role === 'teacher' || booking.joinedAt) return note;
  return `${note} Your ${booking.length} min are back in your credit.`;
};

// Why you can't join this call (too early or ended), or null when you can.
export const getJoinProblem = (
  booking: Booking | undefined,
  now: number = Date.now(),
): string | null => {
  if (!booking) return "This session isn't available.";
  const timing = getJoinTiming(booking, now);
  if (timing === 'early') return `${joinOpensLabel}.`;
  if (timing === 'ended') return getEndedNote(booking);
  return null;
};

// Your upcoming session that this time would overlap, if any. Back-to-back is fine.
const findClash = (startsAt: string, length: number, bookings: Booking[]): Booking | undefined =>
  bookings.find(
    (booking) =>
      booking.status === 'upcoming' &&
      Date.parse(booking.startsAt) < getEndTime({ startsAt, length }) &&
      Date.parse(startsAt) < getEndTime(booking),
  );

// Why this time can't be booked because it overlaps one of your sessions, or null when it's
// free. Times that clash stay on the list; Book explains instead.
export const getClashProblem = (
  startsAt: string,
  length: number,
  bookings: Booking[],
): string | null => {
  const clash = findClash(startsAt, length, bookings);
  if (!clash) return null;
  return `This overlaps your ${formatTime(clash.startsAt)} session. Pick another time or length.`;
};

// The first open time after `startsAt` that doesn't overlap your sessions, or null.
export const getNextFreeTime = (
  openTimes: string[],
  startsAt: string,
  length: number,
  bookings: Booking[],
): string | null =>
  openTimes.find(
    (time) => Date.parse(time) > Date.parse(startsAt) && !findClash(time, length, bookings),
  ) ?? null;

// A teacher's open times from today to the end of next month (the calendar's two months),
// minus the ones you've booked with them. Today is always open, so the demo shows times today.
export const getOpenTimes = (teacher: Teacher, bookings: Booking[]): string[] => {
  const today = new Date();
  const dayCount = getDaysFromToday(new Date(today.getFullYear(), today.getMonth() + 2, 0)) + 1;
  const now = Date.now();
  const booked = new Set(
    bookings
      .filter((booking) => booking.status === 'upcoming' && booking.personId === teacher.id)
      .map((booking) => booking.startsAt),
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

import { create } from 'zustand';

import { createSeed, type SeedData } from '@/data/seed';
import { ME } from '@/data/teachers';
import type {
  Booking,
  BookingNotes,
  CommunityRequest,
  Length,
  Profile,
  Session,
} from '@/data/types';
import { toDayKey } from '@/lib/dates';
import { getBookingProblem, getJoinProblem, getMyTimes } from '@/store/selectors';

type NewBooking = { sessionId: string; length: Length; startsAt: string; notes: BookingNotes };
type NewRequest = Omit<CommunityRequest, 'id' | 'authorId' | 'postedAt'>;
type NewOffer = Omit<Session, 'id' | 'teacherId' | 'rating' | 'reviewCount' | 'isFeatured'>;

type DemoStore = SeedData & {
  bookSession: (booking: NewBooking) => string | null;
  cancelBooking: (id: string) => void;
  updateBookingNotes: (id: string, notes: BookingNotes) => void;
  joinCall: (id: string) => boolean;
  endCall: (id: string) => void;
  rateSession: (id: string, rating: number, review: string) => void;
  postRequest: (request: NewRequest) => string;
  updateRequest: (id: string, changes: NewRequest) => void;
  closeRequest: (id: string) => void;
  offerHelp: (requestId: string) => void;
  withdrawOffer: (requestId: string) => void;
  blockTeacher: (teacherId: string) => void;
  updateProfile: (changes: Partial<Profile>) => void;
  createOffer: (offer: NewOffer) => string;
  setMyTimes: (day: Date, times: string[]) => void;
  setRepeatsWeekly: (day: Date, repeats: boolean) => void;
};

let idCount = 0;
const createId = (prefix: string): string => `${prefix}-${idCount++}`;

const cancel = (booking: Booking): Booking => ({
  ...booking,
  status: 'canceled',
  canceledAt: new Date().toISOString(),
});

const updateBooking = (
  bookings: Booking[],
  id: string,
  change: (booking: Booking) => Booking,
): Booking[] => bookings.map((booking) => (booking.id === id ? change(booking) : booking));

// All the app's data, in memory only.
export const useDemoStore = create<DemoStore>()((set, get) => ({
  ...createSeed(),

  // Adds the booking to My Sessions and takes its minutes from your credit.
  bookSession: (booking) => {
    const { sessions, bookings, blockedIds } = get();
    const session = sessions.find((item) => item.id === booking.sessionId);
    if (!session || getBookingProblem(session, booking.length, bookings, blockedIds)) return null;
    const id = createId('booking');
    const added: Booking = {
      ...booking,
      id,
      personId: session.teacherId,
      role: 'learner',
      status: 'upcoming',
      bookedAt: new Date().toISOString(),
    };
    set({ bookings: [...bookings, added] });
    return id;
  },

  // Cancels a booking you haven't joined yet; its minutes come back to your credit.
  cancelBooking: (id) =>
    set(({ bookings }) => ({
      bookings: updateBooking(bookings, id, (item) => (item.joinedAt ? item : cancel(item))),
    })),

  updateBookingNotes: (id, notes) =>
    set(({ bookings }) => ({
      bookings: updateBooking(bookings, id, (item) => ({ ...item, notes })),
    })),

  // Marks the call joined; teaching earns its minutes now. Returns false, and changes nothing,
  // when Join isn't open.
  joinCall: (id) => {
    const { bookings } = get();
    const booking = bookings.find((item) => item.id === id);
    if (!booking || getJoinProblem(booking)) return false;
    if (booking.joinedAt) return true;
    const joinedAt = new Date().toISOString();
    set({ bookings: updateBooking(bookings, id, (item) => ({ ...item, joinedAt })) });
    return true;
  },

  // Moves the session to Past.
  endCall: (id) =>
    set(({ bookings }) => ({
      bookings: updateBooking(bookings, id, (item) => ({ ...item, status: 'done' })),
    })),

  rateSession: (id, rating, review) =>
    set(({ bookings }) => ({
      bookings: updateBooking(bookings, id, (item) => ({ ...item, rating, review })),
    })),

  // Puts your request at the top of Community.
  postRequest: (request) => {
    const id = createId('request');
    const added = { ...request, id, authorId: ME, postedAt: new Date().toISOString() };
    set(({ requests }) => ({ requests: [added, ...requests] }));
    return id;
  },

  // Changes your request; it keeps its place and time.
  updateRequest: (id, changes) =>
    set(({ requests }) => ({
      requests: requests.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    })),

  // Takes your request off Community.
  closeRequest: (id) =>
    set(({ requests }) => ({ requests: requests.filter((item) => item.id !== id) })),

  offerHelp: (requestId) =>
    set(({ offeredRequestIds }) => ({ offeredRequestIds: [...offeredRequestIds, requestId] })),

  withdrawOffer: (requestId) =>
    set(({ offeredRequestIds }) => ({
      offeredRequestIds: offeredRequestIds.filter((id) => id !== requestId),
    })),

  // Hides the teacher everywhere and cancels the bookings with them you haven't joined.
  blockTeacher: (teacherId) =>
    set(({ blockedIds, bookings }) => ({
      blockedIds: blockedIds.includes(teacherId) ? blockedIds : [...blockedIds, teacherId],
      bookings: bookings.map((item) =>
        item.personId === teacherId && item.status === 'upcoming' && !item.joinedAt
          ? cancel(item)
          : item,
      ),
    })),

  updateProfile: (changes) => set(({ profile }) => ({ profile: { ...profile, ...changes } })),

  // Adds your offer to Profile ("Sessions you teach"); others can find and book it.
  createOffer: (offer) => {
    const id = createId('offer');
    const added: Session = { ...offer, id, teacherId: ME, rating: 0, reviewCount: 0 };
    set(({ sessions }) => ({ sessions: [added, ...sessions] }));
    return id;
  },

  // Changes the day's times. If the day repeats weekly, every week's same weekday changes too.
  setMyTimes: (day, times) =>
    set(({ availability }) => {
      const sorted = [...times].sort();
      const key = toDayKey(day);
      if (key in availability.dayTimes) {
        return {
          availability: { ...availability, dayTimes: { ...availability.dayTimes, [key]: sorted } },
        };
      }
      const weeklyTimes = { ...availability.weeklyTimes, [day.getDay()]: sorted };
      return { availability: { ...availability, weeklyTimes } };
    }),

  // On: the day's times become that weekday's times every week. Off: they apply to this day only.
  setRepeatsWeekly: (day, repeats) =>
    set(({ availability }) => {
      const key = toDayKey(day);
      const times = getMyTimes(availability, day);
      const { [key]: _removed, ...dayTimes } = availability.dayTimes;
      if (repeats) {
        const weeklyTimes = { ...availability.weeklyTimes, [day.getDay()]: times };
        return { availability: { weeklyTimes, dayTimes } };
      }
      return { availability: { ...availability, dayTimes: { ...dayTimes, [key]: times } } };
    }),
}));

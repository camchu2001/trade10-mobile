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
import { getBalance } from '@/store/selectors';

type NewBooking = { sessionId: string; length: Length; startsAt: string; notes: BookingNotes };
type NewRequest = Omit<CommunityRequest, 'id' | 'authorId' | 'postedAt'>;
type NewOffer = Omit<Session, 'id' | 'teacherId' | 'rating' | 'reviewCount' | 'isFeatured'>;

type DemoStore = SeedData & {
  bookSession: (booking: NewBooking) => string | null;
  cancelBooking: (id: string) => void;
  joinCall: (id: string) => boolean;
  endCall: (id: string) => void;
  rateSession: (id: string, rating: number, review: string) => void;
  postRequest: (request: NewRequest) => string;
  blockTeacher: (teacherId: string) => void;
  updateProfile: (changes: Partial<Profile>) => void;
  createOffer: (offer: NewOffer) => string;
  resetDemoData: () => void;
};

let idCount = 0;
const createId = (prefix: string): string => `${prefix}-${idCount++}`;

const updateBooking = (
  bookings: Booking[],
  id: string,
  change: (booking: Booking) => Booking,
): Booking[] => bookings.map((booking) => (booking.id === id ? change(booking) : booking));

// All the app's data, in memory only.
export const useDemoStore = create<DemoStore>()((set, get) => ({
  ...createSeed(),

  // Adds the booking to My Sessions. Credit only comes off when you join the call.
  bookSession: (booking) => {
    const { sessions, bookings, blockedIds } = get();
    const session = sessions.find((item) => item.id === booking.sessionId);
    if (!session || session.teacherId === ME || blockedIds.includes(session.teacherId)) return null;
    if (getBalance(bookings) < booking.length) return null;
    const id = createId('booking');
    const added: Booking = {
      ...booking,
      id,
      personId: session.teacherId,
      role: 'learner',
      status: 'upcoming',
    };
    set({ bookings: [...bookings, added] });
    return id;
  },

  // Removes a booking you haven't joined yet. Nothing changes in Credits.
  cancelBooking: (id) =>
    set(({ bookings }) => ({
      bookings: bookings.filter((item) => item.id !== id || item.joinedAt !== undefined),
    })),

  // Takes the length off your credit (once) and adds the line to Credits history.
  // Returns false, and changes nothing, when your credit is too low.
  joinCall: (id) => {
    const { bookings } = get();
    const booking = bookings.find((item) => item.id === id);
    if (!booking) return false;
    if (booking.joinedAt) return true;
    if (getBalance(bookings) < booking.length) return false;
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

  // Hides the teacher everywhere and cancels the bookings with them you haven't joined.
  blockTeacher: (teacherId) =>
    set(({ blockedIds, bookings }) => ({
      blockedIds: blockedIds.includes(teacherId) ? blockedIds : [...blockedIds, teacherId],
      bookings: bookings.filter(
        (item) =>
          item.personId !== teacherId || item.status !== 'upcoming' || item.joinedAt !== undefined,
      ),
    })),

  updateProfile: (changes) => set(({ profile }) => ({ profile: { ...profile, ...changes } })),

  // Adds your offer to Profile ("Your sessions"); others can find and book it.
  createOffer: (offer) => {
    const id = createId('offer');
    const added: Session = { ...offer, id, teacherId: ME, rating: 0, reviewCount: 0 };
    set(({ sessions }) => ({ sessions: [added, ...sessions] }));
    return id;
  },

  resetDemoData: () => set(createSeed()),
}));

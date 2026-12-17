import { seedSessions } from '@/data/sessions';
import type {
  Availability,
  Booking,
  BookingNotes,
  CommunityRequest,
  Profile,
  Session,
} from '@/data/types';
import { getDateFromToday, getDateHoursAgo, getDateInMinutes } from '@/lib/dates';

// Everything a tester can change.
export type SeedData = {
  profile: Profile;
  sessions: Session[];
  bookings: Booking[];
  requests: CommunityRequest[];
  blockedIds: string[];
  // Community requests you tapped "Offer to help" on.
  offeredRequestIds: string[];
  availability: Availability;
};

const profile: Profile = {
  name: 'Alex Kim',
  headline: 'Grad student · Northeastern',
  bio: 'Learning to bake bread and speak Spanish. Happy to help with Python and resume reviews.',
  skills: ['Python', 'Resume review'],
  experience: 'Python teaching assistant for 2 semesters · Taught 6 sessions on Trade 10',
  interests: ['Baking', 'Spanish', 'Photography', 'Guitar'],
};

// Tuesday, Wednesday, Thursday and Saturday, like the Figma frame.
const availability: Availability = {
  weeklyTimes: {
    2: ['10:00', '15:00', '17:30'],
    3: ['10:00', '15:00'],
    4: ['17:30'],
    6: ['11:00'],
  },
  dayTimes: {},
};

const noNotes: BookingNotes = { practicing: '', needHelp: '', feedback: '' };

// Past sessions are already joined. Credits: +225 taught, −30 learned, −75 for the 3 upcoming
// bookings = 120.
const createPastBooking = (
  id: string,
  sessionId: string,
  personId: string,
  role: Booking['role'],
  length: Booking['length'],
  daysAgo: number,
): Booking => {
  const startsAt = getDateFromToday(-daysAgo, '18:00');
  return {
    id,
    sessionId,
    personId,
    role,
    length,
    startsAt,
    notes: noNotes,
    status: 'done',
    bookedAt: getDateFromToday(-daysAgo - 2, '12:00'),
    joinedAt: startsAt,
  };
};

const createBookings = (): Booking[] => [
  {
    id: 'spanish-today',
    sessionId: 'spanish-conversation',
    personId: 'lucia',
    role: 'learner',
    length: 30,
    // Starts 5–10 min after the app opens, so Join works from the first minute until 35–40 min in.
    startsAt: getDateInMinutes(10),
    notes: {
      practicing: 'Spanish conversation',
      needHelp: 'Speaking faster without freezing',
      feedback: 'My past-tense verbs',
    },
    status: 'upcoming',
    bookedAt: getDateFromToday(-1, '12:00'),
  },
  {
    id: 'guitar-soon',
    sessionId: 'guitar-chords',
    personId: 'jordan',
    role: 'learner',
    length: 15,
    startsAt: getDateFromToday(2, '10:00'),
    notes: {
      practicing: 'Switching between G and C chords',
      needHelp: 'My chord changes are slow and the strings buzz',
      feedback: 'My fretting-hand position',
    },
    status: 'upcoming',
    bookedAt: getDateFromToday(-2, '12:00'),
  },
  {
    id: 'web-page-soon',
    sessionId: 'first-web-page',
    personId: 'theo',
    role: 'learner',
    length: 30,
    startsAt: getDateFromToday(4, '18:00'),
    notes: {
      practicing: 'A one-page site for my photos',
      needHelp: 'My layout breaks on a phone screen',
      feedback: 'How I wrote my CSS',
    },
    status: 'upcoming',
    bookedAt: getDateFromToday(-1, '15:00'),
  },
  createPastBooking('theory-past', 'theory-basics', 'mei', 'learner', 15, 10),
  createPastBooking('resume-past', 'resume-review', 'sam', 'teacher', 30, 12),
  { ...createPastBooking('sourdough-past', 'sourdough', 'priya', 'learner', 15, 14), rating: 5 },
  createPastBooking('python-past', 'python-lists', 'marco', 'teacher', 45, 17),
  createPastBooking('resume-past-2', 'resume-review', 'hana', 'teacher', 30, 6),
  createPastBooking('python-past-2', 'python-lists', 'claire', 'teacher', 45, 8),
  createPastBooking('python-past-3', 'python-lists', 'priya', 'teacher', 45, 20),
  createPastBooking('resume-past-3', 'resume-review', 'mei', 'teacher', 30, 22),
];

const createRequests = (): CommunityRequest[] => [
  {
    id: 'lucia-python',
    authorId: 'lucia',
    topic: 'Coding',
    tags: ['Python', 'Debugging'],
    title: 'Help me fix my first Python script',
    need: 'My script that renames my photos stops halfway. Walk me through what is wrong.',
    feedback: 'Show me how to find the bug myself next time',
    level: 'Beginner',
    length: 15,
    postedAt: getDateHoursAgo(1),
  },
  {
    id: 'priya-sourdough',
    authorId: 'priya',
    topic: 'Baking',
    tags: ['Sourdough', 'Bread'],
    title: 'Feedback on my sourdough shaping',
    need: 'My loaf spreads flat after shaping. I want someone to watch my technique and tell me what I am missing.',
    feedback: 'Watch my shaping and tell me what to fix',
    level: 'Beginner',
    length: 15,
    postedAt: getDateHoursAgo(2),
  },
  {
    id: 'marco-english',
    authorId: 'marco',
    topic: 'Languages',
    tags: ['English', 'Pronunciation'],
    title: 'Help me prepare a 2-minute English intro',
    need: 'I have a job interview next week. I want someone to listen to my intro and correct my pronunciation.',
    feedback: 'Correct my pronunciation',
    level: 'Intermediate',
    length: 15,
    postedAt: getDateHoursAgo(5),
  },
  {
    id: 'sam-sheet-music',
    authorId: 'sam',
    topic: 'Music',
    tags: ['Sheet music', 'Music theory'],
    title: 'Help me read sheet music for one song',
    need: 'I play by ear. I want to follow the notes for one simple song.',
    feedback: 'Tell me which habits to practice every day',
    level: 'Beginner',
    length: 30,
    postedAt: getDateFromToday(-1, '18:00'),
  },
  {
    id: 'mei-spanish',
    authorId: 'mei',
    topic: 'Languages',
    tags: ['Spanish', 'Conversation'],
    title: 'Practice Spanish small talk with me',
    need: 'I freeze when strangers talk to me. I want a short practice chat.',
    feedback: 'Correct my mistakes after we talk, not during',
    level: 'Intermediate',
    length: 15,
    postedAt: getDateFromToday(-3, '11:00'),
  },
  {
    id: 'theo-cookies',
    authorId: 'theo',
    topic: 'Baking',
    tags: ['Cookies'],
    title: 'Why do my cookies come out flat?',
    need: 'Every batch spreads into one big thin cookie. I want someone to check my recipe and steps.',
    feedback: 'Tell me which step to change first',
    level: 'Beginner',
    length: 15,
    postedAt: getDateHoursAgo(3),
  },
  {
    id: 'jordan-web-page',
    authorId: 'jordan',
    topic: 'Coding',
    tags: ['HTML', 'Web design'],
    title: 'Help me make a simple page for my lessons',
    need: 'I want one page with my prices and a contact link. I have never written code.',
    feedback: 'Show me what to learn next',
    level: 'Beginner',
    length: 30,
    postedAt: getDateFromToday(-1, '14:00'),
  },
  {
    id: 'hana-guitar',
    authorId: 'hana',
    topic: 'Music',
    tags: ['Guitar'],
    title: 'Teach me to tune my guitar by ear',
    need: 'I always use a tuner app. I want to hear when a string is off and fix it myself.',
    feedback: 'Tell me if I am close or still off',
    level: 'Beginner',
    length: 15,
    postedAt: getDateFromToday(-2, '20:00'),
  },
  {
    id: 'noah-french',
    authorId: 'noah',
    topic: 'Languages',
    tags: ['French', 'Conversation'],
    title: 'Order at a café in French',
    need: 'I visit Paris next month. I want to practice ordering coffee and pastries out loud.',
    feedback: 'Correct my accent on the hard words',
    level: 'Beginner',
    length: 15,
    postedAt: getDateFromToday(-4, '10:00'),
  },
  {
    id: 'claire-git',
    authorId: 'claire',
    topic: 'Coding',
    tags: ['Git'],
    title: 'Review how my team uses Git',
    need: 'We keep getting merge conflicts. I want someone to look at how we branch and merge.',
    feedback: 'Suggest a simpler way to work',
    level: 'Advanced',
    length: 45,
    postedAt: getDateFromToday(-6, '16:00'),
  },
];

// Called at launch, so dates are always counted from today.
export const createSeed = (): SeedData => ({
  profile,
  sessions: seedSessions,
  bookings: createBookings(),
  requests: createRequests(),
  blockedIds: [],
  offeredRequestIds: [],
  availability,
});

// Shapes of the seed data and of everything a tester can add.

export type Length = 15 | 30 | 45;
export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'All levels';
export type LevelFilter = Exclude<Level, 'All levels'>;
// Other: a skill the app has no tags for (e.g. Cooking).
export type Topic = 'Music' | 'Languages' | 'Coding' | 'Baking' | 'Other';

// Times are "HH:mm" (24h); days are 0 = Sunday … 6 = Saturday.
export type Teacher = {
  id: string;
  // The skill they teach. Their photo takes its color.
  topic: Topic;
  name: string;
  headline: string;
  rating: number;
  sessionCount: number;
  bio: string;
  skills: string[];
  experience: string;
  weekdays: number[];
  times: string[];
};

// Your open times. `weeklyTimes` repeat every week (key = weekday); `dayTimes` replace them on
// one day only (key = toDayKey).
export type Availability = {
  weeklyTimes: Record<number, string[]>;
  dayTimes: Record<string, string[]>;
};

export type Profile = {
  name: string;
  headline: string;
  bio: string;
  skills: string[];
  experience: string;
  interests: string[];
};

export type Session = {
  id: string;
  teacherId: string;
  title: string;
  topic: Topic;
  level: Level;
  lengths: Length[];
  about: string;
  learn: string[];
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
};

export type BookingNotes = { practicing: string; needHelp: string; feedback: string };

// `personId` is the other person on the call.
export type Booking = {
  id: string;
  sessionId: string;
  personId: string;
  role: 'learner' | 'teacher';
  length: Length;
  startsAt: string;
  notes: BookingNotes;
  status: 'upcoming' | 'done' | 'canceled';
  // Booking takes the minutes from your credit; canceling gives them back.
  bookedAt: string;
  canceledAt?: string;
  joinedAt?: string;
  rating?: number;
  review?: string;
};

export type CommunityRequest = {
  id: string;
  authorId: string;
  topic: Topic;
  tags: string[];
  title: string;
  need: string;
  feedback: string;
  level: Level;
  length: Length;
  postedAt: string;
};

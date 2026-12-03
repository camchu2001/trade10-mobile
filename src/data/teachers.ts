import type { Teacher } from '@/data/types';

// The tester's own id, used as teacherId on their offers and authorId on their requests.
export const ME = 'me';

export const teachers: Teacher[] = [
  {
    id: 'jordan',
    name: 'Jordan Lee',
    headline: 'Guitar teacher · Boston',
    rating: 4.9,
    sessionCount: 31,
    bio: 'I have played guitar for 12 years and love helping beginners play their first songs. I focus on clean chord changes and steady strumming.',
    skills: ['Guitar', 'Chord changes', 'Strumming', 'Music theory'],
    experience: '5 years teaching group lessons · 31 sessions on Trade 10',
    weekdays: [2, 3, 4, 6],
    times: ['10:00', '10:30', '15:00', '17:30'],
  },
  {
    id: 'lucia',
    name: 'Lucía Gómez',
    headline: 'Spanish teacher · Native speaker',
    rating: 4.8,
    sessionCount: 52,
    bio: 'I help learners speak Spanish with confidence. We practice real conversations and fix the mistakes that matter most.',
    skills: ['Spanish', 'Conversation', 'Pronunciation', 'Grammar'],
    experience: '3 years tutoring · 52 sessions on Trade 10',
    weekdays: [1, 2, 4, 5],
    times: ['09:00', '12:00', '16:30', '18:00'],
  },
  {
    id: 'sam',
    name: 'Sam Rivera',
    headline: 'Fingerstyle guitarist · Providence',
    rating: 4.7,
    sessionCount: 18,
    bio: 'I play fingerstyle folk and teach players who know their chords and want more.',
    skills: ['Guitar', 'Fingerstyle', 'Folk'],
    experience: 'Plays at local cafés · 18 sessions on Trade 10',
    weekdays: [1, 3, 5],
    times: ['09:00', '13:00', '19:00'],
  },
  {
    id: 'mei',
    name: 'Mei Tan',
    headline: 'Music theory tutor · Cambridge',
    rating: 4.8,
    sessionCount: 44,
    bio: 'Music theory without the headache. I explain scales and chords with songs you know.',
    skills: ['Music theory', 'Piano', 'Guitar'],
    experience: 'Music student at Berklee · 44 sessions on Trade 10',
    weekdays: [0, 3, 6],
    times: ['11:00', '14:00', '18:30'],
  },
  {
    id: 'priya',
    name: 'Priya Shah',
    headline: 'Home baker · Somerville',
    rating: 4.9,
    sessionCount: 12,
    bio: 'I bake bread every weekend and love helping people start their first sourdough.',
    skills: ['Baking', 'Sourdough', 'Bread'],
    experience: 'Weekend baker for 6 years · 12 sessions on Trade 10',
    weekdays: [0, 6],
    times: ['10:00', '15:00'],
  },
  {
    id: 'marco',
    name: 'Marco Diaz',
    headline: 'Software engineer · Boston',
    rating: 4.6,
    sessionCount: 9,
    bio: 'I write code for a living and like making Git and the command line less scary.',
    skills: ['Git', 'JavaScript', 'Command line'],
    experience: 'Backend engineer for 4 years · 9 sessions on Trade 10',
    weekdays: [2, 4],
    times: ['12:30', '20:00'],
  },
];

export const getTeacher = (id: string): Teacher | undefined =>
  teachers.find((teacher) => teacher.id === id);

// A person's full name for display, or "Someone" if they're not in the seed.
export const getPersonName = (id: string): string => getTeacher(id)?.name ?? 'Someone';

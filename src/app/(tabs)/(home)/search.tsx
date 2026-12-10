import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { Rating } from '@/components/sessions/Rating';
import { getPersonName, getTeacher, teachers } from '@/data/teachers';
import type { LevelFilter, Session, Teacher } from '@/data/types';
import { formatDayAndTime, toDayKey } from '@/lib/dates';
import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { EmptyState } from '@/primitives/EmptyState';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';
import { SearchBar } from '@/primitives/SearchBar';
import { SkeletonList } from '@/primitives/Skeleton';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBookableSessions, getOpenTimes } from '@/store/selectors';

type SearchTab = 'sessions' | 'teachers';

const levels: LevelFilter[] = ['Beginner', 'Intermediate', 'Advanced'];

// A short pretend wait after each change, so testers see results "load".
const fakeWaitMs = 500;

const hasText = (texts: string[], query: string): boolean =>
  texts.some((text) => text.toLowerCase().includes(query));

const SearchResults = () => {
  const params = useLocalSearchParams<{ q?: string }>();
  const sessions = useDemoStore((state) => state.sessions);
  const bookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const [query, setQuery] = useState(params.q ?? '');
  const [tab, setTab] = useState<SearchTab>('sessions');
  const [level, setLevel] = useState<LevelFilter | null>(null);
  const [isTodayOnly, setIsTodayOnly] = useState(false);
  const [loadedSearch, setLoadedSearch] = useState<string | null>(null);

  // Each new search (word or filter) shows the loading rows until its wait ends.
  const search = `${query}|${level}|${isTodayOnly}`;
  const isLoading = loadedSearch !== search;
  useEffect(() => {
    const timer = setTimeout(() => setLoadedSearch(search), fakeWaitMs);
    return () => clearTimeout(timer);
  }, [search]);

  const toggleLevel = (value: LevelFilter): void => setLevel(level === value ? null : value);
  const clearSearch = (): void => {
    setQuery('');
    setLevel(null);
    setIsTodayOnly(false);
  };

  const searchText = query.trim().toLowerCase();
  const visibleTeachers = teachers.filter((teacher) => !blockedIds.includes(teacher.id));
  const openTimes = new Map(
    visibleTeachers.map((teacher) => [teacher.id, getOpenTimes(teacher, bookings)]),
  );
  const today = toDayKey(new Date());
  const isOpenToday = (teacherId: string): boolean =>
    (openTimes.get(teacherId) ?? []).some((time) => toDayKey(new Date(time)) === today);

  const sessionMatches = (session: Session): boolean => {
    const teacher = getTeacher(session.teacherId);
    return hasText(
      [
        session.title,
        session.topic,
        session.level,
        teacher?.name ?? '',
        ...(teacher?.skills ?? []),
      ],
      searchText,
    );
  };
  const foundSessions = getBookableSessions(sessions, blockedIds).filter(
    (session) =>
      sessionMatches(session) &&
      (!level || session.level === level || session.level === 'All levels') &&
      (!isTodayOnly || isOpenToday(session.teacherId)),
  );
  const teacherMatches = (teacher: Teacher): boolean =>
    hasText([teacher.name, teacher.headline, ...teacher.skills], searchText) ||
    sessions.some((session) => session.teacherId === teacher.id && sessionMatches(session));
  const foundTeachers = visibleTeachers.filter(teacherMatches);
  const resultCount = tab === 'sessions' ? foundSessions.length : foundTeachers.length;
  const noun = tab === 'sessions' ? 'session' : 'teacher';

  return (
    <Screen header={<Header title="Search" />}>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search a skill, e.g. guitar"
        autoFocus={!params.q}
      />
      <View className="flex-row gap-2">
        <Chip
          label={`Sessions (${foundSessions.length})`}
          variant={tab === 'sessions' ? 'selected' : 'outline'}
          ticksOnTap={tab !== 'sessions'}
          onPress={() => setTab('sessions')}
        />
        <Chip
          label={`Teachers (${foundTeachers.length})`}
          variant={tab === 'teachers' ? 'selected' : 'outline'}
          ticksOnTap={tab !== 'teachers'}
          onPress={() => setTab('teachers')}
        />
      </View>

      {tab === 'sessions' ? (
        <>
          <Text variant="label" className="text-muted-foreground">
            Filters
          </Text>
          <View className="flex-row flex-wrap gap-2">
            <Chip
              label="Available today"
              variant={isTodayOnly ? 'selected' : 'outline'}
              ticksOnTap
              onPress={() => setIsTodayOnly(!isTodayOnly)}
            />
            {levels.map((value) => (
              <Chip
                key={value}
                label={value}
                variant={level === value ? 'selected' : 'outline'}
                ticksOnTap
                onPress={() => toggleLevel(value)}
              />
            ))}
          </View>
        </>
      ) : null}

      {isLoading ? <SkeletonList /> : null}
      {!isLoading && resultCount === 0 ? (
        <EmptyState
          art={<EmptyArt kind="search" />}
          title={`No ${noun}s found`}
          message="Try another word, or clear the search and filters.">
          <Button variant="secondary" onPress={clearSearch}>
            <ButtonText>Clear search</ButtonText>
          </Button>
        </EmptyState>
      ) : null}
      {!isLoading && resultCount > 0 ? (
        <Text variant="label" className="text-muted-foreground">
          {resultCount} {resultCount === 1 ? noun : `${noun}s`}
          {searchText ? ` for “${query.trim()}”` : ''}
        </Text>
      ) : null}

      {!isLoading && tab === 'sessions'
        ? foundSessions.map((session) => {
            const nextTime = openTimes.get(session.teacherId)?.[0];
            return (
              <ListRow
                key={session.id}
                title={session.title}
                subtitle={`with ${getPersonName(session.teacherId)} · ${session.level}`}
                leading={<PersonAvatar personId={session.teacherId} />}
                onPress={() =>
                  router.push({ pathname: '/session/[id]', params: { id: session.id } })
                }>
                <Rating
                  rating={session.rating}
                  reviewCount={session.reviewCount}
                  detail={nextTime ? `Next: ${formatDayAndTime(nextTime)}` : undefined}
                />
              </ListRow>
            );
          })
        : null}
      {!isLoading && tab === 'teachers'
        ? foundTeachers.map((teacher) => (
            <ListRow
              key={teacher.id}
              title={teacher.name}
              subtitle={teacher.headline}
              leading={<PersonAvatar personId={teacher.id} />}
              onPress={() =>
                router.push({ pathname: '/teacher/[id]', params: { id: teacher.id } })
              }>
              <Rating rating={teacher.rating} detail={`${teacher.sessionCount} sessions`} />
            </ListRow>
          ))
        : null}
    </Screen>
  );
};

export default SearchResults;

import { type Href, router } from 'expo-router';
import CalendarX from 'lucide-react-native/icons/calendar-x';
import { useState } from 'react';
import { View } from 'react-native';

import { BookingRow } from '@/components/sessions/BookingRow';
import { Rating } from '@/components/sessions/Rating';
import { topics } from '@/data/sessions';
import { getTeacher } from '@/data/teachers';
import { getGreeting } from '@/lib/dates';
import { formatLengths, getFirstName } from '@/lib/format';
import { Avatar } from '@/primitives/Avatar';
import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { CreditPill } from '@/primitives/CreditPill';
import { Dialog } from '@/primitives/Dialog';
import { EmptyState } from '@/primitives/EmptyState';
import { ListRow } from '@/primitives/ListRow';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { SearchButton } from '@/primitives/SearchBar';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBalance, getBookableSessions } from '@/store/selectors';

type SectionTitleProps = { title: string; linkLabel: string; href: Href };

// A section title with a small link on the right ("See all", "View all").
const SectionTitle = ({ title, linkLabel, href }: SectionTitleProps) => (
  <View className="mt-3 flex-row items-center justify-between">
    <Text variant="subhead">{title}</Text>
    <Button
      variant="ghost"
      size="sm"
      accessibilityLabel={`${linkLabel}: ${title}`}
      onPress={() => router.push(href)}
      className="px-0">
      <ButtonText weight="regular" className="text-muted-foreground">
        {linkLabel}
      </ButtonText>
    </Button>
  </View>
);

const Home = () => {
  const profile = useDemoStore((state) => state.profile);
  const sessions = useDemoStore((state) => state.sessions);
  const bookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const resetDemoData = useDemoStore((state) => state.resetDemoData);
  const [isResetOpen, setIsResetOpen] = useState(false);

  const bookable = getBookableSessions(sessions, blockedIds);
  const featured = bookable.filter((session) => session.isFeatured);
  const shownFeatured = featured.length > 0 ? featured : bookable.slice(0, 2);
  const nextBooking = bookings
    .filter((booking) => booking.status === 'upcoming')
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];

  const reset = (): void => {
    resetDemoData();
    setIsResetOpen(false);
  };

  return (
    <Screen>
      <PageTitle title="Trade10" onHoldTitle={() => setIsResetOpen(true)}>
        <CreditPill minutes={getBalance(bookings)} />
        <Avatar size="sm" />
      </PageTitle>
      <View>
        <Text variant="body-small" className="text-muted-foreground">
          {getGreeting()}
        </Text>
        <Text variant="title">Hi, {getFirstName(profile.name)}</Text>
      </View>
      <SearchButton
        placeholder="Search a skill, e.g. guitar"
        onPress={() => router.push('/search')}
      />

      <SectionTitle title="Skill categories" linkLabel="See all" href="/search" />
      <View className="flex-row flex-wrap gap-2">
        {topics.map((topic) => (
          <Chip
            key={topic}
            label={topic}
            onPress={() => router.push({ pathname: '/search', params: { q: topic } })}
          />
        ))}
      </View>

      <SectionTitle title="Featured sessions" linkLabel="See all" href="/search" />
      {shownFeatured.map((session) => (
        <ListRow
          key={session.id}
          title={session.title}
          subtitle={`${getFirstName(getTeacher(session.teacherId)?.name ?? '')} · ${formatLengths(session.lengths)}`}
          leading="image"
          onPress={() => router.push({ pathname: '/session/[id]', params: { id: session.id } })}
          action={<Rating rating={session.rating} />}
        />
      ))}

      <SectionTitle title="Upcoming sessions" linkLabel="View all" href="/sessions" />
      {nextBooking ? (
        <BookingRow booking={nextBooking} />
      ) : (
        <EmptyState
          icon={CalendarX}
          title="No upcoming sessions"
          message="Sessions you book show up here.">
          <Button onPress={() => router.push('/search')}>
            <ButtonText>Find a session</ButtonText>
          </Button>
        </EmptyState>
      )}

      <Dialog
        visible={isResetOpen}
        title="Reset demo data?"
        message="Puts every session, booking, request and your profile back to the start, for the next tester."
        onClose={() => setIsResetOpen(false)}>
        <Button variant="destructive" size="lg" onPress={reset}>
          <ButtonText>Reset</ButtonText>
        </Button>
        <Button variant="secondary" size="lg" onPress={() => setIsResetOpen(false)}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </Dialog>
    </Screen>
  );
};

export default Home;

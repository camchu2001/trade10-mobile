import { type Href, router } from 'expo-router';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { FeaturedDeck } from '@/components/home/FeaturedDeck';
import { CreditPill } from '@/components/credits/CreditPill';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { BookingRow } from '@/components/sessions/BookingRow';
import { ME } from '@/data/teachers';
import { getGreeting } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { Screen } from '@/primitives/Screen';
import { SearchButton } from '@/primitives/SearchBar';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBalance, getBookableSessions } from '@/store/selectors';

// How many featured cards and upcoming sessions Home shows.
const featuredCount = 3;
const upcomingCount = 3;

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

  const bookable = getBookableSessions(sessions, blockedIds);
  const featured = bookable.filter((session) => session.isFeatured);
  const shownFeatured = (featured.length > 0 ? featured : bookable).slice(0, featuredCount);
  const upcoming = bookings
    .filter((booking) => booking.status === 'upcoming')
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .slice(0, upcomingCount);

  return (
    <Screen>
      <View className="min-h-12 flex-row items-center justify-between">
        <View>
          <Text variant="body-small" className="text-muted-foreground">
            {getGreeting()}
          </Text>
          <Text variant="title">Hi, {getFirstName(profile.name)}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <CreditPill minutes={getBalance(bookings)} />
          <Button
            variant="ghost"
            size="icon"
            accessibilityLabel="Your profile"
            onPress={() => router.navigate('/profile')}>
            <PersonAvatar personId={ME} />
          </Button>
        </View>
      </View>
      <SearchButton
        placeholder="Search a skill, e.g. guitar"
        onPress={() => router.push('/search')}
      />

      <SectionTitle title="Featured" linkLabel="See all" href="/search" />
      {shownFeatured.length > 0 ? <FeaturedDeck sessions={shownFeatured} /> : null}

      <SectionTitle title="Upcoming sessions" linkLabel="View all" href="/sessions" />
      {upcoming.map((booking) => (
        <BookingRow key={booking.id} booking={booking} />
      ))}
      {upcoming.length === 0 ? (
        <EmptyState
          art={<EmptyArt kind="sessions" />}
          title="No upcoming sessions"
          message="Sessions you book show up here.">
          <Button onPress={() => router.push('/search')}>
            <ButtonText>Find a session</ButtonText>
          </Button>
        </EmptyState>
      ) : null}
    </Screen>
  );
};

export default Home;

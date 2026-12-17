import { router } from 'expo-router';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import HandHelping from 'lucide-react-native/icons/hand-helping';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { SectionTitle } from '@/components/common/SectionTitle';
import { FeaturedDeck } from '@/components/home/FeaturedDeck';
import { CreditPill } from '@/components/credits/CreditPill';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { BookingRow } from '@/components/sessions/BookingRow';
import { ME } from '@/data/teachers';
import { getGreeting } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { Screen } from '@/primitives/Screen';
import { SearchButton } from '@/primitives/SearchBar';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBalance, getBookableSessions } from '@/store/selectors';

// How many featured cards and upcoming sessions Home shows.
const featuredCount = 3;
const upcomingCount = 3;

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
      {/* Shortcuts to New request (also in Community) and Create session (also on Profile). */}
      <View className="flex-row gap-2">
        <Button
          variant="lilac"
          size="shortcut"
          className="shrink grow"
          onPress={() => router.push('/request/new')}>
          <ButtonIcon as={HandHelping} />
          <ButtonText>Ask for help</ButtonText>
        </Button>
        <Button
          variant="sage"
          size="shortcut"
          className="shrink grow"
          onPress={() => router.push('/session/new')}>
          <ButtonIcon as={GraduationCap} />
          <ButtonText>Teach a session</ButtonText>
        </Button>
      </View>

      <SectionTitle title="Featured" linkLabel="See all" href="/search" />
      {shownFeatured.length > 0 ? <FeaturedDeck sessions={shownFeatured} /> : null}

      <SectionTitle title="Your upcoming sessions" linkLabel="View all" href="/sessions" />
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

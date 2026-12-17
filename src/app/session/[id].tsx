import { router, useLocalSearchParams } from 'expo-router';
import Check from 'lucide-react-native/icons/check';
import { View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { SectionTitle } from '@/components/common/SectionTitle';
import { PersonRow } from '@/components/people/PersonRow';
import { TagList } from '@/components/people/TagList';
import { Rating } from '@/components/sessions/Rating';
import { TopicBanner } from '@/components/sessions/TopicBanner';
import { getPersonName, getTeacher, ME } from '@/data/teachers';
import { formatDayAndTime } from '@/lib/dates';
import { formatLengths } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Header } from '@/primitives/Header';
import { Icon } from '@/primitives/Icon';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBookingProblem, getOpenTimes } from '@/store/selectors';

const SessionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = useDemoStore((state) => state.sessions.find((item) => item.id === id));
  const profile = useDemoStore((state) => state.profile);
  const bookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);

  if (!session || blockedIds.includes(session.teacherId)) {
    return <GoneScreen title="Session details" message="This session isn't available" />;
  }

  const isMine = session.teacherId === ME;
  const teacher = getTeacher(session.teacherId);
  const openTimes = teacher ? getOpenTimes(teacher, bookings).slice(0, 3) : [];
  // The shortest length is enough to start booking; Book checks the length you pick.
  const problem = getBookingProblem(session, Math.min(...session.lengths), bookings, blockedIds);
  const book = (time?: string): void =>
    router.push({ pathname: '/book/[id]', params: { id: session.id, time } });
  const openTeacher = (): void => {
    if (isMine) router.navigate('/profile');
    else router.push({ pathname: '/teacher/[id]', params: { id: session.teacherId } });
  };

  return (
    <Screen
      header={<Header title="Session details" />}
      footer={
        <View className="gap-2">
          {problem ? (
            <Text variant="body-small" className="text-center text-muted-foreground">
              {problem}
            </Text>
          ) : null}
          <Button size="lg" disabled={problem !== null} onPress={() => book()}>
            <ButtonText>Continue to booking</ButtonText>
          </Button>
        </View>
      }>
      <TopicBanner topic={session.topic} />
      <Text variant="title" className="mt-2">
        {session.title}
      </Text>
      <PersonRow
        personId={session.teacherId}
        name={isMine ? `${profile.name} (you)` : getPersonName(session.teacherId)}
        onPress={openTeacher}>
        <Rating rating={session.rating} reviewCount={session.reviewCount} />
      </PersonRow>
      <TagList tags={[formatLengths(session.lengths), 'Live 1-on-1 video', session.level]} />

      <Text variant="subhead" className="mt-3">
        About this session
      </Text>
      <Text className="text-muted-foreground">{session.about}</Text>

      {session.learn.length > 0 ? (
        <>
          <Text variant="subhead" className="mt-3">
            You will learn to
          </Text>
          {session.learn.map((item) => (
            <View key={item} className="flex-row items-center gap-2">
              <Icon as={Check} size="sm" />
              <Text className="flex-1">{item}</Text>
            </View>
          ))}
        </>
      ) : null}

      {isMine ? null : openTimes.length > 0 ? (
        <>
          <SectionTitle
            title="Next open times"
            linkLabel="View calendar"
            href={{
              pathname: '/teacher/[id]',
              params: { id: session.teacherId, tab: 'availability', session: session.id },
            }}
          />
          <View className="flex-row flex-wrap gap-2">
            {openTimes.map((time) => (
              <Chip
                key={time}
                label={formatDayAndTime(time).replace(',', '')}
                onPress={() => book(time)}
              />
            ))}
          </View>
        </>
      ) : (
        <>
          <Text variant="subhead" className="mt-3">
            Next open times
          </Text>
          <Text className="text-muted-foreground">No open times this month or next.</Text>
        </>
      )}
    </Screen>
  );
};

export default SessionDetails;

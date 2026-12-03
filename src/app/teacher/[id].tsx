import { router, useLocalSearchParams } from 'expo-router';
import Ban from 'lucide-react-native/icons/ban';
import Flag from 'lucide-react-native/icons/flag';
import { useState } from 'react';
import { View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { DayTimes } from '@/components/people/DayTimes';
import { PersonHeader } from '@/components/people/PersonHeader';
import { TagList } from '@/components/people/TagList';
import { BlockReportDialogs, type SafetyStep } from '@/components/safety/BlockReportDialogs';
import { Rating } from '@/components/sessions/Rating';
import { getTeacher } from '@/data/teachers';
import type { Session } from '@/data/types';
import { formatTime, toDayKey, toStartOfDay } from '@/lib/dates';
import { formatLengths } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Calendar } from '@/primitives/Calendar';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';
import { SegmentedControl } from '@/primitives/SegmentedControl';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getOpenTimes } from '@/store/selectors';

type ProfileTab = 'about' | 'availability';

const profileTabs: { value: ProfileTab; label: string }[] = [
  { value: 'about', label: 'About' },
  { value: 'availability', label: 'Availability' },
];

const TeacherProfile = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const teacher = getTeacher(id);
  const sessions = useDemoStore((state) => state.sessions);
  const bookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const [tab, setTab] = useState<ProfileTab>('about');
  const [safetyStep, setSafetyStep] = useState<SafetyStep | null>(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const [pickedDay, setPickedDay] = useState<Date | null>(null);
  const [chosenTime, setChosenTime] = useState('');
  const [isChoosingSession, setIsChoosingSession] = useState(false);

  // Stay on the profile while its own "blocked" pop-up shows and while the page closes.
  const isBlocked = teacher !== undefined && blockedIds.includes(teacher.id);
  if (!teacher || (isBlocked && safetyStep === null && !isLeaving)) {
    return <GoneScreen title="Teacher profile" message="This teacher isn't available" />;
  }

  const offeredSessions = sessions.filter((session) => session.teacherId === teacher.id);
  const openTimes = getOpenTimes(teacher, bookings);
  const openDays = openTimes.map((time) => toStartOfDay(new Date(time)));
  const selectedDay = pickedDay ?? openDays[0] ?? toStartOfDay(new Date());
  const dayTimes = openTimes.filter((time) => toDayKey(new Date(time)) === toDayKey(selectedDay));

  const book = (session: Session, time: string): void => {
    setIsChoosingSession(false);
    router.push({ pathname: '/book/[id]', params: { id: session.id, time } });
  };
  // One session books straight away; with more, a pop-up asks which one.
  const pickTime = (time: string): void => {
    if (offeredSessions.length === 1) {
      book(offeredSessions[0], time);
      return;
    }
    setChosenTime(time);
    setIsChoosingSession(true);
  };
  // After blocking, go Home: the page behind may show this teacher's session, now gone.
  const leaveToHome = (): void => {
    setIsLeaving(true);
    router.dismissTo('/');
  };

  return (
    <Screen header={<Header title="Teacher profile" />}>
      <PersonHeader name={teacher.name} headline={teacher.headline}>
        <Rating rating={teacher.rating} detail={`${teacher.sessionCount} sessions`} />
      </PersonHeader>
      <SegmentedControl options={profileTabs} value={tab} onChange={setTab} />

      {tab === 'about' ? (
        <>
          <Text variant="subhead" className="mt-3">
            About
          </Text>
          <Text className="text-muted-foreground">{teacher.bio}</Text>
          <Text variant="subhead" className="mt-3">
            Skills
          </Text>
          <TagList tags={teacher.skills} />
          <Text variant="subhead" className="mt-3">
            Experience
          </Text>
          <Text className="text-muted-foreground">{teacher.experience}</Text>
          <Text variant="subhead" className="mt-3">
            Sessions offered
          </Text>
          {offeredSessions.map((session) => (
            <ListRow
              key={session.id}
              title={session.title}
              subtitle={`${formatLengths(session.lengths)} · Live 1-on-1 video`}
              leading="none"
              onPress={() => router.push({ pathname: '/session/[id]', params: { id: session.id } })}
            />
          ))}
          <View className="flex-row gap-4">
            <Button variant="ghost" className="px-0" onPress={() => setSafetyStep('block')}>
              <ButtonIcon as={Ban} className="text-muted-foreground" />
              <ButtonText weight="regular" className="text-muted-foreground">
                Block user
              </ButtonText>
            </Button>
            <Button variant="ghost" className="px-0" onPress={() => setSafetyStep('report')}>
              <ButtonIcon as={Flag} className="text-muted-foreground" />
              <ButtonText weight="regular" className="text-muted-foreground">
                Report user
              </ButtonText>
            </Button>
          </View>
        </>
      ) : (
        <>
          <Text className="text-muted-foreground">Pick a day to see open times.</Text>
          <Calendar
            selectedDay={selectedDay}
            onSelect={setPickedDay}
            busyDays={openDays}
            onlyBusyDays
            busyLabel="has open times">
            <DayTimes day={selectedDay} hint="Times in your time zone. Tap one to book.">
              {dayTimes.length > 0 ? (
                <View className="flex-row flex-wrap gap-2">
                  {dayTimes.map((time) => (
                    <Chip key={time} label={formatTime(time)} onPress={() => pickTime(time)} />
                  ))}
                </View>
              ) : (
                <Text variant="body-small" className="text-muted-foreground">
                  No open times this day.
                </Text>
              )}
            </DayTimes>
          </Calendar>
        </>
      )}

      <Dialog
        visible={isChoosingSession}
        title={chosenTime ? `Book ${formatTime(chosenTime)}` : 'Book'}
        message={`Which session with ${teacher.name}?`}
        onClose={() => setIsChoosingSession(false)}>
        {offeredSessions.map((session) => (
          <Button
            key={session.id}
            variant="secondary"
            size="lg"
            onPress={() => book(session, chosenTime)}>
            <ButtonText>{session.title}</ButtonText>
          </Button>
        ))}
        <Button variant="ghost" size="lg" onPress={() => setIsChoosingSession(false)}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </Dialog>
      <BlockReportDialogs
        person={teacher}
        step={safetyStep}
        onStepChange={setSafetyStep}
        onBlockDone={leaveToHome}
      />
    </Screen>
  );
};

export default TeacherProfile;

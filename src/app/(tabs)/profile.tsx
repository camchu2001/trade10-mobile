import Constants from 'expo-constants';
import { router } from 'expo-router';
import Pencil from 'lucide-react-native/icons/pencil';
import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';

import { EmptyArt } from '@/components/common/EmptyArt';
import { CreditPill } from '@/components/credits/CreditPill';
import { PersonHeader } from '@/components/people/PersonHeader';
import { TagList } from '@/components/people/TagList';
import { AvailabilityEditor } from '@/components/profile/AvailabilityEditor';
import { Rating } from '@/components/sessions/Rating';
import { ME } from '@/data/teachers';
import { formatLengths } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { ListRow } from '@/primitives/ListRow';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { SegmentedControl } from '@/primitives/SegmentedControl';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBalance } from '@/store/selectors';

type ProfileTab = 'about' | 'availability';

const profileTabs: { value: ProfileTab; label: string }[] = [
  { value: 'about', label: 'About' },
  { value: 'availability', label: 'Availability' },
];

const openNewOffer = (): void => router.push('/session/new');

const Profile = () => {
  const profile = useDemoStore((state) => state.profile);
  const sessions = useDemoStore((state) => state.sessions);
  const balance = useDemoStore((state) => getBalance(state.bookings));
  const [tab, setTab] = useState<ProfileTab>('about');
  const myOffers = sessions.filter((session) => session.teacherId === ME);

  return (
    <Screen>
      <PageTitle title="Profile">
        <Button
          variant="muted"
          size="icon"
          accessibilityLabel="Edit profile"
          onPress={() => router.push('/edit-profile')}>
          <ButtonIcon as={Pencil} />
        </Button>
      </PageTitle>
      <PersonHeader personId={ME} name={profile.name} headline={profile.headline}>
        <CreditPill minutes={balance} />
      </PersonHeader>
      <SegmentedControl options={profileTabs} value={tab} onChange={setTab} />

      {tab === 'about' ? (
        <>
          <Text variant="subhead" className="mt-3">
            Bio
          </Text>
          <Text className="text-muted-foreground">{profile.bio || 'None yet.'}</Text>
          <Text variant="subhead" className="mt-3">
            Skills
          </Text>
          <TagList tags={profile.skills} />
          <Text variant="subhead" className="mt-3">
            Experience
          </Text>
          <Text className="text-muted-foreground">{profile.experience || 'None yet.'}</Text>
          <Text variant="subhead" className="mt-3">
            Interests
          </Text>
          <TagList tags={profile.interests} />

          <Text variant="subhead" className="mt-3">
            Sessions you teach
          </Text>
          {myOffers.map((session) => (
            <ListRow
              key={session.id}
              title={session.title}
              subtitle={`${formatLengths(session.lengths)} · ${session.level}`}
              leading="none"
              onPress={() =>
                router.push({ pathname: '/session/[id]', params: { id: session.id } })
              }>
              <Rating rating={session.rating} reviewCount={session.reviewCount} />
            </ListRow>
          ))}
          {myOffers.length > 0 ? (
            <Button variant="secondary" size="lg" onPress={openNewOffer}>
              <ButtonIcon as={Plus} />
              <ButtonText>Create session</ButtonText>
            </Button>
          ) : (
            <EmptyState
              art={<EmptyArt kind="sessions" />}
              title="No sessions yet"
              message="Offer a session so others can book you and you earn minutes.">
              <Button onPress={openNewOffer}>
                <ButtonIcon as={Plus} />
                <ButtonText>Create session</ButtonText>
              </Button>
            </EmptyState>
          )}
        </>
      ) : (
        <AvailabilityEditor />
      )}

      <Text
        variant="label"
        className="mt-2 py-4 text-center text-muted-foreground"
        onLongPress={() => router.push('/design-system')}>
        Version {Constants.expoConfig?.version}
      </Text>
    </Screen>
  );
};

export default Profile;

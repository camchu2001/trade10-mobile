import CalendarIcon from 'lucide-react-native/icons/calendar';
import Check from 'lucide-react-native/icons/check';
import List from 'lucide-react-native/icons/list';
import Plus from 'lucide-react-native/icons/plus';
import { type ReactNode, useState } from 'react';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { CreditPill } from '@/components/credits/CreditPill';
import { KeyboardPreview } from '@/components/design-system/KeyboardPreview';
import { StatesPreview } from '@/components/design-system/StatesPreview';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { ME } from '@/data/teachers';
import { cn } from '@/lib/cn';
import { Avatar } from '@/primitives/Avatar';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Calendar } from '@/primitives/Calendar';
import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { FloatingButton } from '@/primitives/FloatingButton';
import { Header, SheetHeader } from '@/primitives/Header';
import { Icon } from '@/primitives/Icon';
import { Input, TextArea } from '@/primitives/Input';
import { ListRow } from '@/primitives/ListRow';
import { PageTitle } from '@/primitives/PageTitle';
import { RadioGroup } from '@/primitives/RadioGroup';
import { Screen } from '@/primitives/Screen';
import { SearchBar } from '@/primitives/SearchBar';
import { SegmentedControl } from '@/primitives/SegmentedControl';
import { StarRating } from '@/primitives/StarRating';
import { SuccessHeader } from '@/primitives/SuccessHeader';
import { Switch } from '@/primitives/Switch';
import { Text } from '@/primitives/Text';

// Class names are written out in full so NativeWind can find them.
const colors = [
  { name: 'background', className: 'bg-background' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'foreground', className: 'bg-foreground' },
  { name: 'muted', className: 'bg-muted' },
  { name: 'muted-foreground', className: 'bg-muted-foreground' },
  { name: 'subtle', className: 'bg-subtle' },
  { name: 'border', className: 'bg-border' },
  { name: 'primary', className: 'bg-primary' },
  { name: 'primary-foreground', className: 'bg-primary-foreground' },
  { name: 'you', className: 'bg-you' },
  { name: 'credits', className: 'bg-credits' },
  { name: 'earned', className: 'bg-earned' },
  { name: 'spent', className: 'bg-spent' },
  { name: 'card-1', className: 'bg-card-1' },
  { name: 'card-2', className: 'bg-card-2' },
  { name: 'card-3', className: 'bg-card-3' },
  { name: 'destructive', className: 'bg-destructive' },
  { name: 'destructive-text', className: 'bg-destructive-text' },
  { name: 'success', className: 'bg-success' },
  { name: 'overlay', className: 'bg-overlay' },
  { name: 'call', className: 'bg-call' },
];
const textVariants = [
  'display',
  'headline',
  'title',
  'subhead',
  'body',
  'body-small',
  'label',
] as const;
const buttonVariants = [
  'primary',
  'secondary',
  'muted',
  'ghost',
  'destructive-outline',
  'lilac',
  'sage',
] as const;
const chipVariants = [
  'outline',
  'selected',
  'muted',
  'credits',
  'spent',
  'earned',
  'success',
] as const;
const sizes = ['sm', 'md'] as const;
const skills = ['Python', 'Resume review'];
const tabs = [
  { value: 'about', label: 'About' },
  { value: 'availability', label: 'Availability' },
];
const views = [
  { value: 'list', label: 'List', icon: List },
  { value: 'calendar', label: 'Calendar', icon: CalendarIcon },
];
const reasons = [
  { value: 'behavior', label: 'Inappropriate behavior' },
  { value: 'spam', label: 'Spam or scam' },
  { value: 'other', label: 'Other' },
];

// Sample days, counted from the real today.
const getDayFromToday = (days: number): Date => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <View className="mt-6 gap-3">
    <Text variant="title">{title}</Text>
    {children}
  </View>
);

const Row = ({ children }: { children: ReactNode }) => (
  <View className="flex-row flex-wrap items-center gap-2">{children}</View>
);

// Hidden page with every color, text size and base component. Opens from a long-press on
// the version line at the bottom of Profile.
const DesignSystem = () => {
  const [name, setName] = useState('');
  const [search, setSearch] = useState('guitar');
  const [tab, setTab] = useState('about');
  const [view, setView] = useState('list');
  const [isPicked, setIsPicked] = useState(false);
  const [isFloatingWide, setIsFloatingWide] = useState(true);
  const [tags, setTags] = useState(skills);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [day, setDay] = useState(() => getDayFromToday(0));
  const [openDay, setOpenDay] = useState(() => getDayFromToday(1));
  const [reason, setReason] = useState<string>();
  const [stars, setStars] = useState(0);
  const [isRepeating, setIsRepeating] = useState(true);
  const [hasFooter, setHasFooter] = useState(false);
  const closeDialog = (): void => setIsDialogOpen(false);

  return (
    <Screen
      header={<Header title="Design system" />}
      footer={
        hasFooter ? (
          <Button size="lg" onPress={() => setHasFooter(false)}>
            <ButtonText>Pinned button (tap to hide)</ButtonText>
          </Button>
        ) : null
      }>
      <Section title="Colors">
        {colors.map((color) => (
          <View key={color.name} className="flex-row items-center gap-3">
            <View className={cn('size-8 rounded-sm border border-border', color.className)} />
            <Text variant="body-small">{color.name}</Text>
          </View>
        ))}
      </Section>

      <Section title="Text">
        {textVariants.map((variant) => (
          <Text key={variant} variant={variant}>
            {variant}
          </Text>
        ))}
      </Section>

      <Section title="Buttons">
        {buttonVariants.map((variant) => (
          <Row key={variant}>
            {(['sm', 'compact', 'md', 'lg'] as const).map((size) => (
              <Button key={size} variant={variant} size={size}>
                <ButtonText>{`${variant} ${size}`}</ButtonText>
              </Button>
            ))}
            <Button variant={variant} size="icon" accessibilityLabel={`${variant} icon`}>
              <ButtonIcon as={Plus} />
            </Button>
            <Button variant={variant} size="icon-sm" accessibilityLabel={`${variant} small icon`}>
              <ButtonIcon as={Plus} />
            </Button>
          </Row>
        ))}
        <Row>
          <Button disabled>
            <ButtonText>Disabled</ButtonText>
          </Button>
          <FloatingButton
            icon={Plus}
            label="New request"
            isExpanded={isFloatingWide}
            onPress={() => setIsFloatingWide(!isFloatingWide)}
          />
        </Row>
      </Section>

      <Section title="Chips">
        {chipVariants.map((variant) => (
          <Row key={variant}>
            {sizes.map((size) => (
              <Chip key={size} label={`${variant} ${size}`} variant={variant} size={size} />
            ))}
          </Row>
        ))}
        <Row>
          <Chip
            label={isPicked ? 'Picked' : 'Tap to pick'}
            variant={isPicked ? 'selected' : 'outline'}
            ticksOnTap
            onPress={() => setIsPicked(!isPicked)}
          />
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="sm"
              ticksOnTap
              onRemove={() => setTags(tags.filter((item) => item !== tag))}
            />
          ))}
          <Chip label="Reset" size="sm" variant="muted" onPress={() => setTags(skills)} />
        </Row>
        <Row>
          <Button size="compact">
            <ButtonText>Offer to help</ButtonText>
          </Button>
          <Chip variant="success" shape="square" icon={Check} label="Offer sent" />
        </Row>
        <Row>
          <Chip label="Languages" dotClassName="bg-card-2" />
          <Chip label="Coding" dotClassName="bg-card-3" variant="selected" />
        </Row>
        <Row>
          <CreditPill minutes={45} />
        </Row>
      </Section>

      <Section title="Text boxes">
        <Input
          label="Name"
          isRequired
          placeholder="e.g., Alex Kim"
          value={name}
          onChangeText={setName}
        />
        <Input label="With an error" placeholder="Type here" error="Please fill this in" />
        <TextArea label="Bio" placeholder="Tell learners about yourself" />
        <SearchBar
          placeholder="Search a skill, e.g. guitar"
          value={search}
          onChangeText={setSearch}
        />
      </Section>

      <Section title="Segmented control">
        {sizes.map((size) => (
          <SegmentedControl key={size} size={size} options={tabs} value={tab} onChange={setTab} />
        ))}
        <Row>
          {sizes.map((size) => (
            <SegmentedControl
              key={size}
              size={size}
              options={views}
              value={view}
              onChange={setView}
            />
          ))}
        </Row>
      </Section>

      <Section title="Cards">
        <Card>
          <Text weight="semibold">White card</Text>
          <Text variant="body-small" className="text-muted-foreground">
            Your notes, request cards
          </Text>
        </Card>
        <Card variant="credits">
          <Text variant="label">Credits card</Text>
          <Text variant="subhead">45 min</Text>
        </Card>
      </Section>

      <Section title="Avatars and icons">
        <Row>
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <Avatar key={size} size={size} />
          ))}
        </Row>
        <Row>
          {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <PersonAvatar key={size} personId="lucia" size={size} />
          ))}
          <PersonAvatar personId={ME} size="lg" />
        </Row>
        <Row>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Icon key={size} as={Plus} size={size} />
          ))}
        </Row>
      </Section>

      <Section title="Empty-list drawings">
        <Row>
          {(['sessions', 'requests', 'search', 'credits'] as const).map((kind) => (
            <EmptyArt key={kind} kind={kind} />
          ))}
          <EmptyArt kind="requests" topic="Languages" />
        </Row>
      </Section>

      <Section title="Calendar">
        <Calendar
          selectedDay={day}
          onSelect={setDay}
          busyDays={[-9, -2, 0, 2, 5].map(getDayFromToday)}>
          <Text variant="body-small" className="text-muted-foreground">
            Dots mark days with a session
          </Text>
        </Calendar>
        <Calendar
          selectedDay={openDay}
          onSelect={setOpenDay}
          busyDays={[1, 2, 4, 7, 9].map(getDayFromToday)}
          onlyBusyDays
          busyLabel="has open times"
        />
      </Section>

      <Section title="Choices">
        <RadioGroup options={reasons} value={reason} onChange={setReason} />
        <StarRating value={stars} onChange={setStars} />
        <StarRating value={4} />
        <Switch
          label="Repeat these times every week"
          value={isRepeating}
          onChange={setIsRepeating}
        />
      </Section>

      <Section title="Page pieces">
        <PageTitle title="Page title">
          <Button size="sm" onPress={() => setIsDialogOpen(true)}>
            <ButtonText>Pop-up</ButtonText>
          </Button>
        </PageTitle>
        <ListRow
          title="List row"
          subtitle="Tap to open the pop-up"
          onPress={() => setIsDialogOpen(true)}
        />
        <SheetHeader title="Sheet header" onSave={() => setIsDialogOpen(true)} />
        <SuccessHeader title="Success header" message="Shown on done pages" topic="Languages" />
      </Section>

      <Section title="States">
        <StatesPreview />
      </Section>

      <Section title="Keyboard">
        <KeyboardPreview hasFooter={hasFooter} onFooterChange={setHasFooter} />
      </Section>

      <Dialog
        visible={isDialogOpen}
        title="Block Lucía"
        message="Lucía won't be able to contact you or book sessions with you. You can unblock Lucía at any time."
        onClose={closeDialog}>
        <Button size="lg" onPress={closeDialog}>
          <ButtonText>Cancel</ButtonText>
        </Button>
        <Button variant="destructive-outline" size="lg" onPress={closeDialog}>
          <ButtonText>Block Lucía</ButtonText>
        </Button>
      </Dialog>
    </Screen>
  );
};

export default DesignSystem;

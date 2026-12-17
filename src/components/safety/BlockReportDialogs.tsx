import { type ReactNode, useState } from 'react';

import type { Teacher } from '@/data/types';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Dialog } from '@/primitives/Dialog';
import { FieldLabel, Input } from '@/primitives/Input';
import { RadioGroup } from '@/primitives/RadioGroup';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

export type SafetyStep = 'block' | 'blocked' | 'report' | 'reported';

type ReportReason =
  'inappropriate' | 'harassment' | 'discrimination' | 'misleading' | 'spam' | 'other';

const reasons: { value: ReportReason; label: string }[] = [
  { value: 'inappropriate', label: 'Inappropriate behavior' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'discrimination', label: 'Discrimination' },
  { value: 'misleading', label: 'Misleading profile information' },
  { value: 'spam', label: 'Spam or scam' },
  { value: 'other', label: 'Other' },
];

type BlockReportDialogsProps = {
  person: Teacher;
  step: SafetyStep | null;
  onStepChange: (step: SafetyStep | null) => void;
  // Runs after "Done" on "… has been blocked", e.g. to leave the page.
  onBlockDone: () => void;
  // In a call, the pop-ups also say what happens to the call.
  isInCall?: boolean;
};

// The block and report pop-ups (Teacher profile, video call). Blocking hides the person's
// sessions and cancels your bookings with them. A report only shows the thank-you pop-up.
export const BlockReportDialogs = ({
  person,
  step,
  onStepChange,
  onBlockDone,
  isInCall = false,
}: BlockReportDialogsProps) => {
  const blockTeacher = useDemoStore((state) => state.blockTeacher);
  const [reason, setReason] = useState<ReportReason>();
  const [details, setDetails] = useState('');
  const [isReasonMissing, setIsReasonMissing] = useState(false);
  const name = getFirstName(person.name);

  const close = (): void => onStepChange(null);
  const block = (): void => {
    blockTeacher(person.id);
    onStepChange('blocked');
  };
  const finishBlock = (): void => {
    onStepChange(null);
    onBlockDone();
  };
  const pickReason = (value: ReportReason): void => {
    setReason(value);
    setIsReasonMissing(false);
  };
  const sendReport = (): void => {
    if (!reason) {
      setIsReasonMissing(true);
      return;
    }
    onStepChange('reported');
  };

  // One pop-up whose content follows the step; it keeps the last content while it fades out.
  const [shownStep, setShownStep] = useState(step);
  if (step !== null && step !== shownStep) setShownStep(step);

  // The report form starts empty each time it opens. It's cleared on open, not on close,
  // so the pop-up doesn't change while it fades out.
  const [lastStep, setLastStep] = useState(step);
  if (step !== lastStep) {
    setLastStep(step);
    if (step === 'report') {
      setReason(undefined);
      setDetails('');
      setIsReasonMissing(false);
    }
  }

  const afterReport = isInCall
    ? `You're still in the call: end it any time, or block ${name} to leave now.`
    : `To stop future contact with ${name}, you can also block them.`;
  const content: Record<SafetyStep, { title: string; message: string; buttons: ReactNode }> = {
    block: {
      title: `Block ${name}`,
      message: `If you block ${name}, they will no longer be able to contact you or book sessions with you. Any upcoming sessions between you will be canceled.${isInCall ? ' This call will end too.' : ''}`,
      buttons: (
        <>
          <Button size="lg" onPress={close}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button variant="destructive-outline" size="lg" onPress={block}>
            <ButtonText>Block {name}</ButtonText>
          </Button>
        </>
      ),
    },
    blocked: {
      title: `${name} has been blocked`,
      message: 'You will no longer be able to contact or book sessions with each other.',
      buttons: (
        <Button size="lg" onPress={finishBlock}>
          <ButtonText>Done</ButtonText>
        </Button>
      ),
    },
    report: {
      title: `Report ${name}`,
      message:
        'Help us keep Trade10 a safe and respectful learning community. Your report will be kept confidential.',
      buttons: (
        <>
          <FieldLabel isRequired>Why are you reporting this user?</FieldLabel>
          <RadioGroup options={reasons} value={reason} onChange={pickReason} />
          <Input
            label="Additional details"
            placeholder="Tell us what happened…"
            value={details}
            onChangeText={setDetails}
          />
          {isReasonMissing ? (
            <Text variant="body-small" className="text-destructive-text">
              Pick a reason first.
            </Text>
          ) : null}
          <Button size="lg" onPress={close}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button variant="destructive-outline" size="lg" onPress={sendReport}>
            <ButtonText>Report {name}</ButtonText>
          </Button>
        </>
      ),
    },
    reported: {
      title: 'Report submitted',
      message: `Thank you for helping keep Trade10 safe. Our team will review your report. ${afterReport}`,
      buttons: (
        <>
          <Button size="lg" onPress={close}>
            <ButtonText>{isInCall ? 'Back to call' : 'Done'}</ButtonText>
          </Button>
          <Button variant="destructive-outline" size="lg" onPress={() => onStepChange('block')}>
            <ButtonText>Block {name}</ButtonText>
          </Button>
        </>
      ),
    },
  };
  const shownContent = content[shownStep ?? 'block'];

  return (
    <Dialog
      visible={step !== null}
      title={shownContent.title}
      message={shownContent.message}
      onClose={step === 'blocked' ? finishBlock : close}>
      {shownContent.buttons}
    </Dialog>
  );
};

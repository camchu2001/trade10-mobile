import { Placeholder } from '@/components/skeleton/Placeholder';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

const Credits = () => (
  <Screen header={<Header title="Credits" />}>
    <Placeholder label="45 min, earned, spent" className="h-32" />
    <Placeholder label="History" className="h-64" />
  </Screen>
);

export default Credits;

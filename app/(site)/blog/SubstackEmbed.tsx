import { SubstackSubscribe } from './SubstackSubscribe';

/** Custom subscribe UI (Substack iframe styling cannot be changed). */
export function SubstackEmbed({ compact = false }: { compact?: boolean }) {
  return <SubstackSubscribe compact={compact} />;
}

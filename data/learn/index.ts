import type { TFunction } from 'i18next';

import raw from './learn.json';
import type { LearnData, LearnItem } from './types';

export const learnData = raw as LearnData;

/**
 * Get a translated version of a learn item (exercise or method).
 * Falls back to the original English content if translation is not available.
 *
 * @param item - The original learn item
 * @param t - The translation function from useTranslation('exercises') or useTranslation('methods')
 * @returns The item with translated fields
 *
 * @example
 * ```tsx
 * import { useTranslation } from 'react-i18next';
 * import { getTranslatedLearnItem } from '@/data/learn';
 *
 * function ExerciseCard({ exercise }: { exercise: LearnItem }) {
 *   const { t } = useTranslation('exercises');
 *   const translated = getTranslatedLearnItem(exercise, t);
 *   return <Text>{translated.name}</Text>;
 * }
 * ```
 */
export function getTranslatedLearnItem(item: LearnItem, t: TFunction): LearnItem {
  const namespace = item.type === 'exercise' ? 'exercises' : 'methods';
  const prefix = `${item.id}`;

  return {
    ...item,
    name: t(`${prefix}.name`, { defaultValue: item.name, ns: namespace }),
    description: t(`${prefix}.description`, { defaultValue: item.description, ns: namespace }),
    long_description: t(`${prefix}.long_description`, { defaultValue: item.long_description, ns: namespace }),
    dos: item.dos.map((tip, i) =>
      t(`${prefix}.dos.${i}`, { defaultValue: tip, ns: namespace })
    ),
    donts: item.donts.map((tip, i) =>
      t(`${prefix}.donts.${i}`, { defaultValue: tip, ns: namespace })
    ),
  };
}

/**
 * Get all learn items with translations applied.
 *
 * @param t - The translation function
 * @returns Array of translated learn items
 */
export function getTranslatedLearnData(t: TFunction): LearnData {
  return learnData.map((item) => getTranslatedLearnItem(item, t));
}

/* ================================================================
   JS Start — initialBadges.js
   Badge ta'rifnomalari (definitions)
   ================================================================ */

import { BADGE_IDS } from '../utils/constants.js';

export const initialBadges = [
  {
    id:          BADGE_IDS.FIRST_LESSON,
    icon:        '🎓',
    title:       'Birinchi qadam',
    description: 'Birinchi darsni muvaffaqiyatli tugatdingiz!',
    condition:   'complete_1_lesson',
  },
  {
    id:          BADGE_IDS.FIRST_QUIZ,
    icon:        '✅',
    title:       'Test sinovidan o\'tdim',
    description: 'Birinchi testdan muvaffaqiyatli o\'tdingiz!',
    condition:   'pass_1_quiz',
  },
  {
    id:          BADGE_IDS.FIRST_TASK,
    icon:        '💪',
    title:       'Amaliy qadamlarim',
    description: 'Birinchi amaliy vazifani tugatdingiz!',
    condition:   'complete_1_task',
  },
  {
    id:          BADGE_IDS.THREE_LESSONS,
    icon:        '📚',
    title:       'Bilimga tashna',
    description: '3 ta darsni muvaffaqiyatli tugatdingiz!',
    condition:   'complete_3_lessons',
  },
  {
    id:          BADGE_IDS.PERFECT_QUIZ,
    icon:        '💯',
    title:       'Mukammal!',
    description: 'Biror testdan 100% natija oldingiz!',
    condition:   'perfect_quiz_score',
  },
  {
    id:          BADGE_IDS.FIRST_BOOKMARK,
    icon:        '🔖',
    title:       'Kutubxonachilik',
    description: 'Birinchi darsni bookmark qildingiz!',
    condition:   'add_1_bookmark',
  },
];

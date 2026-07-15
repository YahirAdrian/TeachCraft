import type { Tag } from '../components/ui/Card'

export interface TemplateCardData {
  id: string
  title: string
  description: string
  thumbnail: string
  category: string
  level: string
  audience: string
  timeMinutes: number
  uses: number
  tags: Tag[]
}

/**
 * Static fixture of template cards used by the homepage, dashboard, and
 * template library. In a future feature these will be served by the
 * `Template` API; for now they are a local fixture that mirrors the
 * `TemplateCard` view-model in `specs/003-ui-redesign/data-model.md`.
 */
export const templateCards: TemplateCardData[] = [
  {
    id: 'guess-who',
    title: 'Guess Who!',
    description: 'Interactive game for Speaking practice with yes/no questions.',
    thumbnail: '/worksheets/guess-who.png',
    category: 'Speaking',
    level: 'A2',
    audience: 'Teenagers',
    timeMinutes: 20,
    uses: 245,
    tags: [
      { label: 'Speaking', tone: 'category' },
      { label: 'A2', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'amazing-animals',
    title: 'Amazing Animals',
    description: 'Vocabulary worksheet with reading comprehension and matching activities.',
    thumbnail: '/worksheets/amazing-animals.png',
    category: 'Writing',
    level: 'A1',
    audience: 'Teenagers',
    timeMinutes: 25,
    uses: 182,
    tags: [
      { label: 'Writing', tone: 'category' },
      { label: 'A1', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'animals-cards',
    title: 'Animals Cards',
    description: 'Flashcards with animal names and pictures for vocabulary building.',
    thumbnail: '/worksheets/animals-cards.png',
    category: 'Grammar',
    level: 'A1',
    audience: 'Children',
    timeMinutes: 15,
    uses: 312,
    tags: [
      { label: 'Grammar', tone: 'category' },
      { label: 'A1', tone: 'level' },
      { label: 'Children', tone: 'audience' },
    ],
  },
  {
    id: 'routines',
    title: 'Daily Routines',
    description: 'Flashcards with daily routine activities for vocabulary building.',
    thumbnail: '/worksheets/routines.png',
    category: 'Speaking',
    level: 'A1',
    audience: 'Teenagers',
    timeMinutes: 20,
    uses: 278,
    tags: [
      { label: 'Speaking', tone: 'category' },
      { label: 'A1', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'present-simple',
    title: 'Present Simple Practice',
    description: 'Grammar worksheet to practice present simple tense.',
    thumbnail: '/worksheets/worksheet-1.png',
    category: 'Grammar',
    level: 'A1',
    audience: 'Teenagers',
    timeMinutes: 25,
    uses: 182,
    tags: [
      { label: 'Grammar', tone: 'category' },
      { label: 'A1', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'vocabulary-match',
    title: 'Vocabulary Match',
    description: 'Match the words with the correct pictures.',
    thumbnail: '/worksheets/worksheet-2.png',
    category: 'Vocabulary',
    level: 'A1',
    audience: 'Teenagers',
    timeMinutes: 15,
    uses: 312,
    tags: [
      { label: 'Vocabulary', tone: 'category' },
      { label: 'A1', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'picture-description',
    title: 'Picture Description',
    description: 'Describe the picture using present simple sentences.',
    thumbnail: '/worksheets/worksheet-3.png',
    category: 'Speaking',
    level: 'A2',
    audience: 'Teenagers',
    timeMinutes: 20,
    uses: 278,
    tags: [
      { label: 'Speaking', tone: 'category' },
      { label: 'A2', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
  {
    id: 'reading-comp',
    title: 'Reading Comprehension',
    description: 'Read a short story and answer the questions that follow.',
    thumbnail: '/worksheets/worksheet-4.png',
    category: 'Reading',
    level: 'B1',
    audience: 'Teenagers',
    timeMinutes: 30,
    uses: 198,
    tags: [
      { label: 'Reading', tone: 'category' },
      { label: 'B1', tone: 'level' },
      { label: 'Teenagers', tone: 'audience' },
    ],
  },
]

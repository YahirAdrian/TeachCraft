/**
 * Static list of worksheet categories used by the dashboard's "Browse by
 * category" row and the template library filter. See
 * `specs/003-ui-redesign/contracts/layouts.md#dashboardlayout`.
 */
export const categories = [
  { id: 'speaking', label: 'Speaking', icon: '💬' },
  { id: 'grammar', label: 'Grammar', icon: 'Aa' },
  { id: 'vocabulary', label: 'Vocabulary', icon: '📖' },
  { id: 'reading', label: 'Reading', icon: '📚' },
  { id: 'listening', label: 'Listening', icon: '🎧' },
  { id: 'games', label: 'Games', icon: '🎮' },
  { id: 'icebreakers', label: 'Icebreakers', icon: '🧊' },
  { id: 'flashcards', label: 'Flashcards', icon: '🃏' },
  { id: 'quizzes', label: 'Quizzes', icon: '❓' },
] as const

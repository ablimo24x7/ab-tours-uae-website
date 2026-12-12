import { isPlaceholderText } from '@/lib/placeholder'
import type { FAQGroupItem } from '../types'

const rawFaqGroups: FAQGroupItem[] = [
  {
    groupKey: 'uae',
    groupTitle: 'UAE experiences',
    items: [
      {
        question: 'Can you tailor a package to my dates?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'Are day trips private?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'How do attraction tickets work?',
        answer: '[Answer from the CMS.]',
      },
    ],
  },
  {
    groupKey: 'international',
    groupTitle: 'International holidays',
    items: [
      {
        question: 'Which destinations are easy for UAE residents?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'Do you arrange visas for outbound trips?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'Can you book cruises?',
        answer: '[Answer from the CMS.]',
      },
    ],
  },
  {
    groupKey: 'b2b',
    groupTitle: 'B2B & corporate',
    items: [
      {
        question: 'Do you work with overseas agencies?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'Can you handle large groups and events?',
        answer: '[Answer from the CMS.]',
      },
      {
        question: 'How do I request net rates?',
        answer: '[Answer from the CMS.]',
      },
    ],
  },
]

export const faqGroups: FAQGroupItem[] = rawFaqGroups
  .map((g) => ({
    ...g,
    items: g.items.filter((item) => !isPlaceholderText(item.answer)),
  }))
  .filter((g) => g.items.length > 0)

import type { Workshop, LearningOutcome, FAQItem } from '../types';

export const workshop: Workshop = {
  title: 'AI & Robotics Summer Workshop',
  tagline: 'Build. Code. Create with AI.',
  description:
    'A hands-on online program where kids design simple robots, learn the basics of AI, and bring their first intelligent machines to life — no prior coding experience needed.',
  details: {
    ageGroup: '8–14 Years',
    duration: '4 Weeks',
    mode: 'Online',
    fee: '₹2,999',
    startDate: '15 July 2026',
  },
};

export const learningOutcomes: LearningOutcome[] = [
  { id: 'lo1', text: 'Build a working robot model using beginner-friendly hardware kits' },
  { id: 'lo2', text: 'Understand core AI concepts like pattern recognition and decision-making' },
  { id: 'lo3', text: 'Write simple code using block-based and beginner Python programming' },
  { id: 'lo4', text: 'Develop problem-solving and logical thinking through hands-on challenges' },
  { id: 'lo5', text: 'Present a final project demonstrating their robot in action' },
];

export const faqs: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Does my child need prior coding experience?',
    answer:
      'No prior experience is required. The workshop starts from the basics and is designed for complete beginners aged 8–14.',
  },
  {
    id: 'faq2',
    question: 'What equipment is needed to join the online sessions?',
    answer:
      'A laptop or desktop with a stable internet connection and a webcam is enough. Any specific kits required will be shared after registration.',
  },
  {
    id: 'faq3',
    question: 'Will there be a certificate after completion?',
    answer:
      'Yes, every child who completes the 4-week workshop receives a certificate of completion along with their final project.',
  },
  {
    id: 'faq4',
    question: 'What if my child misses a live session?',
    answer:
      'Recordings of every session are shared with registered participants, so missing a class will not affect their progress.',
  },
];
import { z } from 'zod';
import {
  CategorySchema,
  QuestionAnswerSchema,
  objectSchema,
  sessionShape,
  speakerShape,
} from './common.js';

export const SessionAllSchema = objectSchema({
  ...sessionShape,
  speakers: z.array(z.string()),
  categoryItems: z.array(z.number()),
  questionAnswers: z.array(QuestionAnswerSchema),
});

export const SpeakerAllSchema = objectSchema({
  ...speakerShape,
  questionAnswers: z.array(QuestionAnswerSchema),
  sessions: z.array(z.number()),
  categoryItems: z.array(z.number()),
});

export const QuestionAllSchema = objectSchema({
  id: z.number(),
  question: z.string(),
  questionType: z.string(),
  sort: z.number(),
});

export const RoomAllSchema = objectSchema({
  id: z.number(),
  name: z.string(),
  sort: z.number(),
});

export const SessionizeAllSchema = objectSchema({
  sessions: z.array(SessionAllSchema),
  speakers: z.array(SpeakerAllSchema),
  questions: z.array(QuestionAllSchema),
  categories: z.array(CategorySchema),
  rooms: z.array(RoomAllSchema),
});

import { z } from 'zod';
import {
  CategorySchema,
  DetailedQuestionAnswerSchema,
  objectSchema,
  speakerShape,
} from './common.js';

export const SessionItemSchema = objectSchema({
  id: z.number(),
  name: z.string(),
});

export const SpeakerSchema = objectSchema({
  ...speakerShape,
  questionAnswers: z.array(DetailedQuestionAnswerSchema),
  sessions: z.array(SessionItemSchema),
  categories: z.array(CategorySchema),
});

export const SpeakersSchema = z.array(SpeakerSchema);

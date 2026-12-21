import { z } from 'zod';
import {
  CategoryGroupSchema,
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
  categories: z.array(CategoryGroupSchema),
});

export const SpeakersSchema = z.array(SpeakerSchema);

import { z } from 'zod';
import {
  CategoryGroupSchema,
  DetailedQuestionAnswerSchema,
  SpeakerItemSchema,
  objectSchema,
  sessionShape,
} from './common.js';

export const SessionSchema = objectSchema({
  ...sessionShape,
  questionAnswers: z.array(DetailedQuestionAnswerSchema),
  speakers: z.array(SpeakerItemSchema),
  categories: z.array(CategoryGroupSchema),
  room: z.string().nullable(),
});

export const SessionGroupSchema = objectSchema({
  groupId: z.number().nullable(),
  groupName: z.string().nullable(),
  sessions: z.array(SessionSchema),
  isDefault: z.boolean(),
});

export const SessionsSchema = z.array(SessionGroupSchema);

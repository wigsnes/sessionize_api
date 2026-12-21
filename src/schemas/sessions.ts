import { z } from 'zod';
import {
  CategoryGroupSchema,
  SpeakerItemSchema,
  objectSchema,
  sessionShape,
} from './common.js';

/** The Sessions view returns the question together with its answer. */
export const SessionQuestionAnswerSchema = objectSchema({
  id: z.number(),
  question: z.string(),
  questionType: z.string(),
  answer: z.string().nullable(),
  sort: z.number(),
  answerExtra: z.string().nullish(),
});

export const SessionSchema = objectSchema({
  ...sessionShape,
  questionAnswers: z.array(SessionQuestionAnswerSchema),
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

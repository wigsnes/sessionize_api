import { z } from 'zod';
import { CategorySchema, objectSchema, speakerShape } from './common.js';

export const SessionItemSchema = objectSchema({
  id: z.number(),
  name: z.string(),
});

export const SpeakerSchema = objectSchema({
  ...speakerShape,
  sessions: z.array(SessionItemSchema),
  categories: z.array(CategorySchema),
});

export const SpeakersSchema = z.array(SpeakerSchema);

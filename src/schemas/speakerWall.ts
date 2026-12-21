import { z } from 'zod';
import { objectSchema } from './common.js';

export const SpeakerWallItemSchema = objectSchema({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  tagLine: z.string().nullable(),
  profilePicture: z.string().nullable(),
  isTopSpeaker: z.boolean(),
});

export const SpeakersWallSchema = z.array(SpeakerWallItemSchema);

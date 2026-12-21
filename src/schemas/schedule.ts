import { z } from 'zod';
import {
  CategoryGroupSchema,
  QuestionAnswerSchema,
  SpeakerItemSchema,
  objectSchema,
  sessionShape,
} from './common.js';

export const ScheduleSessionSchema = objectSchema({
  ...sessionShape,
  questionAnswers: z.array(QuestionAnswerSchema).optional(),
  speakers: z.array(SpeakerItemSchema),
  categories: z.array(CategoryGroupSchema),
  room: z.string(),
});

export const RoomWithSessionsSchema = objectSchema({
  id: z.number(),
  name: z.string(),
  sessions: z.array(ScheduleSessionSchema),
  hasOnlyPlenumSessions: z.boolean(),
});

export const TimeSlotRoomSchema = objectSchema({
  id: z.number(),
  name: z.string(),
  session: ScheduleSessionSchema,
  index: z.number(),
});

export const TimeSlotSchema = objectSchema({
  slotStart: z.string(),
  rooms: z.array(TimeSlotRoomSchema),
});

export const ScheduleDaySchema = objectSchema({
  date: z.string(),
  isDefault: z.boolean(),
  rooms: z.array(RoomWithSessionsSchema),
  timeSlots: z.array(TimeSlotSchema),
});

export const ScheduleSchema = z.array(ScheduleDaySchema);

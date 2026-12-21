import type { z } from 'zod';
import type * as schemas from '../schemas/index.js';

// Every type is inferred from its schema, so the two can't drift apart.

/**
 * Type alias for a Sessionize API key.
 * This is a string identifier found in your Sessionize event settings.
 */
export type SessionizeKey = string;

// Shared
export type CategoryItem = z.infer<typeof schemas.CategoryItemSchema>;
export type SortedCategoryItem = z.infer<
  typeof schemas.SortedCategoryItemSchema
>;
export type CategoryGroup = z.infer<typeof schemas.CategoryGroupSchema>;
export type QuestionAnswer = z.infer<typeof schemas.QuestionAnswerSchema>;
export type DetailedQuestionAnswer = z.infer<
  typeof schemas.DetailedQuestionAnswerSchema
>;
export type Link = z.infer<typeof schemas.LinkSchema>;
export type SpeakerItem = z.infer<typeof schemas.SpeakerItemSchema>;

// getAll
export type SessionAll = z.infer<typeof schemas.SessionAllSchema>;
export type SpeakerAll = z.infer<typeof schemas.SpeakerAllSchema>;
export type QuestionAll = z.infer<typeof schemas.QuestionAllSchema>;
export type CategoryAll = z.infer<typeof schemas.CategorySchema>;
export type RoomAll = z.infer<typeof schemas.RoomAllSchema>;
export type SessionizeAll = z.infer<typeof schemas.SessionizeAllSchema>;

// getScheduleGrid
export type ScheduleSession = z.infer<typeof schemas.ScheduleSessionSchema>;
export type RoomWithSessions = z.infer<typeof schemas.RoomWithSessionsSchema>;
export type TimeSlotRoom = z.infer<typeof schemas.TimeSlotRoomSchema>;
export type TimeSlot = z.infer<typeof schemas.TimeSlotSchema>;
export type Schedule = z.infer<typeof schemas.ScheduleDaySchema>;
export type Schedules = z.infer<typeof schemas.ScheduleSchema>;

// getSessions
export type Session = z.infer<typeof schemas.SessionSchema>;
export type SessionGroup = z.infer<typeof schemas.SessionGroupSchema>;
export type SessionGroups = z.infer<typeof schemas.SessionsSchema>;

// getSpeakers
export type SpeakerCategory = z.infer<typeof schemas.CategorySchema>;
export type SessionItem = z.infer<typeof schemas.SessionItemSchema>;
export type Speaker = z.infer<typeof schemas.SpeakerSchema>;
export type Speakers = z.infer<typeof schemas.SpeakersSchema>;

// getSpeakerWall
export type SpeakerWallItem = z.infer<typeof schemas.SpeakerWallItemSchema>;
export type SpeakersWall = z.infer<typeof schemas.SpeakersWallSchema>;

/** @deprecated Misspelled. Use {@link CategoryGroup}. */
export type CagegoryGroup = CategoryGroup;
/** @deprecated Misspelled. Use {@link SessionAll}. */
export type SessionALl = SessionAll;

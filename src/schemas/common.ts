import { z } from 'zod';

/**
 * Builds an object schema that keeps fields it doesn't know about, so data
 * Sessionize adds later isn't silently dropped. The static type only exposes
 * the known fields, which keeps typos a compile error.
 */
export const objectSchema = <T extends z.ZodRawShape>(
  shape: T,
): z.ZodObject<T> => z.looseObject(shape) as unknown as z.ZodObject<T>;

export const CategoryItemSchema = objectSchema({
  id: z.number(),
  name: z.string(),
});

/** Category item as returned by the All and Speakers views, with its order. */
export const SortedCategoryItemSchema = objectSchema({
  id: z.number(),
  name: z.string(),
  sort: z.number(),
});

export const CategoryGroupSchema = objectSchema({
  id: z.number(),
  name: z.string(),
  categoryItems: z.array(CategoryItemSchema),
  sort: z.number(),
});

/** Category with its items, as returned by the All and Speakers views. */
export const CategorySchema = objectSchema({
  id: z.number(),
  title: z.string().optional(),
  items: z.array(SortedCategoryItemSchema).optional(),
  sort: z.number(),
  type: z.string().optional(),
});

/** Answer that refers to a question by ID, as returned by the All view. */
export const QuestionAnswerSchema = objectSchema({
  questionId: z.number().nullish(),
  answerValue: z.string().nullish(),
});

/** Question together with its answer, from the Sessions and Speakers views. */
export const DetailedQuestionAnswerSchema = objectSchema({
  id: z.number(),
  question: z.string(),
  questionType: z.string(),
  answer: z.string().nullable(),
  sort: z.number(),
  answerExtra: z.string().nullish(),
});

export const LinkSchema = objectSchema({
  title: z.string().nullish(),
  url: z.string(),
  linkType: z.string(),
});

export const SpeakerItemSchema = objectSchema({
  id: z.string(),
  name: z.string(),
});

/** Session fields shared by the All, Sessions and GridSmart views. */
export const sessionShape = {
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  startsAt: z.string().nullable(),
  endsAt: z.string().nullable(),
  isServiceSession: z.boolean(),
  isPlenumSession: z.boolean(),
  roomId: z.number().nullable(),
  liveUrl: z.string().nullable(),
  recordingUrl: z.string().nullable(),
  /** Null for service sessions such as breaks and registration. */
  status: z.string().nullable(),
  isInformed: z.boolean(),
  isConfirmed: z.boolean(),
};

/** Speaker fields shared by the All and Speakers views. */
export const speakerShape = {
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  bio: z.string().nullable(),
  tagLine: z.string().nullable(),
  profilePicture: z.string().nullable(),
  isTopSpeaker: z.boolean(),
  links: z.array(LinkSchema),
};

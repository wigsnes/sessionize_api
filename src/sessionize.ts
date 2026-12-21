import type { ZodType } from 'zod';
import {
  ScheduleSchema,
  SessionizeAllSchema,
  SessionsSchema,
  SpeakersSchema,
  SpeakersWallSchema,
} from './schemas/index.js';
import { SessionizeV2 } from './api/v2.js';
import { SessionizeError } from './errors.js';
import type {
  SessionizeAll,
  SessionizeKey,
  SessionGroups,
  Speakers,
  Schedules,
  SpeakersWall,
} from './types/index.js';

/** Options accepted by every fetch function. */
export type SessionizeOptions = {
  /** Cancels the request, e.g. `AbortSignal.timeout(5000)`. */
  signal?: AbortSignal | undefined;
  /** Custom fetch implementation. Defaults to the global `fetch`. */
  fetch?: typeof globalThis.fetch | undefined;
  /**
   * Throw a `ZodError` when the response doesn't match the schema.
   * By default a warning is logged and the data is returned as is.
   */
  strict?: boolean | undefined;
};

const fetchView = async <T>(
  url: string,
  schema: ZodType<T>,
  { signal, fetch: customFetch, strict = false }: SessionizeOptions = {},
): Promise<T> => {
  const fetchFn = customFetch ?? globalThis.fetch;
  const response = await fetchFn(url, signal ? { signal } : {});
  if (!response.ok) {
    throw new SessionizeError(`HTTP error! status: ${response.status}`, {
      status: response.status,
      url,
    });
  }

  const body = await response.text();
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch (cause) {
    throw new SessionizeError('Sessionize returned invalid JSON', {
      status: response.status,
      url,
      cause,
    });
  }
  return strict ? schema.parse(data) : safeParseJsonFile(data, schema);
};

/**
 * Parses a JSON file and validates it against a Zod schema.
 * Useful when you have Sessionize data stored as JSON files and want to maintain type safety.
 *
 * @param jsonData - The JSON data (from reading a file or JSON.parse)
 * @param schema - The Zod schema to validate against
 * @returns The validated and typed data
 * @throws Error if validation fails (unlike safeParseJsonFile, which logs warnings)
 *
 * @example
 * ```typescript
 * import { parseJsonFile, SessionsSchema } from 'sessionize_api';
 * import fs from 'fs';
 *
 * const jsonData = JSON.parse(fs.readFileSync('sessions.json', 'utf-8'));
 * const sessions = parseJsonFile(jsonData, SessionsSchema);
 * // sessions is now typed as SessionGroups
 * ```
 */
export const parseJsonFile = <T>(jsonData: unknown, schema: ZodType<T>): T => {
  return schema.parse(jsonData);
};

/**
 * Safely parses a JSON file and validates it against a Zod schema.
 * Returns the data even if validation fails (logs warnings instead of throwing).
 *
 * @param jsonData - The JSON data (from reading a file or JSON.parse)
 * @param schema - The Zod schema to validate against
 * @returns The validated and typed data (or unvalidated data if validation fails)
 *
 * @example
 * ```typescript
 * import { safeParseJsonFile, SessionsSchema } from 'sessionize_api';
 * import fs from 'fs';
 *
 * const jsonData = JSON.parse(fs.readFileSync('sessions.json', 'utf-8'));
 * const sessions = safeParseJsonFile(jsonData, SessionsSchema);
 * // sessions is typed as SessionGroups, even if validation fails
 * ```
 */
export const safeParseJsonFile = <T>(
  jsonData: unknown,
  schema: ZodType<T>,
): T => {
  const parsed = schema.safeParse(jsonData);
  if (!parsed.success) {
    console.warn('Schema validation failed:', parsed.error.issues);
    return jsonData as T;
  }
  return parsed.data;
};

/**
 * Fetches all Sessionize data including sessions, speakers, and schedule information.
 * This is a comprehensive endpoint that returns all available data in a single request.
 *
 * @param key - Your Sessionize API key (found in your Sessionize event settings)
 * @param options - Optional `signal`, `fetch` and `strict` settings
 * @returns Promise resolving to SessionizeAll object containing all event data
 * @throws SessionizeError on an HTTP error status or a non-JSON response
 *
 * @example
 * ```typescript
 * import { getAll } from 'sessionize_api';
 * const allData = await getAll('your-api-key-here');
 * ```
 */
export const getAll = (
  key: SessionizeKey,
  options?: SessionizeOptions,
): Promise<SessionizeAll> =>
  fetchView(SessionizeV2.getAll(key), SessionizeAllSchema, options);

/**
 * Fetches the schedule grid data from Sessionize.
 * Returns schedule information organized in a grid format suitable for displaying event schedules.
 *
 * @param key - Your Sessionize API key
 * @param options - Optional `signal`, `fetch` and `strict` settings
 * @returns Promise resolving to Schedules array containing schedule grid data
 * @throws SessionizeError on an HTTP error status or a non-JSON response
 *
 * @example
 * ```typescript
 * import { getScheduleGrid } from 'sessionize_api';
 * const schedule = await getScheduleGrid('your-api-key-here');
 * ```
 */
export const getScheduleGrid = (
  key: SessionizeKey,
  options?: SessionizeOptions,
): Promise<Schedules> =>
  fetchView(SessionizeV2.getScheduleGrid(key), ScheduleSchema, options);

/**
 * Fetches all sessions from Sessionize, organized by session groups.
 * Returns sessions grouped by categories or tracks as configured in Sessionize.
 *
 * @param key - Your Sessionize API key
 * @param options - Optional `signal`, `fetch` and `strict` settings
 * @returns Promise resolving to SessionGroups array containing all sessions
 * @throws SessionizeError on an HTTP error status or a non-JSON response
 *
 * @example
 * ```typescript
 * import { getSessions } from 'sessionize_api';
 * const sessions = await getSessions('your-api-key-here');
 * ```
 */
export const getSessions = (
  key: SessionizeKey,
  options?: SessionizeOptions,
): Promise<SessionGroups> =>
  fetchView(SessionizeV2.getSessions(key), SessionsSchema, options);

/**
 * Fetches all speakers from Sessionize.
 * Returns detailed information about all speakers including their sessions and profile data.
 *
 * @param key - Your Sessionize API key
 * @param options - Optional `signal`, `fetch` and `strict` settings
 * @returns Promise resolving to Speakers array containing all speaker information
 * @throws SessionizeError on an HTTP error status or a non-JSON response
 *
 * @example
 * ```typescript
 * import { getSpeakers } from 'sessionize_api';
 * const speakers = await getSpeakers('your-api-key-here');
 * ```
 */
export const getSpeakers = (
  key: SessionizeKey,
  options?: SessionizeOptions,
): Promise<Speakers> =>
  fetchView(SessionizeV2.getSpeakers(key), SpeakersSchema, options);

/**
 * Fetches the speaker wall data from Sessionize.
 * Returns speaker information formatted for displaying a speaker wall/gallery view.
 *
 * @param key - Your Sessionize API key
 * @param options - Optional `signal`, `fetch` and `strict` settings
 * @returns Promise resolving to SpeakersWall array containing speaker wall data
 * @throws SessionizeError on an HTTP error status or a non-JSON response
 *
 * @example
 * ```typescript
 * import { getSpeakerWall } from 'sessionize_api';
 * const speakerWall = await getSpeakerWall('your-api-key-here');
 * ```
 */
export const getSpeakerWall = (
  key: SessionizeKey,
  options?: SessionizeOptions,
): Promise<SpeakersWall> =>
  fetchView(SessionizeV2.getSpeakerWall(key), SpeakersWallSchema, options);

import { afterEach, describe, expect, test, vi } from 'vitest';
import { ZodError, type ZodType } from 'zod';
import * as api from '../src/index.js';
import all from './fixtures/All.json' with { type: 'json' };
import grid from './fixtures/GridSmart.json' with { type: 'json' };
import sessions from './fixtures/Sessions.json' with { type: 'json' };
import speakers from './fixtures/Speakers.json' with { type: 'json' };
import speakerWall from './fixtures/SpeakerWall.json' with { type: 'json' };

// Fixtures are responses from Sessionize's public demo event.

type Getter = (
  key: string,
  options?: api.SessionizeOptions,
) => Promise<unknown>;

const views: [string, Getter, ZodType, unknown][] = [
  ['All', api.getAll, api.SessionizeAllSchema, all],
  ['GridSmart', api.getScheduleGrid, api.ScheduleSchema, grid],
  ['Sessions', api.getSessions, api.SessionsSchema, sessions],
  ['Speakers', api.getSpeakers, api.SpeakersSchema, speakers],
  ['SpeakerWall', api.getSpeakerWall, api.SpeakersWallSchema, speakerWall],
];

const respond = (body: unknown, status = 200) =>
  vi.fn<typeof fetch>(
    async () =>
      new Response(typeof body === 'string' ? body : JSON.stringify(body), {
        status,
      }),
  );

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe.each(views)('%s view', (view, get, schema, fixture) => {
  test('schema accepts the response without dropping fields', () => {
    expect(schema.parse(fixture)).toEqual(fixture);
  });

  test('requests the right URL and returns the data', async () => {
    const warn = vi.spyOn(console, 'warn');
    const fetch = respond(fixture);
    await expect(get('key', { fetch })).resolves.toEqual(fixture);
    expect(fetch.mock.calls[0]?.[0]).toBe(
      `https://sessionize.com/api/v2/key/view/${view}`,
    );
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('schemas', () => {
  test('type every field in the fixtures', () => {
    const answer: string | null | undefined =
      api.SessionsSchema.parse(sessions)[0]?.sessions[0]?.questionAnswers[0]
        ?.answer;
    expect(answer).toBe('67');
    const sort: number | undefined =
      api.SessionizeAllSchema.parse(all).categories[0]?.items?.[0]?.sort;
    expect(sort).toBe(1);
    expect(api.SpeakersWallSchema.parse(speakerWall)[0]?.fullName).toBe(
      'Liam Test',
    );
  });

  test('accept null in optional profile and answer fields', () => {
    const speaker = {
      ...speakers[0],
      tagLine: null,
      profilePicture: null,
      questionAnswers: [
        {
          id: 1,
          question: 'Shirt size?',
          questionType: 'Short_Text',
          answer: null,
          sort: 0,
          answerExtra: null,
        },
      ],
    };
    expect(api.SpeakersSchema.safeParse([speaker]).success).toBe(true);
  });

  test('accept any set of questions, including none', () => {
    const answers = ['Short_Text', 'Checkbox', 'File_upload', 'New_Type'].map(
      (questionType, id) => ({
        id,
        question: `Question ${id}`,
        questionType,
        answer: 'x',
        sort: id,
        answerExtra: id === 2 ? 'https://example.com/file' : null,
      }),
    );
    for (const questionAnswers of [[], answers]) {
      const data = [{ ...speakers[0], questionAnswers }];
      const parsed = api.SpeakersSchema.parse(data);
      expect(parsed).toEqual(data);
      expect(parsed[0]?.questionAnswers[0]?.question).toBe(
        questionAnswers[0]?.question,
      );
    }
  });

  test('type speaker categories', () => {
    const categories = [
      {
        id: 1,
        name: 'Level',
        categoryItems: [{ id: 2, name: 'Expert' }],
        sort: 0,
      },
    ];
    const data = [{ ...speakers[0], categories }];
    const category = api.SpeakersSchema.parse(data)[0]?.categories[0];
    expect(category?.name).toBe('Level');
    expect(category?.categoryItems[0]?.name).toBe('Expert');

    const wrong = [{ ...speakers[0], categories: [{ id: 1, sort: 0 }] }];
    expect(api.SpeakersSchema.safeParse(wrong).success).toBe(false);
  });

  test('keep unknown fields', () => {
    const wall = [{ ...speakerWall[0], addedLater: 1 }];
    expect(api.SpeakersWallSchema.parse(wall)).toEqual(wall);
  });
});

describe('invalid data', () => {
  test('warns and returns the data by default', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const data = await api.getSpeakers('key', { fetch: respond([{ id: 1 }]) });
    expect(data).toEqual([{ id: 1 }]);
    expect(warn).toHaveBeenCalledOnce();
  });

  test('throws in strict mode', async () => {
    await expect(
      api.getSpeakers('key', { fetch: respond([{ id: 1 }]), strict: true }),
    ).rejects.toBeInstanceOf(ZodError);
  });

  test('parseJsonFile throws, safeParseJsonFile warns', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(() => api.parseJsonFile({}, api.SpeakersSchema)).toThrow(ZodError);
    expect(api.safeParseJsonFile({}, api.SpeakersSchema)).toEqual({});
    expect(warn).toHaveBeenCalledOnce();
  });
});

describe('requests', () => {
  test('escape the key', async () => {
    const fetch = respond(all);
    await api.getAll('a/b?c', { fetch });
    expect(fetch.mock.calls[0]?.[0]).toBe(
      'https://sessionize.com/api/v2/a%2Fb%3Fc/view/All',
    );
  });

  test('use the global fetch by default', async () => {
    const fetch = respond(all);
    vi.stubGlobal('fetch', fetch);
    await api.getAll('key');
    expect(fetch).toHaveBeenCalledOnce();
  });

  test('throw SessionizeError on an error status', async () => {
    const error = await api
      .getAll('bad', { fetch: respond('<html>', 404) })
      .catch((e: unknown) => e);
    expect(error).toBeInstanceOf(api.SessionizeError);
    expect(error).toMatchObject({
      status: 404,
      url: 'https://sessionize.com/api/v2/bad/view/All',
    });
  });

  test('throw SessionizeError on a non-JSON response', async () => {
    await expect(
      api.getAll('key', { fetch: respond('<html>') }),
    ).rejects.toMatchObject({
      name: 'SessionizeError',
      status: 200,
      cause: expect.any(SyntaxError),
    });
  });

  test('pass network errors through', async () => {
    const fetch = vi.fn().mockRejectedValue(new Error('Network error'));
    await expect(api.getAll('key', { fetch })).rejects.toThrow('Network error');
  });

  test('can be cancelled', async () => {
    await expect(
      api.getAll('key', { signal: AbortSignal.abort() }),
    ).rejects.toMatchObject({ name: 'AbortError' });
  });
});

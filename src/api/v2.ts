const SESSIONIZE_URL = 'https://sessionize.com/api/v2';

const viewUrl = (view: string) => (key: string) =>
  `${SESSIONIZE_URL}/${encodeURIComponent(key)}/view/${view}`;

export const SessionizeV2 = {
  getAll: viewUrl('All'),
  getScheduleGrid: viewUrl('GridSmart'),
  getSessions: viewUrl('Sessions'),
  getSpeakers: viewUrl('Speakers'),
  getSpeakerWall: viewUrl('SpeakerWall'),
};

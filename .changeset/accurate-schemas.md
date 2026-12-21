---
'sessionize_api': minor
---

Match the schemas to what Sessionize actually returns, and make requests configurable.

- `getAll` no longer fails validation on service sessions: `status` can be null.
- `getSessions` and `getSpeakers` keep and type full question answers (`id`, `question`, `questionType`, `answer`, `sort`, `answerExtra`). They have a new type, `DetailedQuestionAnswer`.
- Add the missing `fullName` on speaker wall items and `sort` on category items.
- Speaker categories in `getSpeakers` have `name` and `categoryItems`, not `title` and `items`.
- `tagLine` and the speaker wall's `profilePicture` can be null.
- Unknown fields are kept instead of dropped.
- Types are now inferred from the schemas, and the individual schemas are exported.
- All fetch functions accept `signal`, `fetch` and `strict` options.
- HTTP errors and non-JSON responses throw `SessionizeError` with `status` and `url`.
- Add `CategoryGroup` and `SessionAll`; the misspelled `CagegoryGroup` and `SessionALl` are deprecated.
- Update zod to fix GHSA-mrhx-c7xc-m3w5.
- Add `exports` and `engines`, and remove the `module` entry that pointed to a missing file.

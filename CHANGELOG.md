# sessionize_api

## 0.6.0

### Minor Changes

- b2f2dcb: Match the schemas to what Sessionize actually returns, and make requests configurable.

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

## 0.5.0

### Minor Changes

- 8916019: Export Zod schemas and add helper functions for parsing JSON files. Add `parseJsonFile` and `safeParseJsonFile` functions to validate and type JSON data from files.

## 0.4.2

### Patch Changes

- 2d8e0c3: Add comprehensive JSDoc documentation and improve README for better AI/Cursor discoverability. Update all dependencies to latest versions.

## 0.4.0

### Minor Changes

- 094f3e2: Update zod and speaker types

### Patch Changes

- 227b61c: Add comprehensive JSDoc documentation and improve README for better AI/Cursor discoverability. Update all dependencies to latest versions.

## 0.3.7

### Patch Changes

- d3c6e86: Update types
- 823e176: Fix null

## 0.3.6

### Patch Changes

- b2bb89b: Remove import

## 0.3.5

### Patch Changes

- 6889b65: Remove import
- 1e6eafd: Remove import

## 0.3.3

### Patch Changes

- 2d17935: Refactor package.json scripts to use pnpm instead of npm

## 0.3.2

### Patch Changes

- 75e8630: Refactor package.json scripts for consistency and use pnpm instead of npm

## 0.3.1

### Patch Changes

- 5c32eb6: Lint

## 0.3.0

### Minor Changes

- dc0821c: Update types to esm only

## 0.2.2

### Patch Changes

- b044926: Fix CagegoryGroup type
- 71eaef9: Fix CategoryGroupSchema

## 0.2.1

### Patch Changes

- 275b63b: Fix wrong types

## 0.2.0

### Minor Changes

- fe7b79a: Export types

## 0.1.1

### Patch Changes

- f0428f9: Export types

## 0.1.0

### Minor Changes

- 70cabaf: Removed SessionizeClient, cleaned up code.

## 0.0.4

### Patch Changes

- f4a6787: Make it public

## 0.0.3

### Patch Changes

- 108191e: Include script publish

## 0.0.2

### Patch Changes

- 3e0ee6e: update publish

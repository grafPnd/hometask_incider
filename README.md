# Horse Racing

A horse racing simulation app built with Nuxt 4, Vue 3, Pinia, and Tailwind CSS v4.

## About

The app simulates a horse racing competition consisting of 6 rounds. Each round has a different distance (1200m–2200m) and 10 randomly selected horses competing. Horses move across the stadium track at speeds determined by their condition (1–100). Results are recorded as each horse finishes a round.

**Features:**

- 20 horses generated with random names, colors, and conditions
- 6-round race schedule with 10 horses per round
- Animated stadium with CSS horse silhouettes running across tracks
- Live finish positions per round
- Program listing (schedule) and results listing (completed rounds)
- Dark/light theme toggle
- Internationalization (i18n) support
- Responsive layout — mobile tab navigation, desktop side-by-side panels

## Tech Stack

- **Nuxt 4** / **Vue 3** — framework
- **Pinia** — state management
- **Tailwind CSS v4** — styling
- **@nuxtjs/i18n** — internationalization
- **@nuxtjs/color-mode** — dark/light theme
- **ESLint** (`@nuxt/eslint` + `typescript-eslint`) — linting with TypeScript support
- **Prettier** (`eslint-plugin-prettier` + `eslint-config-prettier`) — code formatting
- **Vitest** + **@nuxt/test-utils** + **@vue/test-utils** — unit & component tests
- **Playwright** — end-to-end tests

## Setup

```bash
pnpm install
```

## Development Server

```bash
pnpm run dev
```

The app starts at [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
pnpm run build
pnpm run preview
```

## Linting & Formatting

### Lint (check only)

```bash
pnpm run lint
```

### Lint and auto-fix

```bash
pnpm run lint:fix
```

### Format all files with Prettier

```bash
pnpm run format
```

> ESLint is configured via `@nuxt/eslint` with TypeScript parsing enabled. Prettier runs as an ESLint rule so `lint:fix` also applies formatting. The standalone `format` command covers files ESLint doesn't process (JSON, Markdown, CSS, etc.).

## Testing

### Run all unit & component tests

```bash
pnpm run test
```

### Run unit tests only

```bash
pnpm run test:unit
```

### Run component tests only

```bash
pnpm run test:component
```

### Run tests in watch mode

```bash
pnpm run test:watch
```

### Run end-to-end tests (Playwright)

```bash
pnpm run test:e2e
```

> Playwright will automatically start the dev server and run tests against it using Chromium.

## Responsive Design

The app adapts to different screen sizes:

- **Mobile** — Dashboard uses tab navigation (Horses / Stadium / Stats) showing one panel at a time. Header stacks vertically. Stadium grid uses compact column widths.
- **Desktop (`lg+`)** — All three panels display side-by-side. Header lays out horizontally.

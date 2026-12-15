# `{#await query}` stays stale after a remote form submission (svelte 5.58.1)

Minimal reproduction: after a remote `form` submission (which falls back to `refreshAll()`), the
`{#await}` block keeps showing the previous value of the query, while `query.current` is up to date.

- works with `svelte@5.58.0`
- broken from `svelte@5.58.1` (dev mode only; the production build works)
- `@sveltejs/kit@3.5.3`, `compilerOptions.experimental.async`, `experimental.remoteFunctions`

## Steps

```sh
npm install
npm run dev
```

Open http://localhost:5173/1 and click **increment**:

- `.current` and `double` update
- `{#await}` will get out of sync after a few clicks

## Automated

```sh
DEV=1 npx playwright test   # fails on 5.58.1, passes on 5.58.0
npx playwright test         # production build: passes on both
```

Switch versions with `npm install svelte@5.58.0` / `npm install svelte@5.58.1`.

## What's needed to trigger it

All three are required — removing any one makes it pass:

1. the route has a server `load` (`+page.server.js`), so `refreshAll()` reloads page data
2. the query is held in a `$derived` that depends on `page` (`$derived(getCount(page.params.id))`)
3. another component on the page awaits a query in its script (`$derived(await getDouble())`)

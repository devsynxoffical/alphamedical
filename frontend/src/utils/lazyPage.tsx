import { lazy, type ComponentType } from 'react'

// Route-level code splitting that still works with prerendering + hydration.
// Server: preloadAllPages() runs before renderToString, so every page renders synchronously.
// Client: a page that is not loaded yet suspends inside <Suspense>; during hydration React keeps
// the prerendered HTML on screen until the chunk arrives, so nothing flashes or disappears.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyProps = any
const preloaders: Array<() => Promise<unknown>> = []

export function lazyPage(load: () => Promise<{ default: ComponentType<AnyProps> }>) {
  let Loaded: ComponentType<AnyProps> | null = null
  const Lazy = lazy(() => load().then((m) => { Loaded = m.default; return m }))
  preloaders.push(() => load().then((m) => { Loaded = m.default }))
  const Page = (props: AnyProps) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />)
  return Page
}

export const preloadAllPages = () => Promise.all(preloaders.map((p) => p()))

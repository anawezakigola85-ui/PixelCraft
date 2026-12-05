declare module 'react-dom/client' {
  import type * as React from 'react'
  export function createRoot(container: Element | DocumentFragment): { render(children: React.ReactNode): void; unmount(): void }
}

/** Build id injected by vite.config.ts; compared with /version.json at runtime. */
declare const __BUILD_ID__: string

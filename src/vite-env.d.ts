/// <reference types="vite/client" />

/** Set in vite.config.ts, the same for the browser and the prerender build. */
declare const __BUILD_DATE__: string
declare const __BUILD_SEED__: number

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY?: string
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

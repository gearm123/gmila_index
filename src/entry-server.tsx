import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App.tsx'
import { CompareProvider } from './context/CompareContext.tsx'
import { LanguageProvider } from './context/LanguageContext.tsx'
import { HEBREW_ONLY_PATHS, contentPath, localePath } from './lib/locale.ts'
import { DATA_CSV_PATH, statsCsv } from './lib/stats.ts'
import { absoluteUrl } from './seo/site.ts'
import { prerenderPaths } from './seo/topics.ts'

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <MemoryRouter initialEntries={[url]}>
        <LanguageProvider>
          <CompareProvider>
            <AppRoutes />
          </CompareProvider>
        </LanguageProvider>
      </MemoryRouter>
    </StrictMode>,
    // Keep every page inline. Outlined content sits in a hidden div until a script moves it.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}

export { HEBREW_ONLY_PATHS, DATA_CSV_PATH, statsCsv, absoluteUrl, contentPath, localePath, prerenderPaths }

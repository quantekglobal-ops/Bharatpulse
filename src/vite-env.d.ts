/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The REST API with its version, e.g. http://127.0.0.1:8000/api/v1. Leave empty for the demo sign-in and sample data. */
  readonly VITE_API_BASE_URL?: string
  /** 'true' keeps sample data on the screens the API does not serve yet (dashboard, prices, news, ads, SEO). */
  readonly VITE_MOCK_DATA?: string
  /** The main app's address, e.g. https://example.in, for search result previews on the SEO screen. */
  readonly VITE_MAIN_APP_URL?: string
  /** Demo sign-in, only used while VITE_API_BASE_URL is empty. Put these in .env.local, never in a real build. */
  readonly VITE_DEMO_ADMIN_EMAIL?: string
  readonly VITE_DEMO_ADMIN_PASSWORD?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

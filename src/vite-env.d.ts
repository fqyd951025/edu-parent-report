/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LLM_API_URL: string;
  readonly VITE_LLM_API_KEY: string;
  readonly VITE_LLM_MODEL: string;
  readonly VITE_APP_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/// <reference types="astro/client" />
interface ImportMetaEnv {
  /** Vrai sur les aperçus Netlify (deploy-preview, branch-deploy). */
  readonly APERCU: boolean;
}

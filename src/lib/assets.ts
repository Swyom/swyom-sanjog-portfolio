/** Resolves a file in /public against Vite's base path. */
export const assetUrl = (path: string): string => encodeURI(`${import.meta.env.BASE_URL}${path}`);

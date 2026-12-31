import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getAllIndexablePages, getNotFoundMeta, renderSeoHead } from './data/seo';

export { getAllIndexablePages, getNotFoundMeta, renderSeoHead };

/** Used only at build time by scripts/prerender.mjs. */
export const render = (route = '/') =>
  renderToString(
    <StrictMode>
      <App initialRoute={route} />
    </StrictMode>
  );

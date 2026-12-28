import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { nav } from './content/content'

/**
 * Renders the page to an HTML string. Used only at build time, by
 * scripts/prerender.mjs, so the built index.html already contains the
 * page's content before any JavaScript has run.
 */
export function render() {
  return renderToString(<App />)
}

/** The section ids that have their own address (/work, /about, ...). The prerender writes the page at each. */
export const sectionIds = nav.map((item) => item.id)

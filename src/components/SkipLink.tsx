/**
 * SkipLink — an accessibility affordance that lets keyboard and
 * screen-reader users bypass the navigation and jump straight to the
 * page's main content. It stays visually hidden until it receives
 * focus (see the `.skip-link` styles in index.css).
 *
 * Pair this with a matching landmark element that carries the same id,
 * e.g. `<main id="main-content">…</main>`.
 */
export const SkipLink = ({ targetId = "main-content" }: { targetId?: string }) => (
  <a href={`#${targetId}`} className="skip-link">
    Skip to main content
  </a>
);

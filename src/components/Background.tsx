/**
 * Fixed, full-viewport animated mesh gradient that sits behind the entire
 * page — the CSS equivalent of Deformo's Framer WebGL background. Transparent
 * ("gradient") sections reveal it; opaque white sections cover it.
 */
export function Background() {
  return (
    <>
      <div className="mesh-bg" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}

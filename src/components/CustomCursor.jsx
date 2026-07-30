/**
 * The premium crimson cursor is implemented entirely in CSS (see
 * `src/index.css`) using the native `cursor` property with a custom SVG —
 * the browser's own cursor mechanism, not a div that follows the mouse.
 * That means zero JavaScript involvement in cursor movement: no spring,
 * no per-frame tracking, no possible lag, because it moves exactly as
 * fast as the real OS pointer (it *is* the OS pointer, just re-skinned).
 *
 * This component is kept as a no-op so nothing elsewhere in the app needs
 * to change — it renders nothing and does nothing.
 */
export default function CustomCursor() {
  return null
}

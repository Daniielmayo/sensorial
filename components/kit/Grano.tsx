/**
 * Overlay de grano de película global.
 * Opacidad entre 0.10 y 0.18, movimiento vivo por pasos en CSS y desactivado
 * automáticamente con prefers-reduced-motion. Se monta una sola vez en layout.
 */
export function Grano({ opacidad = 0.13 }: { opacidad?: number }) {
  return (
    <div
      aria-hidden="true"
      className="grano"
      style={{ opacity: opacidad }}
    />
  );
}

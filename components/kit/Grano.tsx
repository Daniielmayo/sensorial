/** Overlay de película global. Se monta una sola vez, en el layout. */
export function Grano({ opacidad = 0.035 }: { opacidad?: number }) {
  return (
    <div
      aria-hidden="true"
      className="grano"
      style={{ opacity: opacidad }}
    />
  );
}

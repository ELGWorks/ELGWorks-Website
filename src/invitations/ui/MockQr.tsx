/**
 * A sample QR-style code for demos. It does not scan. Real couples send their own QR image
 * (`gifts[].qr` in their content file) and this is never shown for them.
 */
export function MockQr({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const N = 25;
  let r = seed * 9301 + 49297;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  const cells: [number, number][] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!finder(x, y) && rand() > 0.52) cells.push([x, y]);
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      <path d="M0 0h7v7H0zM1 1v5h5V1z" fillRule="evenodd" />
      <rect x="2" y="2" width="3" height="3" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} shapeRendering="crispEdges" fill="currentColor" className={className} role="img" aria-label="Sample QR code">
      {eye(0, 0)}
      {eye(N - 7, 0)}
      {eye(0, N - 7)}
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}

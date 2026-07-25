/**
 * Realistic label-sheet visual rendered as an SVG.
 * Draws repeated die-cut shapes on a paper background, mimicking the uploaded reference sheets.
 */
type Shape = "rectangle" | "square" | "circle" | "sra3";

export function LabelSheet({
  shape,
  rows,
  cols,
  className = "",
  tone = "light",
}: {
  shape: Shape;
  rows: number;
  cols: number;
  className?: string;
  tone?: "light" | "dark";
}) {
  const W = 210;
  const H = shape === "sra3" ? 320 : 297;
  const padX = 8;
  const padY = 10;
  const gapX = 3;
  const gapY = 3;
  const cellW = (W - padX * 2 - gapX * (cols - 1)) / cols;
  const cellH = (H - padY * 2 - gapY * (rows - 1)) / rows;
  const stroke = tone === "dark" ? "rgba(74,20,88,0.35)" : "rgba(129,41,144,0.35)";
  const fill = tone === "dark" ? "#FAF8FB" : "#FFFFFF";

  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = padX + c * (cellW + gapX);
      const y = padY + r * (cellH + gapY);
      if (shape === "circle") {
        const d = Math.min(cellW, cellH);
        cells.push(
          <circle
            key={`${r}-${c}`}
            cx={x + cellW / 2}
            cy={y + cellH / 2}
            r={d / 2 - 0.5}
            fill={fill}
            stroke={stroke}
            strokeWidth="0.5"
          />,
        );
      } else {
        const rx = shape === "rectangle" ? 1.5 : shape === "square" ? 1.5 : 0.5;
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={x}
            y={y}
            width={cellW}
            height={cellH}
            rx={rx}
            fill={fill}
            stroke={stroke}
            strokeWidth="0.5"
          />,
        );
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {/* Paper */}
      <rect x="0" y="0" width={W} height={H} rx="3" fill="#FDFCFE" />
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="3" fill="none" stroke="rgba(129,41,144,0.15)" strokeWidth="0.6" />
      {cells}
    </svg>
  );
}

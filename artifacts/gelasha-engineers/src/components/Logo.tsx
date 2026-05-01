interface LogoProps {
  height?: number;
  className?: string;
}

export default function Logo({ height = 52, className = "" }: LogoProps) {
  const gearR = height / 2;
  const gearDiameter = height;
  const gap = 10;
  const textAreaWidth = height * 6.2;
  const totalWidth = gearDiameter + gap + textAreaWidth;

  const titleSize = height * 0.40;
  const tagSize = height * 0.18;
  const titleY = height * 0.56;
  const divY = height * 0.65;
  const tagY = height * 0.84;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={totalWidth}
      height={height}
      viewBox={`0 0 ${totalWidth} ${height}`}
      className={className}
      aria-label="Gelasha Engineers"
    >
      {/* Gear */}
      <g transform={`translate(${gearR}, ${gearR})`}>
        <Gear r={gearR - 1} />
      </g>

      {/* Text */}
      <g transform={`translate(${gearDiameter + gap}, 0)`}>
        <text
          x={0}
          y={titleY}
          fontFamily="Arial Black, Arial, sans-serif"
          fontWeight="900"
          fontSize={titleSize}
          fill="#00BFFF"
          letterSpacing="0.5"
        >
          GELASHA ENGINEERS
        </text>
        <line x1={0} y1={divY} x2={textAreaWidth} y2={divY} stroke="#CC00CC" strokeWidth="1" />
        <text
          x={0}
          y={tagY}
          fontFamily="Arial, sans-serif"
          fontWeight="bold"
          fontSize={tagSize}
          fill="#CC00CC"
          letterSpacing="0.3"
        >
          ALL KIND OF MACHINERY SPARE SALES &amp; SERVICES
        </text>
      </g>
    </svg>
  );
}

function Gear({ r }: { r: number }) {
  const inner = r * 0.56;
  const toothOuter = r * 1.0;
  const toothInner = r * 0.82;
  const numTeeth = 12;

  const points: string[] = [];
  for (let i = 0; i < numTeeth; i++) {
    const a0 = ((i - 0.3) / numTeeth) * Math.PI * 2;
    const a1 = ((i + 0.3) / numTeeth) * Math.PI * 2;
    const a2 = ((i + 0.5 - 0.3) / numTeeth) * Math.PI * 2;
    const a3 = ((i + 0.5 + 0.3) / numTeeth) * Math.PI * 2;
    points.push(
      `${Math.cos(a0) * toothInner},${Math.sin(a0) * toothInner}`,
      `${Math.cos(a1) * toothInner},${Math.sin(a1) * toothInner}`,
      `${Math.cos(a1) * toothOuter},${Math.sin(a1) * toothOuter}`,
      `${Math.cos(a2) * toothOuter},${Math.sin(a2) * toothOuter}`,
      `${Math.cos(a3) * toothOuter},${Math.sin(a3) * toothOuter}`,
      `${Math.cos(a3) * toothInner},${Math.sin(a3) * toothInner}`,
    );
  }

  return (
    <g>
      <polygon points={points.join(" ")} fill="#888" />
      <circle cx={0} cy={0} r={inner * 1.05} fill="#1a1a2e" />
      <text
        x={0}
        y={inner * 0.38}
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontWeight="900"
        fontSize={inner * 0.9}
        fill="#00BFFF"
      >
        GE
      </text>
    </g>
  );
}

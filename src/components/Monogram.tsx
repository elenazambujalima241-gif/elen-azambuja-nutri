import React from 'react';

interface MonogramProps {
  stroke?: string;
  className?: string;
  strokeWidth?: number;
}

/**
 * Monograma Oficial EA em traço contínuo — fiel aos caminhos SVG do Brandbook Oficial Elen Azambuja.
 */
export function MonogramEA({
  stroke = '#F4F1EA',
  className = 'w-6 h-6',
  strokeWidth = 2.1,
}: MonogramProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="146 36 68 68"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M 183 42 C 165 40, 152 50, 152 67 C 152 86, 165 98, 178 98 C 190 98, 198 86, 196 68" />
      <path d="M 153 68 L 176 68" />
      <path d="M 168 98 L 188 42 L 208 98" />
      <path d="M 176 79 C 184 77, 194 77, 202 80" />
    </svg>
  );
}

interface OfficialLogoProps {
  fg?: string;
  muted?: string;
  subtitle?: string;
  className?: string;
}

export function OfficialLogoEA({
  fg = '#F4F1EA',
  muted = '#D5D0C3',
  subtitle = 'NUTRICIONISTA',
  className = 'w-56 h-auto',
}: OfficialLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 210"
      className={className}
      role="img"
      aria-label="Elen Azambuja — Nutricionista"
    >
      <g
        fill="none"
        stroke={fg}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 183 42 C 165 40, 152 50, 152 67 C 152 86, 165 98, 178 98 C 190 98, 198 86, 196 68" />
        <path d="M 153 68 L 176 68" />
        <path d="M 168 98 L 188 42 L 208 98" />
        <path d="M 176 79 C 184 77, 194 77, 202 80" />
      </g>
      <text
        x="180"
        y="156"
        textAnchor="middle"
        fontFamily="var(--font-forum), Georgia, serif"
        fontSize="25"
        letterSpacing="4.2"
        fill={fg}
      >
        ELEN AZAMBUJA
      </text>
      <text
        x="180"
        y="178"
        textAnchor="middle"
        fontFamily="var(--font-montserrat), sans-serif"
        fontSize="7.8"
        fontWeight="300"
        letterSpacing="5.2"
        fill={muted}
      >
        {subtitle}
      </text>
    </svg>
  );
}

interface CircularSealProps {
  color?: string;
  className?: string;
  idSuffix?: string;
}

/**
 * Selo Circular Oficial Elen Azambuja (Seção 5.3 do Brandbook):
 * Texto circular em Montserrat Light uppercase + Monograma EA contínuo ao centro.
 */
export function CircularSealEA({
  color = '#42201F',
  className = 'w-28 h-28',
  idSuffix = 'ea-seal',
}: CircularSealProps) {
  const pathId = `circular-seal-path-${idSuffix}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label="Selo oficial Elen Azambuja Nutricionista"
    >
      <defs>
        <path
          id={pathId}
          d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
        />
      </defs>
      <text
        fill={color}
        fontFamily="var(--font-montserrat), sans-serif"
        fontSize="7.4"
        fontWeight="400"
        letterSpacing="2.45"
        opacity="0.88"
      >
        <textPath href={`#${pathId}`} startOffset="0%">
          ELEN AZAMBUJA • NUTRICIONISTA • SAÚDE DA MULHER •
        </textPath>
      </text>
      <g
        transform="translate(46, 46) scale(0.98)"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g transform="translate(-146, -36)">
          <path d="M 183 42 C 165 40, 152 50, 152 67 C 152 86, 165 98, 178 98 C 190 98, 198 86, 196 68" />
          <path d="M 153 68 L 176 68" />
          <path d="M 168 98 L 188 42 L 208 98" />
          <path d="M 176 79 C 184 77, 194 77, 202 80" />
        </g>
      </g>
    </svg>
  );
}

import type { Vector3 } from '../types/types';

interface BoxProps {
  position: Vector3; // Ponto central da caixa
  length: number;    // Comprimento
  width: number;     // Largura
  depth: number;     // Profundidade (altura Z, não visível diretamente em 2D top-down, mas parte dos dados)
  rotation: number;  // Angulação em graus (0 ou 90)
}

export function Box({ position, length, width, rotation }: BoxProps) {
  return (
    <g transform={`translate(${position.x}, ${position.y}) rotate(${rotation})`}>
      {/* Desenhando o retângulo centrado na posição */}
      <rect
        x={-length / 2}
        y={-width / 2}
        width={length}
        height={width}
        fill="orange"
        stroke="brown"
        strokeWidth="2"
        opacity="0.9"
      />
      {/* Indicador de orientação */}
      <line x1={-length/2} y1="0" x2={length/2} y2="0" stroke="brown" strokeWidth="1" strokeDasharray="4" />
    </g>
  );
}
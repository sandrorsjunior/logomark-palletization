import type { Vector3 } from '../types/types';

interface PalletAreaProps {
  p1: Vector3; // Ponto de origem (canto)
  p2: Vector3; // Define a direção/comprimento do primeiro lado
  p3: Vector3; // Define a direção/comprimento do segundo lado
}

export function PalletArea({ p1, p2, p3 }: PalletAreaProps) {
  // Calcular o quarto ponto para fechar o paralelogramo (retângulo do palete)
  // Vetor v12 = p2 - p1
  // Vetor v13 = p3 - p1
  // p4 = p1 + v12 + v13 = p2 + p3 - p1
  const p4 = {
    x: p2.x + p3.x - p1.x,
    y: p2.y + p3.y - p1.y,
  };

  const points = `${p1.x},${p1.y} ${p2.x},${p2.y} ${p4.x},${p4.y} ${p3.x},${p3.y}`;

  return (
    <g>
      <polygon points={points} fill="rgba(200, 200, 200, 0.3)" stroke="#333" strokeWidth="2" strokeDasharray="5,5" />
      {/* Marcadores para os pontos de definição */}
      <circle cx={p1.x} cy={p1.y} r="3" fill="blue" />
      <circle cx={p2.x} cy={p2.y} r="3" fill="blue" />
      <circle cx={p3.x} cy={p3.y} r="3" fill="blue" />
      <text x={(p1.x + p4.x) / 2} y={(p1.y + p4.y) / 2} textAnchor="middle" dominantBaseline="middle" fill="#666">Área Palete</text>
    </g>
  );
}
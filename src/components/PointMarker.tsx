import type { Vector3 } from '../types/types';

interface PointMarkerProps {
  position: Vector3;
  label: string;
  color?: string;
}

export function PointMarker({ position, label, color = 'red' }: PointMarkerProps) {
  return (
    <g transform={`translate(${position.x}, ${position.y})`}>
      {/* Representação visual do ponto */}
      <circle r="5" fill={color} />
      {/* Label do ponto */}
      <text x="10" y="5" fontSize="12" fill="black" fontWeight="bold">{label}</text>
      {/* Coordenadas para referência */}
      <text x="10" y="20" fontSize="10" fill="#666">
        ({position.x}, {position.y}, {position.z})
      </text>
    </g>
  );
}
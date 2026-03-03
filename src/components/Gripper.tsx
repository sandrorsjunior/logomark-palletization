import type { Vector3 } from '../types/types';

interface GripperProps {
  position: Vector3;
  rotation: number;
  vacuumActive: boolean;
  width?: number;
  length?: number;
}

export function Gripper({ position, rotation, vacuumActive, width = 30, length = 60 }: GripperProps) {
  return (
    <g transform={`translate(${position.x}, ${position.y}) rotate(${rotation})`}>
      {/* Corpo do Gripper */}
      <rect
        x={-length / 2}
        y={-width / 2}
        width={length}
        height={width}
        fill={vacuumActive ? "#4CAF50" : "#9E9E9E"} // Verde se ativado, Cinza se desativado
        stroke="#333"
        strokeWidth="2"
        rx="4" // Bordas arredondadas
      />
      
      {/* Indicador de direção (frente do gripper) */}
      <line x1={0} y1={0} x2={length / 2 - 2} y2={0} stroke="white" strokeWidth="2" strokeDasharray="4" />

      {/* Indicadores de sucção (visíveis apenas quando ativo) */}
      {vacuumActive && (
        <>
          <circle cx={-length / 4} cy={0} r="3" fill="yellow" opacity="0.8" />
          <circle cx={length / 4} cy={0} r="3" fill="yellow" opacity="0.8" />
        </>
      )}

      {/* Label de Status */}
      <text 
        x={0} 
        y={width / 2 + 15} 
        textAnchor="middle" 
        fontSize="10" 
        fill="#333"
        fontWeight="bold"
      >
        {vacuumActive ? "VÁCUO ON" : "VÁCUO OFF"}
      </text>
    </g>
  );
}

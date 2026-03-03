import './App.css'
import { Box } from './components/Box'
import { PalletArea } from './components/PalletArea'
import { PointMarker } from './components/PointMarker'
import type { Vector3 } from './types/types'

function App() {
  // Definição da Base do Robô (Ponto Central)
  const robotBase: Vector3 = { x: 400, y: 300, z: 0 };

  // Definição da Área do Palete 1 (Esquerda)
  // Definido por 3 pontos: Origem, Extensão X, Extensão Y
  const p1_area1: Vector3 = { x: 100, y: 100, z: 0 };
  const p2_area1: Vector3 = { x: 300, y: 100, z: 0 };
  const p3_area1: Vector3 = { x: 100, y: 500, z: 0 };

  // Definição da Área do Palete 2 (Direita)
  const p1_area2: Vector3 = { x: 500, y: 100, z: 0 };
  const p2_area2: Vector3 = { x: 700, y: 100, z: 0 };
  const p3_area2: Vector3 = { x: 500, y: 500, z: 0 };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1>Simulador de Paletização 2D</h1>
      
      {/* Área de visualização SVG */}
      <svg width="800" height="600" style={{ border: '1px solid #ccc', backgroundColor: '#f0f0f0' }}>
        
        {/* Áreas dos Paletes */}
        <PalletArea p1={p1_area1} p2={p2_area1} p3={p3_area1} />
        <PalletArea p1={p1_area2} p2={p2_area2} p3={p3_area2} />

        {/* Base do Robô */}
        <PointMarker position={robotBase} label="Base do Robô" />

        {/* Exemplo de Caixas */}
        <Box position={{ x: 200, y: 200, z: 0 }} length={60} width={40} depth={30} rotation={0} />
        <Box position={{ x: 600, y: 200, z: 0 }} length={60} width={40} depth={30} rotation={90} />
      </svg>
    </div>
  )
}

export default App

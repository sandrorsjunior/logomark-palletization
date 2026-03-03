import type { Vector3 } from '../types/types';

export interface BoxDimensions {
  length: number;
  width: number;
  height: number;
}

export interface BoxItem {
  id: string;
  position: Vector3;
  dimensions: BoxDimensions;
  rotation: number;
}

export interface PalletConfig {
  points: [Vector3, Vector3, Vector3];
  columns: number;
  rows: number;
  layers: number;
  boxDimensions: BoxDimensions;
  // "grid" representa uma distribuição padrão em grade
  pattern: 'grid' | 'interlocked'; 
}

export class Pallet {
  config: PalletConfig;
  // Aqui poderíamos ter um array de caixas que estão atualmente no palete
  
  constructor(config: PalletConfig) {
    this.config = config;
  }

  // Método auxiliar para calcular a posição teórica de uma caixa na grade
  getSlotPosition(col: number, row: number, layer: number): Vector3 {
    const [p1, p2, p3] = this.config.points;

    // Vetores diretores (eixos locais)
    const vx = { x: p2.x - p1.x, y: p2.y - p1.y, z: p2.z - p1.z };
    const vy = { x: p3.x - p1.x, y: p3.y - p1.y, z: p3.z - p1.z };

    // Normalizar vetores para obter direção unitária
    const lenX = Math.sqrt(vx.x * vx.x + vx.y * vx.y + vx.z * vx.z) || 1;
    const lenY = Math.sqrt(vy.x * vy.x + vy.y * vy.y + vy.z * vy.z) || 1;
    const dirX = { x: vx.x / lenX, y: vx.y / lenX, z: vx.z / lenX };
    const dirY = { x: vy.x / lenY, y: vy.y / lenY, z: vy.z / lenY };

    const x = p1.x + (col * this.config.boxDimensions.length * dirX.x) + (row * this.config.boxDimensions.width * dirY.x);
    const y = p1.y + (col * this.config.boxDimensions.length * dirX.y) + (row * this.config.boxDimensions.width * dirY.y);
    const z = p1.z + (layer * this.config.boxDimensions.height);
    return { x, y, z };
  }

  // Gera a lista de caixas que preenchem o palete com base na configuração
  generateBoxes(): BoxItem[] {
    const boxes: BoxItem[] = [];
    const { columns, rows, layers, boxDimensions, points } = this.config;
    const [p1, p2, p3] = points;

    // Calcular rotação baseada no vetor p1->p2 (eixo X do pallet)
    const vx = { x: p2.x - p1.x, y: p2.y - p1.y };
    const rotationRad = Math.atan2(vx.y, vx.x);
    const rotationDeg = rotationRad * (180 / Math.PI);

    // Vetores diretores 2D para ajuste do centro
    const lenX = Math.sqrt(vx.x * vx.x + vx.y * vx.y) || 1;
    const dirX = { x: vx.x / lenX, y: vx.y / lenX };
    
    const vy = { x: p3.x - p1.x, y: p3.y - p1.y };
    const lenY = Math.sqrt(vy.x * vy.x + vy.y * vy.y) || 1;
    const dirY = { x: vy.x / lenY, y: vy.y / lenY };

    for (let l = 0; l < layers; l++) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
          const slotPos = this.getSlotPosition(c, r, l);
          
          // Ajustar para o centro da caixa, já que o componente Box desenha a partir do centro
          // O deslocamento deve seguir a orientação dos eixos do pallet
          const centerPos = {
            x: slotPos.x + (boxDimensions.length / 2 * dirX.x) + (boxDimensions.width / 2 * dirY.x),
            y: slotPos.y + (boxDimensions.length / 2 * dirX.y) + (boxDimensions.width / 2 * dirY.y),
            z: slotPos.z
          };

          boxes.push({
            id: `box-${l}-${r}-${c}`,
            position: centerPos,
            dimensions: boxDimensions,
            rotation: rotationDeg
          });
        }
      }
    }
    return boxes;
  }
}

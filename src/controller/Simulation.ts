import type { Vector3 } from '../types/types';
import { Robot } from './Robot';
import { Pallet, type PalletConfig} from './Pallet';

export interface SimulationConfig {
  // Configuração dos dois paletes
  pallet1: PalletConfig;
  pallet2: PalletConfig;
  
  // Define qual palete começa cheio (origem) e qual começa vazio (destino)
  sourcePalletId: 1 | 2;
  
  // Configuração inicial do Robô
  gripperStart: {
    position: Vector3;
    vacuum: boolean;
  };
}

export class Simulation {
  robot: Robot;
  pallets: { [key: number]: Pallet };
  sourcePallet: Pallet;
  destPallet: Pallet;

  constructor(config: SimulationConfig) {
    // 1. Inicializa o Robô com a posição e status definidos
    this.robot = new Robot(config.gripperStart.position, config.gripperStart.vacuum);

    // 2. Inicializa os Paletes com suas configurações (posições, dimensões, colunas, linhas, camadas)
    this.pallets = {
      1: new Pallet(config.pallet1),
      2: new Pallet(config.pallet2)
    };

    // 3. Define a lógica de empilhamento/desempilhamento
    if (config.sourcePalletId === 1) {
      this.sourcePallet = this.pallets[1];
      this.destPallet = this.pallets[2];
    } else {
      this.sourcePallet = this.pallets[2];
      this.destPallet = this.pallets[1];
    }
  }

  // Métodos para controlar o fluxo da simulação (start, stop, step) seriam adicionados aqui
}

import type { Vector3 } from '../types/types';

export class Robot {
  position: Vector3;
  rotation: number;
  vacuumActive: boolean;

  constructor(initialPosition: Vector3, initialVacuum: boolean) {
    this.position = initialPosition;
    this.rotation = 0; // Rotação inicial padrão
    this.vacuumActive = initialVacuum;
  }

  // Métodos futuros para mover, rotacionar e ativar vácuo serão adicionados aqui
  moveTo(target: Vector3) {
    this.position = target;
  }

  setVacuum(active: boolean) {
    this.vacuumActive = active;
  }
}

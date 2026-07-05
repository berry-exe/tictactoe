import { InjectionToken } from '@angular/core';

export interface GameStateConfig {
  boardSize: number;
}

export const GAME_STATE_CONFIG = new InjectionToken<GameStateConfig>('GameStateConfig');

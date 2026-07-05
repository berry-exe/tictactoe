import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { GAME_STATE_CONFIG } from './services/game-state/game-state.config';
import { RandomStrategy } from './services/computer/random.strategy';
import { COMPUTER_STRATEGY } from './services/computer/computer-strategy.interface';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: GAME_STATE_CONFIG,
      useValue: {
        boardSize: 3,
      },
    },
    {
      provide: COMPUTER_STRATEGY,
      useClass: RandomStrategy,
    },
  ],
};

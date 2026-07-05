import { TestBed } from '@angular/core/testing';
import { GameStateService } from './game-state.service';
import { GAME_STATE_CONFIG } from './game-state.config';
import { COMPUTER_STRATEGY } from '../computer/computer-strategy.interface';
import { RandomStrategy } from '../computer/random.strategy';

describe('GameStateService', () => {
  let service: GameStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: GAME_STATE_CONFIG, useValue: { boardSize: 3 } },
        { provide: COMPUTER_STRATEGY, useClass: RandomStrategy },
      ],
    });
    service = TestBed.inject(GameStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

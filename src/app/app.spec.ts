import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { COMPUTER_STRATEGY } from './services/computer/computer-strategy.interface';
import { RandomStrategy } from './services/computer/random.strategy';
import { GAME_STATE_CONFIG } from './services/game-state/game-state.config';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: GAME_STATE_CONFIG, useValue: { boardSize: 3 } },
        { provide: COMPUTER_STRATEGY, useClass: RandomStrategy },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});

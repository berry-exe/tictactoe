import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardComponent } from './board.component';
import { COMPUTER_STRATEGY } from '../../services/computer/computer-strategy.interface';
import { RandomStrategy } from '../../services/computer/random.strategy';
import { GAME_STATE_CONFIG } from '../../services/game-state/game-state.config';

describe('BoardComponent', () => {
  let component: BoardComponent;
  let fixture: ComponentFixture<BoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardComponent],
      providers: [
        { provide: GAME_STATE_CONFIG, useValue: { boardSize: 3 } },
        { provide: COMPUTER_STRATEGY, useClass: RandomStrategy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

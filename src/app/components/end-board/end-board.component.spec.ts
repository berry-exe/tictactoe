import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndBoardComponent } from './end-board.component';
import { COMPUTER_STRATEGY } from '../../services/computer/computer-strategy.interface';
import { RandomStrategy } from '../../services/computer/random.strategy';
import { GAME_STATE_CONFIG } from '../../services/game-state/game-state.config';

describe('EndBoardComponent', () => {
  let component: EndBoardComponent;
  let fixture: ComponentFixture<EndBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndBoardComponent],
      providers: [
        { provide: GAME_STATE_CONFIG, useValue: { boardSize: 3 } },
        { provide: COMPUTER_STRATEGY, useClass: RandomStrategy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EndBoardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

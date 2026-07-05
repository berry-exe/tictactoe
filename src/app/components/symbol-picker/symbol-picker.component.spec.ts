import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymbolPickerComponent } from './symbol-picker.component';
import { COMPUTER_STRATEGY } from '../../services/computer/computer-strategy.interface';
import { RandomStrategy } from '../../services/computer/random.strategy';
import { GAME_STATE_CONFIG } from '../../services/game-state/game-state.config';

describe('SymbolPickerComponent', () => {
  let component: SymbolPickerComponent;
  let fixture: ComponentFixture<SymbolPickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SymbolPickerComponent],
      providers: [
        { provide: GAME_STATE_CONFIG, useValue: { boardSize: 3 } },
        { provide: COMPUTER_STRATEGY, useClass: RandomStrategy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SymbolPickerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

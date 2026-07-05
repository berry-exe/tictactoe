import { Component, inject } from '@angular/core';
import { SymbolEnum } from '../../enums/symbol.enum';
import { GameStateService } from '../../services/game-state/game-state.service';

@Component({
  selector: 'app-symbol-picker',
  imports: [],
  templateUrl: './symbol-picker.component.html',
  styleUrl: './symbol-picker.component.css',
})
export class SymbolPickerComponent {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
  protected readonly SymbolEnum = SymbolEnum;

  pickPlayerSymbol(symbol: SymbolEnum) {
    this.gameStateService.pickPlayerSymbol(symbol);
  }
}

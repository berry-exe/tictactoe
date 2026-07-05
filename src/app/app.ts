import { Component, computed, inject, signal } from '@angular/core';
import { GameStateService } from './services/game-state/game-state.service';
import { GamePhaseEnum } from './enums/game-phase.enum';
import { SymbolPickerComponent } from './components/symbol-picker/symbol-picker.component';
import { BoardComponent } from './components/board/board.component';
import { EndBoardComponent } from './components/end-board/end-board.component';

@Component({
  selector: 'app-root',
  imports: [SymbolPickerComponent, BoardComponent, EndBoardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
  protected readonly title = signal('tictactoe');
  protected readonly isGameStart = computed(
    () => this.gameStateService.currentGamePhase() == GamePhaseEnum.START,
  );
  protected readonly isGameOngoing = computed(
    () => this.gameStateService.currentGamePhase() === GamePhaseEnum.PLAYING,
  );
  protected readonly isGameEnded = computed(
    () => this.gameStateService.currentGamePhase() === GamePhaseEnum.ENDED,
  );
  protected readonly currentTurnSymbol = computed(() =>
    this.gameStateService.isPlayerTurn()
      ? this.gameStateService.playerSymbol()
      : this.gameStateService.computerSymbol(),
  );
}

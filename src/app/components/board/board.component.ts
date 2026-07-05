import { Component, computed, inject, Signal } from '@angular/core';
import { GameStateService } from '../../services/game-state/game-state.service';
import { CellComponent } from '../cell/cell.component';
import { GamePhaseEnum } from '../../enums/game-phase.enum';

@Component({
  selector: 'app-board',
  imports: [CellComponent],
  templateUrl: './board.component.html',
  styleUrl: './board.component.css',
})
export class BoardComponent {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
  protected readonly GamePhaseEnum = GamePhaseEnum;
  protected readonly isGameOngoing = computed(
    () => this.gameStateService.currentGamePhase() === GamePhaseEnum.PLAYING,
  );

  setPlayerCell(index: number) {
    this.gameStateService.playerMove(index);
  }
}

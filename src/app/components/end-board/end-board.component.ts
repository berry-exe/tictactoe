import { Component, inject, OnInit } from '@angular/core';
import { GameStateService } from '../../services/game-state/game-state.service';
import confetti from 'canvas-confetti';
import { SymbolEnum } from '../../enums/symbol.enum';
import { GamePhaseEnum } from '../../enums/game-phase.enum';

@Component({
  selector: 'app-end-board',
  imports: [],
  templateUrl: './end-board.component.html',
  styleUrl: './end-board.component.css',
})
export class EndBoardComponent implements OnInit {
  protected readonly gameStateService: GameStateService = inject(GameStateService);
  protected readonly SymbolEnum = SymbolEnum;

  ngOnInit() {
    if (this.gameStateService.currentGamePhase() === GamePhaseEnum.ENDED) {
      if (this.gameStateService.winnerSymbol() === this.gameStateService.playerSymbol()) {
        confetti({
          particleCount: 100,
          spread: 360,
          origin: { y: 0.5 },
        });
      } else if (this.gameStateService.winnerSymbol() === this.gameStateService.computerSymbol()) {
        confetti({
          particleCount: 5,
          spread: 70,
          origin: { y: 0.8 },
          angle: 90,
          gravity: 0.5,
          scalar: 1.5,
        });
      }
    }
  }

  resetGame() {
    this.gameStateService.reset();
  }
}

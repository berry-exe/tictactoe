import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { GAME_STATE_CONFIG, GameStateConfig } from './game-state.config';
import { SymbolEnum } from '../../enums/symbol.enum';
import { GamePhaseEnum } from '../../enums/game-phase.enum';
import * as VictoryChecker from '../../utils/victory-checker.util';
import { ComputerService } from '../computer/computer.service';

@Injectable({ providedIn: 'root' })
export class GameStateService {
  private readonly _gameStateConfig: GameStateConfig = inject(GAME_STATE_CONFIG);
  private readonly _computerService = inject(ComputerService);
  readonly boardSize = this._gameStateConfig.boardSize;
  private readonly _board = signal(this.initBoard());
  readonly board: Signal<(SymbolEnum | null)[]> = this._board;
  private readonly _currentGamePhase = signal(GamePhaseEnum.START);
  readonly currentGamePhase: Signal<GamePhaseEnum> = this._currentGamePhase;
  private readonly _isPlayerTurn = signal(true);
  readonly isPlayerTurn: Signal<boolean> = this._isPlayerTurn;
  private readonly _playerSymbol = signal<SymbolEnum | null>(null);
  readonly playerSymbol: Signal<SymbolEnum | null> = this._playerSymbol;
  private readonly _computerSymbol = signal<SymbolEnum | null>(null);
  readonly computerSymbol: Signal<SymbolEnum | null> = this._computerSymbol;
  private readonly _winnerSymbol = signal<SymbolEnum | null>(null);
  readonly winnerSymbol: Signal<SymbolEnum | null> = this._winnerSymbol;
  private readonly _winnerCells = signal<number[] | null>(null);
  readonly winnerCells: Signal<number[] | null> = this._winnerCells;
  readonly emptyCells: Signal<number[]> = computed(() => {
    const emptyCellIndices: number[] = [];
    const currentBoard = this._board();
    for (let i = 0; i < currentBoard.length; i++) {
      if (currentBoard[i] === null) {
        emptyCellIndices.push(i);
      }
    }
    return emptyCellIndices;
  });

  private initBoard(): (SymbolEnum | null)[] {
    return new Array(this.boardSize * this.boardSize).fill(null);
  }

  pickPlayerSymbol(playerSymbol: SymbolEnum) {
    this._playerSymbol.set(playerSymbol);
    this._currentGamePhase.set(GamePhaseEnum.PLAYING);

    if (playerSymbol == SymbolEnum.X) {
      this._computerSymbol.set(SymbolEnum.O);
      this._isPlayerTurn.set(true);
    } else if (playerSymbol == SymbolEnum.O) {
      this._computerSymbol.set(SymbolEnum.X);
      this._isPlayerTurn.set(false);

      // Set a timeout to make it feel like the computer is "thinking" before making its move
      setTimeout(() => {
        this.computerMove();
      }, 500);
    }
  }

  playerMove(index: number) {
    if (!this._isPlayerTurn() || !this.canPlayAt(index)) {
      return;
    }

    this.updateBoardCell(
      index,
      this._isPlayerTurn() ? this._playerSymbol() : this._computerSymbol(),
    );

    if (this.checkGameEnd(index)) {
      return;
    }

    this.switchTurn();

    if (!this._isPlayerTurn()) {
      setTimeout(() => {
        this.computerMove();
      }, 500);
    }
  }

  canPlayAt(index: number): boolean {
    return this._board()[index] === null && this._currentGamePhase() === GamePhaseEnum.PLAYING;
  }

  reset() {
    this._currentGamePhase.set(GamePhaseEnum.START);
    this._board.set(this.initBoard());
    this._isPlayerTurn.set(true);
    this._playerSymbol.set(null);
    this._computerSymbol.set(null);
    this._winnerSymbol.set(null);
    this._winnerCells.set(null);
  }

  private updateBoardCell(index: number, symbol: SymbolEnum | null) {
    this._board.update((cells) => {
      const newCells = [...cells];
      newCells[index] = symbol;
      return newCells;
    });
  }

  private checkGameEnd(lastMoveIndex: number): boolean {
    const winningCells = VictoryChecker.checkVictory(this._board(), this.boardSize, lastMoveIndex);
    if (winningCells) {
      this._winnerCells.set(winningCells);
      this.victory(this._isPlayerTurn() ? this._playerSymbol() : this._computerSymbol());
      return true;
    } else if (this.isBoardFull()) {
      this.draw();
      return true;
    }
    return false;
  }

  private isBoardFull(): boolean {
    return this.emptyCells().length === 0;
  }

  private victory(winnerSymbol: SymbolEnum | null) {
    this._currentGamePhase.set(GamePhaseEnum.ENDED);
    this._winnerSymbol.set(winnerSymbol);
  }

  private draw() {
    this._currentGamePhase.set(GamePhaseEnum.ENDED);
    this._winnerSymbol.set(null);
  }

  private switchTurn() {
    this._isPlayerTurn.update((turn) => !turn);
  }

  private computerMove() {
    const computerSymbol = this._computerSymbol();

    if (computerSymbol != null) {
      const computerMoveIndex = this._computerService.makeMove(
        this._board(),
        this.boardSize,
        computerSymbol,
      );

      if (!this.canPlayAt(computerMoveIndex)) {
        console.error(`Computer attempted to play at an invalid index: ${computerMoveIndex}`);
        return;
      }

      this.updateBoardCell(computerMoveIndex, computerSymbol);

      if (this.checkGameEnd(computerMoveIndex)) {
        return;
      }

      this.switchTurn();
    }
  }
}

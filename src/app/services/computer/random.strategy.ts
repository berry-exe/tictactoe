import { Injectable } from '@angular/core';
import { SymbolEnum } from '../../enums/symbol.enum';
import { ComputerStrategy } from './computer-strategy.interface';

@Injectable({ providedIn: 'root' })
export class RandomStrategy implements ComputerStrategy {
  makeMove(board: (SymbolEnum | null)[], boardSize: number, computerSymbol: SymbolEnum): number {
    const emptyCells = board
      .map((cell, index) => (cell === null ? index : -1))
      .filter((index) => index !== -1);

    if (emptyCells.length === 0) {
      return -1;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomIndex];
  }
}

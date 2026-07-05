import { inject, Injectable } from '@angular/core';
import { COMPUTER_STRATEGY, ComputerStrategy } from './computer-strategy.interface';
import { SymbolEnum } from '../../enums/symbol.enum';

@Injectable({ providedIn: 'root' })
export class ComputerService {
  private readonly _strategy: ComputerStrategy = inject(COMPUTER_STRATEGY);

  makeMove(board: (SymbolEnum | null)[], boardSize: number, computerSymbol: SymbolEnum): number {
    return this._strategy.makeMove(board, boardSize, computerSymbol);
  }
}

import { InjectionToken } from '@angular/core';
import { SymbolEnum } from '../../enums/symbol.enum';

export interface ComputerStrategy {
  makeMove(board: (SymbolEnum | null)[], boardSize: number, computerSymbol: SymbolEnum): number;
}

export const COMPUTER_STRATEGY = new InjectionToken<ComputerStrategy>('ComputerStrategy');

import { SymbolEnum } from '../enums/symbol.enum';
import { checkVictory } from './victory-checker.util';

describe('VictoryChecker', () => {
  it('should return winning cells for a horizontal win', () => {
    const board = [SymbolEnum.X, SymbolEnum.X, SymbolEnum.X, null, null, null, null, null, null];
    const winningCells = checkVictory(board, 3, 0);
    expect(winningCells).toEqual([0, 1, 2]);
  });

  it('should return winning cells for a vertical win', () => {
    const board = [SymbolEnum.O, null, null, SymbolEnum.O, null, null, SymbolEnum.O, null, null];
    const winningCells = checkVictory(board, 3, 0);
    expect(winningCells).toEqual([0, 3, 6]);
  });

  it('should return winning cells for a diagonal win', () => {
    const board = [SymbolEnum.X, null, null, null, SymbolEnum.X, null, null, null, SymbolEnum.X];
    const winningCells = checkVictory(board, 3, 0);
    expect(winningCells).toEqual([0, 4, 8]);
  });

  it('should return winning cells for an anti-diagonal win', () => {
    const board = [null, null, SymbolEnum.O, null, SymbolEnum.O, null, SymbolEnum.O, null, null];
    const winningCells = checkVictory(board, 3, 2);
    expect(winningCells).toEqual([2, 4, 6]);
  });

  it('should return false for no win', () => {
    const board = [
      SymbolEnum.X,
      SymbolEnum.O,
      SymbolEnum.X,
      SymbolEnum.O,
      SymbolEnum.X,
      SymbolEnum.O,
      SymbolEnum.O,
      SymbolEnum.X,
      SymbolEnum.O,
    ];
    const winningCells = checkVictory(board, 3, 0);
    expect(winningCells).toBe(false);
  });
});

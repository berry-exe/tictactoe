import { SymbolEnum } from '../enums/symbol.enum';

export function checkVictory(
  board: (SymbolEnum | null)[],
  boardSize: number,
  lastMoveIndex: number,
): number[] | false {
  if (
    boardSize <= 0 ||
    board.length !== boardSize * boardSize ||
    lastMoveIndex < 0 ||
    lastMoveIndex >= board.length
  ) {
    return false;
  }

  const symbol = board[lastMoveIndex];
  if (!symbol) return false;

  const row = Math.floor(lastMoveIndex / boardSize);
  const col = lastMoveIndex % boardSize;
  if (isLineMatch(board, row * boardSize, 1, boardSize, symbol))
    return Array.from({ length: boardSize }, (_, i) => row * boardSize + i);

  if (isLineMatch(board, col, boardSize, boardSize, symbol))
    return Array.from({ length: boardSize }, (_, i) => col + i * boardSize);

  if (row === col && isLineMatch(board, 0, boardSize + 1, boardSize, symbol))
    return Array.from({ length: boardSize }, (_, i) => i * (boardSize + 1));

  if (
    row + col === boardSize - 1 &&
    isLineMatch(board, boardSize - 1, boardSize - 1, boardSize, symbol)
  ) {
    return Array.from({ length: boardSize }, (_, i) => (i + 1) * (boardSize - 1));
  }

  return false;
}

function isLineMatch(
  board: (SymbolEnum | null)[],
  start: number,
  step: number,
  count: number,
  symbol: SymbolEnum,
): boolean {
  for (let i = 0; i < count; i++) {
    if (board[start + i * step] !== symbol) return false;
  }
  return true;
}

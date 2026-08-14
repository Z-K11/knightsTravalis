export function knightMoves(start, end) {
  const startRow = start[0];
  const startCol = start[1];
  const endRow = end[0];
  const endCol = end[1];
  if (
    startRow > 7 ||
    startRow < 0 ||
    startCol > 7 ||
    startCol < 0 ||
    endRow > 7 ||
    endRow < 0 ||
    endCol > 7 ||
    endCol < 0
  )
    throw new Error('Input out of bounds');
}

// knightMoves([0,0],[3,3]);

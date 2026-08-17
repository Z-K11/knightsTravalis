export function knightMoves(start, end) {
  // all possible moves a knight can have
  const moveSet = [
    [2, 1],
    [-2, 1],
    [-2, -1],
    [2, -1],
    [1, 2],
    [-1, 2],
    [-1, -2],
    [1, -2],
  ];
  // stores each visited graph vertex
  const visited = new Set();
  // que that contains the last known position steps and the path so far taken by the knight
  const moves = [[start[0], start[1], 0, [start[0], start[1]]]];
  visited.add(`${start[0]},${start[1]}`);
  while (moves.length) {
    // creating copy of current position steps taken and path so far for every possible move
    let [r, c, steps, pathSoFar] = moves.shift();
    // if current position equal to destination return path taken along with the steps
    if (r == end[0] && c == end[1]) return [pathSoFar, steps];
    // exploring every possible route
    for (let [dx, dy] of moveSet) {
      // new position after making a move
      const nr = r + dx,
        nc = c + dy;
      if (
        nr >= 0 &&
        nr <= 7 &&
        nc >= 0 &&
        nc <= 7 &&
        !visited.has(`${nr},${nc}`)
      ) {
        visited.add(`${nr},${nc}`);
        let newPath = [...pathSoFar, [nr, nc]];
        moves.push([nr, nc, steps + 1, newPath]);
      }
    }
  }
}

// knightMoves([0,0],[3,3]);

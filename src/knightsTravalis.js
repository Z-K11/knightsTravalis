export function knightMoves(start, end) {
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
  const visited = new Set();
  const moves = [[start[0], start[1], 0, [start[0], start[1]]]];
  visited.add(`${start[0]},${start[1]}`);
  while (moves.length) {
    let [r, c, steps, pathSoFar] = moves.shift();
    if (r == end[0] && c == end[1]) return [pathSoFar, steps];
    for (let [dx, dy] of moveSet) {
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

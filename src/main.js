import { knightMoves } from './knightsTravalis.js';
let shortestPath = knightMoves([0, 0], [4, 2]);
console.log(
  `Shortest path is [${shortestPath[0]}] knight moved ${shortestPath[1]} steps`
);

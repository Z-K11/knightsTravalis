# Knights Travalis

### A bit of overview of the problem

Given enough turns, a knight on a standard 8x8 chess board can move from any square to any other square. Its basic move is two steps forward and one step to the side or one step forward and two steps to the side. It can face any direction. Each square on the board is a node (or vertex). A knight’s valid moves from any square represent the edges (or connections) between the vertices. Thus, the problem of finding the shortest path for the knight’s movement becomes a graph traversal problem. The goal is to traverse the graph (the chessboard) to find the shortest route between two nodes (the start and end positions).

## Graphs

```mermaid
graph TD
    A((A)) --> C((C))
    A((A)) --> B((B))
    B((B)) --> E((E))
```

The above diagram is a graph for now let's suppose it is a undirected. it contains:

1. Vertex (or vertices for plural).

2. Edge (or edges).

#### Vertex

In the above drawn graph we have 4 vertices.

- A.
- B.
- C.
- E.

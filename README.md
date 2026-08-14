# Knights Travalis

## A bit of overview of the problem

Given enough turns, a knight on a standard 8x8 chess board can move from any square to any other square. Its basic move is two steps forward and one step to the side or one step forward and two steps to the side. It can face any direction. Each square on the board is a node (or vertex). A knight’s valid moves from any square represent the edges (or connections) between the vertices. Thus, the problem of finding the shortest path for the knight’s movement becomes a graph traversal problem. The goal is to traverse the graph (the chessboard) to find the shortest route between two nodes (the start and end positions).

### Graphs

```mermaid
graph TD
    A((A)) --- C((C))
    A((A)) --- B((B))
    B((B)) --- C((C))
    B((B)) --- E((E))
```

The above diagram is a graph. For now, let's suppose it is an undirected graph. it contains:

1. Vertices (or vertex for singular).

2. Edges (or Edge).

3. Paths (or Path).

4. Cycles (or cycle).

5. Weights (or weight).

#### Vertex

In the above drawn graph we have 4 vertices.

- A.
- B.
- C.
- E.

So, Each node is called a vertex. Nodes may or may not have relations with each other and for a undirected graph the relations are both ways.

#### Edge

In the above drawn graph we have 3 edges. these are the edges between :

- A and B.
- A and C.
- B and E.

This tells us that **(A)** knows **(B)** and **(B)** knows **(A)**, **(A)** also knows **(C)** and **(C)** knows **(A)**, **(B)** also knows **(C)** and **(C)** knows **(B)** and finally **(B)** also knows **(E)** and **(E)** knows **(B)**. It is important to understand that if a node knows another node that node will also know the earlier node because the graph is undirected relationships go both ways.

An edge connecting vertices **(A)** and **(B)** is denoted by the pair (A,B). In an undirected graph an edge between two vertices is **Incident** on the two vertices and the vertices connect by an edge are said to be **adjacent** or **neighbors**. The number of edges incident on a vertex is called the degree of the vertex

#### Path

Now you know that **(A)** has a relationship with **(B)** and **(C)** but not **(E)**. So what do we do ? if we wanted to go from **(E)** to **(A)** ? If you guessed that **(B)** can help. Congratulations you guesed right wee can see that there E and A are both connected to B by edges and that is what we call a **Path** and in this case the path between A and E is also the **shortest path**. A path is defined as a connection between 2 vertices connect by n edges or in this case it is 2 vertices connected by 2 edges. Shortest path is one which has the least number of edges.

#### Cycle

When a path goes from a particular vertex back to itself. It is called a cycle for example in our graph a cycle froms from A-> B-> C->A

#### Weights

If we give a numerical value to an edge, that numerical value is called a weight and a graph which has weights is called a weighted graph. The above graph is not a weighted graph.

_This was just a brief intro to graphs for a detailed study visit_ [Khan Academy](https://www.khanacademy.org/computing/computer-science/algorithms/graph-representation/a/describing-graphs)

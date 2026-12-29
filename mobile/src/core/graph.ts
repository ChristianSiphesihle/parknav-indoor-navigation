export type Graph = Map<string, Map<string, number>>;
export type Route = { path: string[]; distance: number };

export function addEdge(graph: Graph, from: string, to: string, distance: number) {
  if (!Number.isFinite(distance) || distance <= 0) {
    throw new Error("Distance must be a positive number.");
  }
  if (!graph.has(from)) graph.set(from, new Map());
  if (!graph.has(to)) graph.set(to, new Map());
  graph.get(from)!.set(to, distance);
  graph.get(to)!.set(from, distance);
}

export function findShortestPath(graph: Graph, start: string, end: string): Route | null {
  if (!graph.has(start) || !graph.has(end)) return null;

  const distances = new Map<string, number>([[start, 0]]);
  const previous = new Map<string, string>();
  const unvisited = new Set(graph.keys());

  while (unvisited.size > 0) {
    // Pick the closest place we haven't finished with yet
    let current: string | null = null;
    let best = Infinity;
    for (const node of unvisited) {
      const distance = distances.get(node) ?? Infinity;
      if (distance < best) {
        current = node;
        best = distance;
      }
    }
    if (current === null || current === end) break;
    unvisited.delete(current);

    // See whether going through it gives a shorter way to its neighbours
    for (const [neighbour, length] of graph.get(current)!) {
      if (best + length < (distances.get(neighbour) ?? Infinity)) {
        distances.set(neighbour, best + length);
        previous.set(neighbour, current);
      }
    }
  }

  const distance = distances.get(end);
  if (distance === undefined) return null;

  // Walk backwards from the end to rebuild the route
  const path = [end];
  while (path[0] !== start) path.unshift(previous.get(path[0])!);
  return { path, distance };
}

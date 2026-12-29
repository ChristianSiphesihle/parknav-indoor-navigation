import { describe, expect, it } from "@jest/globals";

import { addEdge, findShortestPath, Graph } from "./graph";

function sampleGraph() {
  const graph: Graph = new Map();
  addEdge(graph, "car", "pillar", 10);
  addEdge(graph, "pillar", "lift", 5);
  addEdge(graph, "car", "ramp", 4);
  addEdge(graph, "ramp", "lift", 20);
  addEdge(graph, "shop", "exit", 1);
  return graph;
}

describe("findShortestPath", () => {
  it("returns the shortest route back to the car", () => {
    expect(findShortestPath(sampleGraph(), "lift", "car")).toEqual({
      path: ["lift", "pillar", "car"],
      distance: 15,
    });
  });

  it("returns null when no route is known", () => {
    expect(findShortestPath(sampleGraph(), "car", "exit")).toBeNull();
  });

  it("rejects a distance of zero", () => {
    expect(() => addEdge(new Map(), "a", "b", 0)).toThrow();
  });
});

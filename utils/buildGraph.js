function buildGraph(processedEdges) {
  const graph = {};
  const allNodes = new Set();
  const childNodes = new Set();

  for (const edge of processedEdges) {
    const { from, to } = edge;

    allNodes.add(from);
    allNodes.add(to);
    childNodes.add(to);

    if (!graph[from]) {
      graph[from] = [];
    }
    if (!graph[to]) {
      graph[to] = [];
    }

    graph[from].push(to);
  }

  return { graph, allNodes, childNodes };
}

module.exports = { buildGraph };

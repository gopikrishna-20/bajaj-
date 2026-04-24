function findComponents(graph, allNodes, childNodes) {
  const components = [];
  const visited = new Set();
  const undirectedGraph = {};

  for (const node of allNodes) {
    undirectedGraph[node] = [];
  }

  for (const from in graph) {
    for (const to of graph[from]) {
      undirectedGraph[from].push(to);
      undirectedGraph[to].push(from);
    }
  }

  for (const startNode of allNodes) {
    if (visited.has(startNode)) {
      continue;
    }

    const stack = [startNode];
    const componentNodes = new Set();

    while (stack.length > 0) {
      const node = stack.pop();
      if (visited.has(node)) {
        continue;
      }

      visited.add(node);
      componentNodes.add(node);

      const neighbors = undirectedGraph[node] || [];
      for (const next of neighbors) {
        if (!visited.has(next)) {
          stack.push(next);
        }
      }
    }

    let root = null;
    for (const node of componentNodes) {
      if (!childNodes.has(node)) {
        if (root === null || node < root) {
          root = node;
        }
      }
    }

    if (root === null) {
      for (const node of componentNodes) {
        if (root === null || node < root) {
          root = node;
        }
      }
    }

    components.push({ nodes: componentNodes, root });
  }

  return components;
}

module.exports = { findComponents };

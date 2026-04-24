function detectCycleInComponents(graph, components) {
  const result = [];

  for (const component of components) {
    const componentNodes = component.nodes;
    const visited = new Set();
    const recursionStack = new Set();
    let hasCycle = false;

    function dfs(node) {
      if (hasCycle) {
        return;
      }

      if (recursionStack.has(node)) {
        hasCycle = true;
        return;
      }

      if (visited.has(node)) {
        return;
      }

      visited.add(node);
      recursionStack.add(node);

      const neighbors = graph[node] || [];
      for (const next of neighbors) {
        if (!componentNodes.has(next)) {
          continue;
        }
        dfs(next);
        if (hasCycle) {
          return;
        }
      }

      recursionStack.delete(node);
    }

    for (const node of componentNodes) {
      if (hasCycle) {
        break;
      }
      if (!visited.has(node)) {
        dfs(node);
      }
    }

    result.push({
      nodes: component.nodes,
      root: component.root,
      hasCycle
    });
  }

  return result;
}

module.exports = { detectCycleInComponents };

function buildHierarchies(graph, components) {
  const hierarchies = [];

  for (const component of components) {
    const { root, nodes, hasCycle } = component;

    if (hasCycle) {
      hierarchies.push({
        root,
        tree: {},
        hasCycle: true
      });
      continue;
    }

    function buildTree(node) {
      const subtree = {};
      const children = graph[node] || [];

      for (const child of children) {
        if (!nodes.has(child)) {
          continue;
        }
        subtree[child] = buildTree(child);
      }

      return subtree;
    }

    hierarchies.push({
      root,
      tree: {
        [root]: buildTree(root)
      }
    });
  }

  return hierarchies;
}

module.exports = { buildHierarchies };

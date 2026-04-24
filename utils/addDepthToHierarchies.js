function addDepthToHierarchies(hierarchies) {
  function calculateDepth(nodeObject) {
    const children = Object.keys(nodeObject);

    if (children.length === 0) {
      return 1;
    }

    let maxChildDepth = 0;
    for (const child of children) {
      const childDepth = calculateDepth(nodeObject[child]);
      if (childDepth > maxChildDepth) {
        maxChildDepth = childDepth;
      }
    }

    return 1 + maxChildDepth;
  }

  const result = [];

  for (const hierarchy of hierarchies) {
    if (hierarchy.hasCycle) {
      result.push({
        root: hierarchy.root,
        tree: hierarchy.tree,
        hasCycle: true
      });
      continue;
    }

    const depth = calculateDepth(hierarchy.tree[hierarchy.root] || {});

    result.push({
      root: hierarchy.root,
      tree: hierarchy.tree,
      depth
    });
  }

  return result;
}

module.exports = { addDepthToHierarchies };

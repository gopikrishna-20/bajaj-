function resolveMultiParent(uniqueEdges) {
  const childToParent = new Map();
  const processedEdges = [];

  for (const edge of uniqueEdges) {
    // Child already assigned a parent; ignore later parent assignments.
    if (childToParent.has(edge.to)) {
      continue;
    }

    childToParent.set(edge.to, edge.from);
    processedEdges.push(edge); // Keep first valid edge in original order.
  }

  return { processedEdges };
}

module.exports = { resolveMultiParent };

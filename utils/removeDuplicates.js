function removeDuplicates(validEdges) {
  const seen = new Set();
  const duplicateSeen = new Set();
  const uniqueEdges = [];
  const duplicateEdges = [];

  for (const edge of validEdges) {
    const edgeKey = `${edge.from}->${edge.to}`;

    if (seen.has(edgeKey)) {
      if (!duplicateSeen.has(edgeKey)) {
        duplicateSeen.add(edgeKey);
        duplicateEdges.push(edgeKey);
      }
      continue;
    }

    seen.add(edgeKey);
    uniqueEdges.push(edge);
  }

  return { uniqueEdges, duplicateEdges };
}

module.exports = { removeDuplicates };

function buildFinalResponse(
  hierarchies,
  invalidEntries,
  duplicateEdges,
  userDetails
) {
  let totalTrees = 0;
  let totalCycles = 0;
  let largestTreeRoot = "";
  let maxDepth = -1;

  for (const item of hierarchies) {
    if (item.hasCycle) {
      totalCycles += 1;
      continue;
    }

    totalTrees += 1;
    const depth = item.depth || 0;

    if (
      depth > maxDepth ||
      (depth === maxDepth && (largestTreeRoot === "" || item.root < largestTreeRoot))
    ) {
      maxDepth = depth;
      largestTreeRoot = item.root;
    }
  }

  return {
    user_id: userDetails.user_id,
    email_id: userDetails.email_id,
    college_roll_number: userDetails.college_roll_number,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot
    }
  };
}

module.exports = { buildFinalResponse };

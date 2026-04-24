const express = require("express");
const { validateAndParseInput } = require("../utils/validateAndParseInput");
const { removeDuplicates } = require("../utils/removeDuplicates");
const { resolveMultiParent } = require("../utils/resolveMultiParent");
const { buildGraph } = require("../utils/buildGraph");
const { findComponents } = require("../utils/findComponents");
const { detectCycleInComponents } = require("../utils/detectCycleInComponents");
const { buildHierarchies } = require("../utils/buildHierarchies");
const { addDepthToHierarchies } = require("../utils/addDepthToHierarchies");
const { buildFinalResponse } = require("../utils/buildFinalResponse");

const router = express.Router();

router.post("/bfhl", (req, res) => {
  const parsed = validateAndParseInput(req.body);

  if (!parsed.ok) {
    return res.status(400).json({
      is_success: false,
      message: parsed.message
    });
  }

  const { uniqueEdges, duplicateEdges } = removeDuplicates(parsed.validEdges);
  const { processedEdges } = resolveMultiParent(uniqueEdges);
  const { graph, allNodes, childNodes } = buildGraph(processedEdges);
  const components = findComponents(graph, allNodes, childNodes);
  const componentsWithCycle = detectCycleInComponents(graph, components);
  const hierarchies = buildHierarchies(graph, componentsWithCycle);
  const hierarchiesWithDepth = addDepthToHierarchies(hierarchies);
  const userDetails = {
    user_id: req.body.user_id,
    email_id: req.body.email_id,
    college_roll_number: req.body.college_roll_number
  };
  const finalResponse = buildFinalResponse(
    hierarchiesWithDepth,
    parsed.invalidEntries,
    duplicateEdges,
    userDetails
  );

  return res.status(200).json(finalResponse);
});

module.exports = router;

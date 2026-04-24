function validateAndParseInput(body) {
  const validEdges = [];
  const invalidEntries = [];

  if (!body || typeof body !== "object") {
    return {
      ok: false,
      message: "Request body is missing or invalid.",
      validEdges,
      invalidEntries
    };
  }

  if (!Array.isArray(body.data)) {
    return {
      ok: false,
      message: "'data' must be an array.",
      validEdges,
      invalidEntries
    };
  }

  if (body.data.length > 50) {
    return {
      ok: false,
      message: "'data' must contain at most 50 entries.",
      validEdges,
      invalidEntries
    };
  }

  const edgeRegex = /^[A-Z]->[A-Z]$/;

  for (const entry of body.data) {
    if (typeof entry !== "string") {
      invalidEntries.push(String(entry));
      continue;
    }

    const trimmed = entry.trim();

    if (trimmed.length === 0) {
      invalidEntries.push(entry);
      continue;
    }

    if (!edgeRegex.test(trimmed)) {
      invalidEntries.push(entry);
      continue;
    }

    const [from, to] = trimmed.split("->");

    if (from === to) {
      invalidEntries.push(entry);
      continue;
    }

    validEdges.push({ from, to });
  }

  return {
    ok: true,
    message: "Input validated and parsed successfully.",
    validEdges,
    invalidEntries
  };
}

module.exports = { validateAndParseInput };

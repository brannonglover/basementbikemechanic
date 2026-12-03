// Runs a Netlify-style handler ({ httpMethod, headers, body, queryStringParameters })
// as a Vercel serverless function, so the same logic works on both hosts.
// Files starting with "_" in /api are not deployed as their own routes.
module.exports = function toVercel(handler) {
  return async (req, res) => {
    let body = req.body;
    if (body !== undefined && body !== null && typeof body !== "string") {
      body = Buffer.isBuffer(body) ? body.toString("utf8") : JSON.stringify(body);
    }

    const queryStringParameters = {};
    for (const [key, value] of Object.entries(req.query || {})) {
      queryStringParameters[key] = Array.isArray(value) ? value[value.length - 1] : value;
    }

    const result = await handler({
      httpMethod: req.method,
      headers: req.headers || {},
      body: body || "",
      queryStringParameters,
    });

    for (const [name, value] of Object.entries(result.headers || {})) {
      res.setHeader(name, value);
    }
    res.statusCode = result.statusCode || 200;
    if (result.body) {
      res.setHeader("Content-Type", "application/json");
    }
    res.end(result.body || "");
  };
};

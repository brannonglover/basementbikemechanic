const toVercel = require("./_netlifyAdapter");
const { handler } = require("../netlify/functions/bikes");

module.exports = toVercel(handler);

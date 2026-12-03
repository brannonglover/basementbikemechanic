const toVercel = require("./_netlifyAdapter");
const { handler } = require("../netlify/functions/admin-auth");

module.exports = toVercel(handler);

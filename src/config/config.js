const development = require("./environments/development.json");
const staging = require("./environments/staging.json");

const targetEnv = process.env.TARGET_ENV || "development";

const environments = {
  development,
  staging,
};

module.exports = environments[targetEnv];

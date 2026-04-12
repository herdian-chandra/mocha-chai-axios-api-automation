const axios = require("axios");
const config = require("../config/config");

const apiClient = axios.create({
  baseURL: config.baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

module.exports = apiClient;

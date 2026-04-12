const axios = require("axios");
const config = require("../config/config");

async function getAuthToken() {
  const response = await axios.post(`${config.baseURL}/auth`, {
    username: config.username,
    password: config.password,
  });

  return response.data.token;
}

module.exports = {
  getAuthToken,
};

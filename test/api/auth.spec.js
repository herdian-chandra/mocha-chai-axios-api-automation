const axios = require("axios");
const { expect } = require("chai");
const config = require("../../src/config/config");

describe("Auth API", function () {
  it("[TC-API-AUTH-001] should create token with valid credentials", async function () {
    const response = await axios.post(`${config.baseURL}/auth`, {
      username: config.username,
      password: config.password,
    });

    expect(response.status).to.equal(200);
    expect(response.data).to.have.property("token");
    expect(response.data.token).to.be.a("string");
  });
});

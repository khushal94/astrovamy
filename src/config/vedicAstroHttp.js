const axios = require("axios");

const httpClient = axios.create({
  baseURL: "https://api.vedicastroapi.com/v3-json",
  timeout: 10000
});

module.exports = httpClient;


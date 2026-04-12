const { expect } = require("chai");
const axios = require("axios");
const config = require("../../src/config/config");
const {
  createBooking,
  deleteBooking,
} = require("../../src/clients/booking.client");
const { generateBookingPayload } = require("../../src/helpers/data.helper");
const { getAuthToken } = require("../../src/helpers/auth.helper");

describe("Delete Booking API", function () {
  it("[TC-API-BOOKING-004] should delete booking successfully", async function () {
    const payload = generateBookingPayload();
    const createResponse = await createBooking(payload);
    const bookingId = createResponse.data.bookingid;

    const token = await getAuthToken();

    const deleteResponse = await deleteBooking(bookingId, token);
    expect(deleteResponse.status).to.equal(201);

    try {
      await axios.get(`${config.baseURL}/booking/${bookingId}`);
    } catch (error) {
      expect(error.response.status).to.equal(404);
    }
  });
});

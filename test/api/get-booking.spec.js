const { expect } = require("chai");
const {
  createBooking,
  getBookingById,
} = require("../../src/clients/booking.client");
const { generateBookingPayload } = require("../../src/helpers/data.helper");

describe("Get Booking API", function () {
  it("[TC-API-BOOKING-002] should get booking by id successfully", async function () {
    const payload = generateBookingPayload();
    const createResponse = await createBooking(payload);
    const bookingId = createResponse.data.bookingid;

    const response = await getBookingById(bookingId);

    expect(response.status).to.equal(200);
    expect(response.data.firstname).to.equal(payload.firstname);
    expect(response.data.lastname).to.equal(payload.lastname);
  });
});

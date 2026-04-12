const { expect } = require("chai");
const { createBooking } = require("../../src/clients/booking.client");
const { generateBookingPayload } = require("../../src/helpers/data.helper");

describe("Create Booking API", function () {
  it("[TC-API-BOOKING-001] should create booking with valid payload", async function () {
    const payload = generateBookingPayload();
    const response = await createBooking(payload);

    expect(response.status).to.equal(200);
    expect(response.data).to.have.property("bookingid");
    expect(response.data).to.have.property("booking");
    expect(response.data.booking.firstname).to.equal(payload.firstname);
    expect(response.data.booking.lastname).to.equal(payload.lastname);
  });
});

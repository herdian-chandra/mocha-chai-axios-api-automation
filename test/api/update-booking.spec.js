const { expect } = require("chai");
const {
  createBooking,
  updateBooking,
} = require("../../src/clients/booking.client");
const { generateBookingPayload } = require("../../src/helpers/data.helper");
const { getAuthToken } = require("../../src/helpers/auth.helper");

describe("Update Booking API", function () {
  it("[TC-API-BOOKING-003] should update booking successfully", async function () {
    const initialPayload = generateBookingPayload();
    const createResponse = await createBooking(initialPayload);
    const bookingId = createResponse.data.bookingid;

    const token = await getAuthToken();

    const updatedPayload = {
      ...initialPayload,
      firstname: "UpdatedName",
      lastname: "UpdatedLastName",
    };

    const response = await updateBooking(bookingId, updatedPayload, token);

    expect(response.status).to.equal(200);
    expect(response.data.firstname).to.equal("UpdatedName");
    expect(response.data.lastname).to.equal("UpdatedLastName");
  });
});

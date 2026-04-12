function generateBookingPayload() {
  const randomNumber = Math.floor(Math.random() * 10000);

  return {
    firstname: `Auto${randomNumber}`,
    lastname: `Tester${randomNumber}`,
    totalprice: 100 + randomNumber,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-10-10",
      checkout: "2026-10-12",
    },
    additionalneeds: "Breakfast",
  };
}

module.exports = {
  generateBookingPayload,
};

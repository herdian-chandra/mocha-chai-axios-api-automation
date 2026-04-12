const apiClient = require("./api.client");

async function createBooking(payload) {
  return apiClient.post("/booking", payload);
}

async function getBookingById(bookingId) {
  return apiClient.get(`/booking/${bookingId}`);
}

async function updateBooking(bookingId, payload, token) {
  return apiClient.put(`/booking/${bookingId}`, payload, {
    headers: {
      Cookie: `token=${token}`,
    },
  });
}

async function deleteBooking(bookingId, token) {
  return apiClient.delete(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`,
    },
  });
}

module.exports = {
  createBooking,
  getBookingById,
  updateBooking,
  deleteBooking,
};

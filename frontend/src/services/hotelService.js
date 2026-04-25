import api from './api';

/** Authentication API calls */
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

/** Hotel API calls */
export const hotelService = {
  getAll: (page = 0, size = 10) => api.get(`/hotels?page=${page}&size=${size}`),
  search: (location) => api.get(`/hotels/search?location=${location}`),
  getById: (id) => api.get(`/hotels/${id}`),
};

/** Room API calls */
export const roomService = {
  getByHotel: (hotelId) => api.get(`/rooms/${hotelId}`),
};

/** Booking API calls */
export const bookingService = {
  create: (data) => api.post('/bookings', data),
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  cancel: (bookingId) => api.put(`/bookings/${bookingId}/cancel`),
};

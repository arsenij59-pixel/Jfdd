import { storage } from './utils.js';

const KEY = 'meridian_bookings';

export function getBookings(userId) {
  return storage.get(KEY, [])
    .filter(b => b.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createBooking({ userId, tour }) {
  const all = storage.get(KEY, []);
  const booking = {
    id: 'b_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    userId,
    tourId: tour.id,
    tourTitle: tour.title,
    country: tour.country,
    price: tour.price,
    dates: tour.dates,
    days: tour.days,
    image: tour.image,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  all.push(booking);
  storage.set(KEY, all);
  return booking;
}

export function cancelBooking(bookingId) {
  const all = storage.get(KEY, []);
  const idx = all.findIndex(b => b.id === bookingId);
  if (idx === -1) return false;
  all[idx].status = 'cancelled';
  storage.set(KEY, all);
  return true;
}

import Booking from '../models/Booking.js';
import Listing from '../models/Listing.js';

export async function createBooking(req, res) {
  const { listingId, requestedDate, message } = req.body;
  const listing = await Listing.findById(listingId);
  if (!listing || listing.type !== 'service' || !listing.available) return res.status(404).json({ message: 'Service is unavailable.' });
  const booking = await Booking.create({ customer: req.user._id, seller: listing.owner, listing: listing._id, requestedDate, message });
  res.status(201).json({ booking });
}
export async function myBookings(req, res) {
  const filter = req.user.role === 'seller' ? { seller: req.user._id } : { customer: req.user._id };
  const bookings = await Booking.find(filter).populate('customer seller listing').sort({ createdAt: -1 });
  res.json({ bookings });
}
export async function updateBooking(req, res) {
  const booking = await Booking.findOne({ _id: req.params.id, seller: req.user._id });
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (!['accepted','rescheduled','confirmed','completed','cancelled'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid booking status.' });
  booking.status = req.body.status;
  await booking.save();
  res.json({ booking });
}

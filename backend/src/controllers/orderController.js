import Order from '../models/Order.js';
import Listing from '../models/Listing.js';

export async function createOrder(req, res) {
  const { listingId, quantity = 1, note, fulfilment = 'pickup' } = req.body;
  const listing = await Listing.findById(listingId);
  if (!listing || listing.type !== 'product' || !listing.available) return res.status(404).json({ message: 'Product is unavailable.' });
  if (String(listing.owner) === String(req.user._id)) return res.status(400).json({ message: 'You cannot order your own listing.' });
  if (!Number.isInteger(Number(quantity)) || quantity < 1 || quantity > listing.quantity) return res.status(400).json({ message: 'Requested quantity is unavailable.' });
  const order = await Order.create({ customer: req.user._id, seller: listing.owner, listing: listing._id, quantity, total: listing.price * quantity, note, fulfilment });
  res.status(201).json({ order });
}
export async function myOrders(req, res) {
  const filter = req.user.role === 'seller' ? { seller: req.user._id } : { customer: req.user._id };
  const orders = await Order.find(filter).populate('customer seller listing').sort({ createdAt: -1 });
  res.json({ orders });
}
export async function updateOrder(req, res) {
  const order = await Order.findOne({ _id: req.params.id, seller: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  const allowed = ['accepted','rejected','processing','ready','completed'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  order.status = req.body.status;
  await order.save();
  res.json({ order });
}

import User from '../models/User.js';
import Listing from '../models/Listing.js';
import Order from '../models/Order.js';
export async function overview(_req, res) {
  const [users, sellers, listings, orders] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: 'seller' }), Listing.countDocuments(), Order.countDocuments()
  ]);
  res.json({ stats: { users, sellers, listings, orders } });
}
export async function users(_req, res) {
  const data = await User.find().select('-password').sort({ createdAt: -1 }).limit(200);
  res.json({ users: data });
}
export async function verifySeller(req, res) {
  const user = await User.findOneAndUpdate({ _id: req.params.id, role: 'seller' }, { isVerifiedSeller: Boolean(req.body.verified) }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'Seller not found.' });
  res.json({ user });
}

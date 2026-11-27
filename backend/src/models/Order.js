import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  quantity: { type: Number, default: 1, min: 1 },
  total: { type: Number, required: true },
  note: { type: String, maxlength: 1000 },
  fulfilment: { type: String, enum: ['pickup', 'delivery'], default: 'pickup' },
  status: { type: String, enum: ['pending','accepted','rejected','processing','ready','completed','cancelled'], default: 'pending' }
}, { timestamps: true });
export default mongoose.model('Order', orderSchema);

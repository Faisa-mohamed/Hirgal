import mongoose from 'mongoose';
const listingSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['product', 'service'], required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true },
  description: { type: String, required: true, maxlength: 3000 },
  price: { type: Number, required: true, min: 0 },
  priceType: { type: String, enum: ['fixed', 'starting'], default: 'fixed' },
  quantity: { type: Number, default: 1, min: 0 },
  images: [{ type: String }],
  area: { type: String, default: 'Dadaab' },
  available: { type: Boolean, default: true },
  customRequests: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('Listing', listingSchema);

import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, lowercase: true, trim: true, sparse: true, unique: true },
  phone: { type: String, required: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'seller', 'admin'], default: 'customer' },
  area: { type: String, default: 'Dadaab' },
  isVerifiedSeller: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('User', userSchema);

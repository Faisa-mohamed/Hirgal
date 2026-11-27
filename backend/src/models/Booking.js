import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  requestedDate: { type: Date },
  message: { type: String, maxlength: 1200 },
  status: { type: String, enum: ['requested','accepted','rescheduled','confirmed','completed','cancelled'], default: 'requested' }
}, { timestamps: true });
export default mongoose.model('Booking', bookingSchema);

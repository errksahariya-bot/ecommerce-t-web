import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  sizes: { type: [String], default: [] },
  colors: { type: [String], default: [] },
  images: { type: [String], required: true },
  countInStock: { type: Number, required: true, default: 0 },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
  orderItems: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      name: String,
      qty: Number,
      image: String,
      price: Number,
    },
  ],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  shippingAddress: {
    address: String,
    city: String,
    postalCode: String,
    country: String,
  },
  paymentMethod: String,
  itemsPrice: Number,
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  isPaid: { type: Boolean, default: false },
  paidAt: Date,
  isDelivered: { type: Boolean, default: false },
  deliveredAt: Date,
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);

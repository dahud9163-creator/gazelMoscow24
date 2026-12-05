// Модель заказа для MongoDB (если будет использоваться)
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true,
    required: true
  },
  clientName: {
    type: String,
    required: true
  },
  clientPhone: {
    type: String,
    required: true
  },
  fromAddress: {
    type: String,
    required: true
  },
  toAddress: {
    type: String,
    required: true
  },
  weight: {
    type: Number,
    default: 0
  },
  volume: {
    type: Number,
    default: 0
  },
  description: String,
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['created', 'confirmed', 'in_progress', 'delivered', 'cancelled'],
    default: 'created'
  },
  driverId: String,
  vehicleId: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', orderSchema);

const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema({
  product:   { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:      { type: String, required: true },
  icon:      { type: String, default: '👕' },
  price:     { type: Number, required: true },
  qty:       { type: Number, required: true, min: 1 },
  size:      { type: String, default: '' },
  color:     { type: String, default: '' },
})

const shippingSchema = new mongoose.Schema({
  fullName:  { type: String, required: true },
  phone:     { type: String, required: true },
  street:    { type: String, required: true },
  city:      { type: String, required: true },
  state:     { type: String, required: true },
  pincode:   { type: String, required: true },
})

const paymentSchema = new mongoose.Schema({
  method:      { type: String, enum: ['COD', 'UPI', 'Card', 'NetBanking', 'Wallet'], default: 'COD' },
  status:      { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  transactionId: { type: String, default: '' },
  paidAt:      { type: Date },
})

const orderSchema = new mongoose.Schema(
  {
    user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderNumber:   { type: String, unique: true },
    items:         [orderItemSchema],
    shippingAddress: shippingSchema,
    payment:       paymentSchema,
    itemsPrice:    { type: Number, required: true, default: 0 },
    shippingPrice: { type: Number, required: true, default: 0 },
    taxPrice:      { type: Number, required: true, default: 0 },
    totalPrice:    { type: Number, required: true, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
      default: 'pending',
    },
    trackingNumber:  { type: String, default: '' },
    deliveredAt:     { type: Date },
    cancelledAt:     { type: Date },
    cancellationReason: { type: String, default: '' },
    notes:           { type: String, default: '' },
  },
  { timestamps: true }
)

// Auto-generate order number before save
orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments()
    this.orderNumber = `SKY${String(count + 1).padStart(6, '0')}`
  }
  next()
})

// Index for user queries and status filtering
orderSchema.index({ user: 1, createdAt: -1 })
orderSchema.index({ status: 1 })
orderSchema.index({ orderNumber: 1 })

module.exports = mongoose.model('Order', orderSchema)

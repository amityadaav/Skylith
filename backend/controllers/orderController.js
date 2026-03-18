const asyncHandler = require('express-async-handler')
const Order   = require('../models/Order')
const Product = require('../models/Product')

// ── @route   POST /api/orders ─────────────────────────────
// ── @access  Private ─────────────────────────────────────
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, payment, notes } = req.body

  if (!items || items.length === 0) {
    res.status(400)
    throw new Error('No order items provided')
  }

  // Validate stock & build enriched items
  const enrichedItems = []
  for (const item of items) {
    const product = await Product.findById(item.product)
    if (!product || !product.isActive) {
      res.status(404)
      throw new Error(`Product "${item.name || item.product}" not found`)
    }
    if (product.stock < item.qty) {
      res.status(400)
      throw new Error(`Insufficient stock for "${product.name}" (available: ${product.stock})`)
    }
    enrichedItems.push({
      product: product._id,
      name:    product.name,
      icon:    product.icon,
      price:   product.price,
      qty:     item.qty,
      size:    item.size  || '',
      color:   item.color || '',
    })
  }

  // Calculate prices
  const itemsPrice    = enrichedItems.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shippingPrice = itemsPrice >= 999 ? 0 : 99
  const taxPrice      = Math.round(itemsPrice * 0.05) // 5% GST
  const totalPrice    = itemsPrice + shippingPrice + taxPrice

  const order = await Order.create({
    user: req.user._id,
    items: enrichedItems,
    shippingAddress,
    payment: { method: payment?.method || 'COD' },
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    notes: notes || '',
  })

  // Decrement stock
  for (const item of enrichedItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.qty, sold: item.qty },
    })
  }

  res.status(201).json({ success: true, message: 'Order placed successfully', data: order })
})

// ── @route   GET /api/orders/my ───────────────────────────
// ── @access  Private ─────────────────────────────────────
const getMyOrders = asyncHandler(async (req, res) => {
  const page  = Math.max(1, parseInt(req.query.page) || 1)
  const limit = Math.min(20, parseInt(req.query.limit) || 10)
  const skip  = (page - 1) * limit

  const [orders, total] = await Promise.all([
    Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('items.product', 'name icon'),
    Order.countDocuments({ user: req.user._id }),
  ])

  res.json({
    success: true,
    data: orders,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
})

// ── @route   GET /api/orders/:id ──────────────────────────
// ── @access  Private ─────────────────────────────────────
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email phone')
    .populate('items.product', 'name icon slug')

  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  // Allow owner or admin
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403)
    throw new Error('Not authorized to view this order')
  }

  res.json({ success: true, data: order })
})

// ── @route   PUT /api/orders/:id/cancel ───────────────────
// ── @access  Private ─────────────────────────────────────
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403)
    throw new Error('Not authorized')
  }

  const cancellable = ['pending', 'confirmed']
  if (!cancellable.includes(order.status)) {
    res.status(400)
    throw new Error(`Order cannot be cancelled at "${order.status}" stage`)
  }

  order.status              = 'cancelled'
  order.cancelledAt         = new Date()
  order.cancellationReason  = req.body.reason || 'Cancelled by user'
  await order.save()

  // Restore stock
  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: item.qty, sold: -item.qty },
    })
  }

  res.json({ success: true, message: 'Order cancelled', data: order })
})

// ── @route   GET /api/orders (admin) ─────────────────────
// ── @access  Admin ───────────────────────────────────────
const getAllOrders = asyncHandler(async (req, res) => {
  const page   = Math.max(1, parseInt(req.query.page) || 1)
  const limit  = Math.min(50, parseInt(req.query.limit) || 20)
  const skip   = (page - 1) * limit
  const filter = {}

  if (req.query.status) filter.status = req.query.status

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('user', 'name email'),
    Order.countDocuments(filter),
  ])

  res.json({
    success: true,
    data: orders,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
})

// ── @route   PUT /api/orders/:id/status (admin) ───────────
// ── @access  Admin ───────────────────────────────────────
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, trackingNumber } = req.body
  const order = await Order.findById(req.params.id)

  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  order.status = status
  if (trackingNumber) order.trackingNumber = trackingNumber
  if (status === 'delivered') order.deliveredAt = new Date()
  if (status === 'paid') {
    order.payment.status = 'paid'
    order.payment.paidAt = new Date()
  }

  await order.save()
  res.json({ success: true, message: 'Order status updated', data: order })
})

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
}

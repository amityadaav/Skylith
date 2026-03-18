const asyncHandler = require('express-async-handler')
const User    = require('../models/User')
const Product = require('../models/Product')

// ── @route   GET /api/users/profile ──────────────────────
// ── @access  Private ─────────────────────────────────────
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist', 'name price icon badge')
  res.json({ success: true, data: user })
})

// ── @route   PUT /api/users/profile ──────────────────────
// ── @access  Private ─────────────────────────────────────
const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'avatar', 'address']
  const updates = {}
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field]
  })

  // Prevent email/role change through this route
  delete updates.email
  delete updates.role
  delete updates.password

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  })

  res.json({ success: true, message: 'Profile updated', data: user })
})

// ── @route   POST /api/users/wishlist/:productId ──────────
// ── @access  Private ─────────────────────────────────────
const toggleWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId)
  if (!product || !product.isActive) {
    res.status(404)
    throw new Error('Product not found')
  }

  const user     = await User.findById(req.user._id)
  const idx      = user.wishlist.indexOf(req.params.productId)
  let   action

  if (idx === -1) {
    user.wishlist.push(req.params.productId)
    action = 'added'
  } else {
    user.wishlist.splice(idx, 1)
    action = 'removed'
  }

  await user.save()

  res.json({
    success: true,
    message: `Product ${action} ${action === 'added' ? 'to' : 'from'} wishlist`,
    data: { action, wishlistCount: user.wishlist.length },
  })
})

// ── @route   GET /api/users/wishlist ─────────────────────
// ── @access  Private ─────────────────────────────────────
const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate(
    'wishlist',
    'name price originalPrice icon badge badgeType brand rating numReviews'
  )
  res.json({ success: true, data: user.wishlist })
})

// ─────────────────────────────────────────────────────────
// ADMIN ROUTES
// ─────────────────────────────────────────────────────────

// ── @route   GET /api/users (admin) ──────────────────────
const getAllUsers = asyncHandler(async (req, res) => {
  const page  = Math.max(1, parseInt(req.query.page) || 1)
  const limit = Math.min(50, parseInt(req.query.limit) || 20)
  const skip  = (page - 1) * limit

  const filter = {}
  if (req.query.role)     filter.role     = req.query.role
  if (req.query.isActive) filter.isActive = req.query.isActive === 'true'

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ])

  res.json({
    success: true,
    data: users,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
})

// ── @route   GET /api/users/:id (admin) ──────────────────
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password')
  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }
  res.json({ success: true, data: user })
})

// ── @route   PUT /api/users/:id (admin) ──────────────────
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role, isActive: req.body.isActive },
    { new: true, runValidators: true }
  )
  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }
  res.json({ success: true, message: 'User updated', data: user })
})

// ── @route   DELETE /api/users/:id (admin) ───────────────
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }
  if (user.role === 'admin') {
    res.status(400)
    throw new Error('Cannot delete an admin account')
  }
  // Soft delete
  user.isActive = false
  await user.save()
  res.json({ success: true, message: 'User deactivated' })
})

module.exports = {
  getProfile,
  updateProfile,
  toggleWishlist,
  getWishlist,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
}

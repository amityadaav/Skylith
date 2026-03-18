const asyncHandler = require('express-async-handler')
const Product = require('../models/Product')

// ── Helper: build filter query ────────────────────────────
const buildQuery = (queryParams) => {
  const { category, minPrice, maxPrice, badge, search, isFeatured } = queryParams
  const filter = { isActive: true }

  if (category)    filter.category   = category
  if (badge)       filter.badge      = badge
  if (isFeatured)  filter.isFeatured = isFeatured === 'true'
  if (minPrice || maxPrice) {
    filter.price = {}
    if (minPrice) filter.price.$gte = Number(minPrice)
    if (maxPrice) filter.price.$lte = Number(maxPrice)
  }
  if (search) filter.$text = { $search: search }

  return filter
}

// ── @route   GET /api/products ────────────────────────────
// ── @access  Public ──────────────────────────────────────
const getProducts = asyncHandler(async (req, res) => {
  const page     = Math.max(1, parseInt(req.query.page)  || 1)
  const limit    = Math.min(50, parseInt(req.query.limit) || 12)
  const skip     = (page - 1) * limit
  const sortBy   = req.query.sortBy || 'createdAt'
  const sortDir  = req.query.sortDir === 'asc' ? 1 : -1
  const filter   = buildQuery(req.query)

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug icon')
      .sort({ [sortBy]: sortDir })
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ])

  res.json({
    success: true,
    data: products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  })
})

// ── @route   GET /api/products/featured ──────────────────
// ── @access  Public ──────────────────────────────────────
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true })
    .populate('category', 'name slug')
    .limit(8)
    .lean()
  res.json({ success: true, data: products })
})

// ── @route   GET /api/products/:id ───────────────────────
// ── @access  Public ──────────────────────────────────────
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name slug icon')
    .populate('reviews.user', 'name avatar')

  if (!product || !product.isActive) {
    res.status(404)
    throw new Error('Product not found')
  }
  res.json({ success: true, data: product })
})

// ── @route   GET /api/products/slug/:slug ─────────────────
// ── @access  Public ──────────────────────────────────────
const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name slug icon')
    .populate('reviews.user', 'name avatar')

  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }
  res.json({ success: true, data: product })
})

// ── @route   POST /api/products ───────────────────────────
// ── @access  Admin ───────────────────────────────────────
const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body)
  res.status(201).json({ success: true, message: 'Product created', data: product })
})

// ── @route   PUT /api/products/:id ───────────────────────
// ── @access  Admin ───────────────────────────────────────
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }
  res.json({ success: true, message: 'Product updated', data: product })
})

// ── @route   DELETE /api/products/:id ────────────────────
// ── @access  Admin ───────────────────────────────────────
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }
  // Soft delete
  product.isActive = false
  await product.save()
  res.json({ success: true, message: 'Product removed' })
})

// ── @route   POST /api/products/:id/reviews ──────────────
// ── @access  Private ─────────────────────────────────────
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body
  const product = await Product.findById(req.params.id)

  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  )
  if (alreadyReviewed) {
    res.status(409)
    throw new Error('You have already reviewed this product')
  }

  product.reviews.push({
    user:    req.user._id,
    name:    req.user.name,
    rating:  Number(rating),
    comment,
  })
  product.calcRating()
  await product.save()

  res.status(201).json({ success: true, message: 'Review added', data: product.reviews })
})

// ── @route   DELETE /api/products/:id/reviews/:reviewId ──
// ── @access  Private ─────────────────────────────────────
const deleteReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  const review = product.reviews.id(req.params.reviewId)
  if (!review) {
    res.status(404)
    throw new Error('Review not found')
  }

  const isOwner = review.user.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) {
    res.status(403)
    throw new Error('Not authorized to delete this review')
  }

  review.deleteOne()
  product.calcRating()
  await product.save()

  res.json({ success: true, message: 'Review deleted' })
})

module.exports = {
  getProducts,
  getFeaturedProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  deleteReview,
}

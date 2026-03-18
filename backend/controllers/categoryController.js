const asyncHandler = require('express-async-handler')
const Category = require('../models/Category')
const Product  = require('../models/Product')

// ── @route   GET /api/categories ─────────────────────────
// ── @access  Public ──────────────────────────────────────
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true })
    .sort({ sortOrder: 1, name: 1 })
    .populate('productCount')
    .lean({ virtuals: true })

  res.json({ success: true, data: categories })
})

// ── @route   GET /api/categories/:id ─────────────────────
// ── @access  Public ──────────────────────────────────────
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (!category || !category.isActive) {
    res.status(404)
    throw new Error('Category not found')
  }
  res.json({ success: true, data: category })
})

// ── @route   GET /api/categories/slug/:slug ───────────────
// ── @access  Public ──────────────────────────────────────
const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug, isActive: true })
  if (!category) {
    res.status(404)
    throw new Error('Category not found')
  }

  // Get products for this category
  const products = await Product.find({ category: category._id, isActive: true })
    .sort({ createdAt: -1 })
    .limit(12)
    .lean()

  res.json({ success: true, data: { category, products } })
})

// ── @route   POST /api/categories ────────────────────────
// ── @access  Admin ───────────────────────────────────────
const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body)
  res.status(201).json({ success: true, message: 'Category created', data: category })
})

// ── @route   PUT /api/categories/:id ─────────────────────
// ── @access  Admin ───────────────────────────────────────
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
  if (!category) {
    res.status(404)
    throw new Error('Category not found')
  }
  res.json({ success: true, message: 'Category updated', data: category })
})

// ── @route   DELETE /api/categories/:id ──────────────────
// ── @access  Admin ───────────────────────────────────────
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (!category) {
    res.status(404)
    throw new Error('Category not found')
  }

  const productCount = await Product.countDocuments({ category: category._id })
  if (productCount > 0) {
    res.status(400)
    throw new Error(`Cannot delete: ${productCount} product(s) linked to this category`)
  }

  await category.deleteOne()
  res.json({ success: true, message: 'Category deleted' })
})

module.exports = {
  getCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
}

const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
)

const productSchema = new mongoose.Schema(
  {
    name:        { type: String, required: [true, 'Product name is required'], trim: true },
    slug:        { type: String, unique: true, lowercase: true },
    brand:       { type: String, required: [true, 'Brand is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'] },
    category:    { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    price:       { type: Number, required: [true, 'Price is required'], min: 0 },
    originalPrice: { type: Number, default: null },
    images:      [{ type: String }],
    icon:        { type: String, default: '👕' },
    badge:       { type: String, enum: ['Sale', 'New', 'Hot', null], default: null },
    badgeType:   { type: String, enum: ['sale', 'new', 'hot', null], default: null },
    sizes:       [{ type: String }],
    colors:      [{ type: String }],
    stock:       { type: Number, required: true, default: 0, min: 0 },
    sold:        { type: Number, default: 0 },
    reviews:     [reviewSchema],
    rating:      { type: Number, default: 0 },
    numReviews:  { type: Number, default: 0 },
    isFeatured:  { type: Boolean, default: false },
    isActive:    { type: Boolean, default: true },
    tags:        [{ type: String }],
  },
  { timestamps: true }
)

// Auto-generate slug
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
  next()
})

// Recalculate rating after review changes
productSchema.methods.calcRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0
    this.numReviews = 0
  } else {
    this.rating =
      this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length
    this.numReviews = this.reviews.length
  }
}

// Virtual: discount %
productSchema.virtual('discountPercent').get(function () {
  if (!this.originalPrice || this.originalPrice <= this.price) return 0
  return Math.round((1 - this.price / this.originalPrice) * 100)
})

productSchema.set('toJSON', { virtuals: true })
productSchema.set('toObject', { virtuals: true })

// Indexes for fast queries
productSchema.index({ name: 'text', description: 'text', brand: 'text' })
productSchema.index({ category: 1, price: 1 })
productSchema.index({ isFeatured: 1, isActive: 1 })

module.exports = mongoose.model('Product', productSchema)

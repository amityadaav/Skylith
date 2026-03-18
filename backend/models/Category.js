const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema(
  {
    name:        { type: String, required: [true, 'Category name is required'], unique: true, trim: true },
    slug:        { type: String, unique: true, lowercase: true },
    description: { type: String, default: '' },
    icon:        { type: String, default: '🏷️' },
    bgClass:     { type: String, default: 'bg-mens' },
    tag:         { type: String, default: '' },
    image:       { type: String, default: '' },
    isActive:    { type: Boolean, default: true },
    sortOrder:   { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
)

// Auto slug
categorySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
  next()
})

// Virtual: product count (populated on demand)
categorySchema.virtual('productCount', {
  ref:          'Product',
  localField:   '_id',
  foreignField: 'category',
  count:        true,
})

module.exports = mongoose.model('Category', categorySchema)

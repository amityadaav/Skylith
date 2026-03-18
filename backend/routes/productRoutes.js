const express = require('express')
const router  = express.Router()
const {
  getProducts,
  getFeaturedProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  deleteReview,
} = require('../controllers/productController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// Public
router.get('/',                              getProducts)
router.get('/featured',                      getFeaturedProducts)
router.get('/slug/:slug',                    getProductBySlug)
router.get('/:id',                           getProductById)

// Private
router.post('/:id/reviews',                  protect, addReview)
router.delete('/:id/reviews/:reviewId',      protect, deleteReview)

// Admin only
router.post('/',                             protect, adminOnly, createProduct)
router.put('/:id',                           protect, adminOnly, updateProduct)
router.delete('/:id',                        protect, adminOnly, deleteProduct)

module.exports = router

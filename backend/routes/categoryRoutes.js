const express = require('express')
const router  = express.Router()
const {
  getCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// Public
router.get('/',              getCategories)
router.get('/slug/:slug',    getCategoryBySlug)
router.get('/:id',           getCategoryById)

// Admin only
router.post('/',             protect, adminOnly, createCategory)
router.put('/:id',           protect, adminOnly, updateCategory)
router.delete('/:id',        protect, adminOnly, deleteCategory)

module.exports = router

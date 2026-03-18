const express = require('express')
const router  = express.Router()
const {
  getProfile,
  updateProfile,
  toggleWishlist,
  getWishlist,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/userController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// All routes require auth
router.use(protect)

// User profile & wishlist
router.get('/profile',                   getProfile)
router.put('/profile',                   updateProfile)
router.get('/wishlist',                  getWishlist)
router.post('/wishlist/:productId',      toggleWishlist)

// Admin user management
router.get('/',                          adminOnly, getAllUsers)
router.get('/:id',                       adminOnly, getUserById)
router.put('/:id',                       adminOnly, updateUser)
router.delete('/:id',                    adminOnly, deleteUser)

module.exports = router

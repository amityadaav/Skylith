const express = require('express')
const router  = express.Router()
const {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// All order routes require auth
router.use(protect)

// User routes
router.post('/',                         createOrder)
router.get('/my',                        getMyOrders)
router.get('/:id',                       getOrderById)
router.put('/:id/cancel',                cancelOrder)

// Admin routes
router.get('/',                          adminOnly, getAllOrders)
router.put('/:id/status',               adminOnly, updateOrderStatus)

module.exports = router

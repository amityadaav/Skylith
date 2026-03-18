const express = require('express')
const router  = express.Router()
const { register, login, getMe, updatePassword } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')

// Public
router.post('/register',        register)
router.post('/login',           login)

// Private
router.get('/me',               protect, getMe)
router.put('/update-password',  protect, updatePassword)

module.exports = router

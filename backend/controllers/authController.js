const asyncHandler = require('express-async-handler')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// ── Generate JWT ──────────────────────────────────────────
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '30d' })

// ── @route   POST /api/auth/register ─────────────────────
// ── @access  Public ──────────────────────────────────────
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Please provide name, email and password')
  }

  const userExists = await User.findOne({ email })
  if (userExists) {
    res.status(409)
    throw new Error('An account with this email already exists')
  }

  const user = await User.create({ name, email, password, phone })

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: {
      _id:   user._id,
      name:  user.name,
      email: user.email,
      role:  user.role,
      token: generateToken(user._id),
    },
  })
})

// ── @route   POST /api/auth/login ─────────────────────────
// ── @access  Public ──────────────────────────────────────
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400)
    throw new Error('Please provide email and password')
  }

  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('Invalid email or password')
  }

  if (!user.isActive) {
    res.status(403)
    throw new Error('Your account has been deactivated. Contact support.')
  }

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      _id:   user._id,
      name:  user.name,
      email: user.email,
      role:  user.role,
      token: generateToken(user._id),
    },
  })
})

// ── @route   GET /api/auth/me ─────────────────────────────
// ── @access  Private ─────────────────────────────────────
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist', 'name price icon')
  res.json({ success: true, data: user })
})

// ── @route   PUT /api/auth/update-password ────────────────
// ── @access  Private ─────────────────────────────────────
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  const user = await User.findById(req.user._id).select('+password')

  if (!(await user.matchPassword(currentPassword))) {
    res.status(401)
    throw new Error('Current password is incorrect')
  }

  user.password = newPassword
  await user.save()

  res.json({ success: true, message: 'Password updated successfully', token: generateToken(user._id) })
})

module.exports = { register, login, getMe, updatePassword }

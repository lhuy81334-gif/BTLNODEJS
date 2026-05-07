const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')

// Trang đăng nhập
router.get('/login', authController.getLogin)

// Xử lý đăng nhập
router.post('/login', authController.postLogin)

// Trang đăng ký
router.get('/register', authController.getRegister)

// Xử lý đăng ký
router.post('/register', authController.postRegister)

// Đăng xuất
router.get('/logout', authController.logout)

// Trang admin
router.get('/admin', authController.getAdmin)

// Trang khách hàng
router.get('/customer', authController.getCustomer)

module.exports = router
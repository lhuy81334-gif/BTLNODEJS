const express = require('express')
const router = express.Router()

const upload = require('../middleware/upload')
const productController = require('../controllers/productController')


// Trang chủ - danh sách
router.get('/', productController.getHome)

// Form tạo mới
router.get('/create', productController.getCreateForm)

// Xử lý insert (có upload ảnh)
router.post('/insert', upload.single('image'), productController.insertProduct)

// Form chỉnh sửa
router.get('/edit/:id', productController.getEditForm)

// Xử lý update (có upload ảnh)
router.post('/update/:id', upload.single('image'), productController.updateProduct)

// Trang checkout
router.get('/checkout', productController.getCheckout)

// Xóa sản phẩm
router.get('/delete/:id', productController.deleteProduct)


module.exports = router

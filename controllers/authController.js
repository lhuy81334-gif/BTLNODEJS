const Account = require('../models/account')
const Product = require('../models/user')
const bcrypt = require('bcryptjs')

// Trang đăng nhập
exports.getLogin = (req, res) => {
    res.render('login')
}

// Xử lý đăng nhập
exports.postLogin = async (req, res) => {
    const { email, password } = req.body

    try {
        const account = await Account.findOne({ email })

        if (!account) {
            return res.render('login', { error: 'Email không tồn tại' })
        }

        const isMatch = await bcrypt.compare(password, account.password)

        if (!isMatch) {
            return res.render('login', { error: 'Mật khẩu không đúng' })
        }

        // Lưu session
        req.session.account = {
            id: account._id,
            email: account.email,
            name: account.name,
            role: account.role
        }

        // Chuyển hướng theo role
        if (account.role === 'admin') {
            res.redirect('/admin')
        } else {
            res.redirect('/?q=')
        }

    } catch (error) {
        console.error(error)
        res.render('login', { error: 'Có lỗi xảy ra' })
    }
}

// Trang đăng ký
exports.getRegister = (req, res) => {
    res.render('register')
}

// Xử lý đăng ký
exports.postRegister = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body

    try {
        // Kiểm tra mật khẩu xác nhận
        if (password !== confirmPassword) {
            return res.render('register', { error: 'Mật khẩu xác nhận không khớp' })
        }

        // Kiểm tra email đã tồn tại
        const existingAccount = await Account.findOne({ email })
        if (existingAccount) {
            return res.render('register', { error: 'Email đã được sử dụng' })
        }

        // Mã hóa mật khẩu
        const hashedPassword = await bcrypt.hash(password, 10)

        // Tạo tài khoản mới
        const newAccount = new Account({
            name,
            email,
            password: hashedPassword,
            role: 'customer'
        })

        await newAccount.save()

        res.render('login', { success: 'Đăng ký thành công! Vui lòng đăng nhập.' })

    } catch (error) {
        console.error(error)
        res.render('register', { error: 'Có lỗi xảy ra khi đăng ký' })
    }
}

// Đăng xuất
exports.logout = (req, res) => {
    req.session.destroy()
    res.redirect('/login')
}

// Trang admin
exports.getAdmin = async (req, res) => {
    if (!req.session.account || req.session.account.role !== 'admin') {
        return res.redirect('/login')
    }

    let products = await Product.find()
    
    // Nếu database trống, hiển thị sample products
    if (products.length === 0) {
        products = [
            {
                title: 'Acc ChatGPT Plus Premium',
                price: 1500000,
                description: 'Tài khoản ChatGPT Plus với GPT-4, DALL-E 3 và tính năng cao cấp.',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Midjourney Pro',
                price: 1200000,
                description: 'Tài khoản Midjourney Pro tạo ảnh AI chất lượng cao.',
                image: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Claude Pro',
                price: 980000,
                description: 'Tài khoản Claude Pro giúp phân tích, lập trình và nghiên cứu.',
                image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc GitHub Copilot Pro',
                price: 850000,
                description: 'Tài khoản Copilot Pro hỗ trợ code completion và đa ngôn ngữ.',
                image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Stable Diffusion Pro',
                price: 720000,
                description: 'Tài khoản Stable Diffusion tạo ảnh AI chất lượng 4K.',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Jasper AI Business',
                price: 1120000,
                description: 'Tài khoản Jasper AI viết content và tối ưu marketing.',
                image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Notion AI Premium',
                price: 650000,
                description: 'Tài khoản Notion AI với automation và ghi chú thông minh.',
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Canva Pro AI',
                price: 420000,
                description: 'Tài khoản Canva Pro với Magic Design và templates AI.',
                image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Adobe Firefly',
                price: 920000,
                description: 'Tài khoản Firefly tạo ảnh và thiết kế AI sáng tạo.',
                image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Runway ML Pro',
                price: 1050000,
                description: 'Tài khoản Runway ML tạo video và chỉnh sửa AI.',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Synthesia Pro',
                price: 1350000,
                description: 'Tài khoản Synthesia tạo video AI với avatar chuyên nghiệp.',
                image: 'https://images.unsplash.com/photo-1486312338219-ce68e2c6f44d?auto=format&fit=crop&w=900&q=80'
            },
            {
                title: 'Acc Copy.ai Enterprise',
                price: 780000,
                description: 'Tài khoản Copy.ai hỗ trợ viết nội dung marketing nhanh.',
                image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80'
            }
        ]
    }
    
    const accounts = await Account.find()

    res.render('admin', {
        products,
        accounts,
        account: req.session.account
    })
}

// Trang khách hàng
exports.getCustomer = async (req, res) => {
    if (!req.session.account || req.session.account.role !== 'customer') {
        return res.redirect('/login')
    }

    res.redirect('/')
}
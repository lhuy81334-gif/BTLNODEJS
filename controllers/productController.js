const Product = require('../models/user')

const sampleProducts = [
    {
        title: 'Acc ChatGPT Plus Premium',
        price: 1500000,
        description: 'Tài khoản ChatGPT Plus với GPT-4, DALL-E 3 và đầy đủ tính năng cao cấp.',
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
        description: 'Tài khoản Claude Pro hỗ trợ lập trình và nghiên cứu.',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc GitHub Copilot Pro',
        price: 850000,
        description: 'AI hỗ trợ code completion và tích hợp VS Code.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Stable Diffusion Pro',
        price: 720000,
        description: 'Tạo ảnh AI 4K không watermark.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Jasper AI Business',
        price: 1120000,
        description: 'Hỗ trợ viết content marketing và SEO.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Notion AI Premium',
        price: 650000,
        description: 'Notion AI với automation và AI writing.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Canva Pro AI',
        price: 420000,
        description: 'Canva Pro với Magic Design AI.',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Adobe Firefly',
        price: 920000,
        description: 'AI image generation từ Adobe.',
        image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Runway ML Pro',
        price: 1050000,
        description: 'Video generation và AI creative suite.',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Synthesia Pro',
        price: 1350000,
        description: 'AI video creation và avatar customization.',
        image: 'https://images.unsplash.com/photo-1486312338219-ce68e2c6f44d?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Copy.ai Enterprise',
        price: 780000,
        description: 'AI copywriting và content marketing.',
        image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc OpenAI Enterprise',
        price: 1250000,
        description: 'Tài khoản OpenAI Enterprise với GPT-4.1, bảo mật doanh nghiệp và truy cập API cao cấp.',
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Bard Pro',
        price: 880000,
        description: 'Tài khoản Bard Pro hỗ trợ viết nội dung, dịch thuật và phân tích dữ liệu.',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Replit Ghostwriter',
        price: 940000,
        description: 'Tài khoản Replit Ghostwriter hỗ trợ lập trình AI, debug và deploy nhanh.',
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80'
    },
    {
        title: 'Acc Runway Text-to-Video',
        price: 1150000,
        description: 'Tài khoản Runway ML cho video AI, chuyển văn bản sang video chất lượng cao.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
    }
];


// HOME - hiển thị danh sách
exports.getHome = async (req, res) => {
    const q = req.query.q ? req.query.q.trim() : ''
    
    const dbCount = await Product.countDocuments({})
    let data = []

    if (dbCount === 0) {
        data = sampleProducts
    } else {
        let filter = {}
        if (q) {
            const regex = new RegExp(q, 'i')
            filter = {
                $or: [
                    { title: regex },
                    { description: regex }
                ]
            }
        }
        data = await Product.find(filter)
    }

    if (q && data.length > 0) {
        const regex = new RegExp(q, 'i')
        data = data.filter(item => regex.test(item.title) || regex.test(item.description))
    }

    res.render('select', {
        data,
        account: req.session.account || null,
        query: q
    })
}


// Trang checkout
exports.getCheckout = async (req, res) => {
    const productId = req.query.product
    let product = null

    if (productId) {
        try {
            product = await Product.findById(productId)
        } catch (error) {
            console.error('Checkout product lookup failed:', error)
        }
    }

    res.render('checkout', {
        account: req.session.account || null,
        product
    })
}

// FORM CREATE - hiển thị form thêm
exports.getCreateForm = (req, res) => {
    res.render('create')
}


// INSERT - thêm sản phẩm mới
exports.insertProduct = async (req, res) => {
    const newData = new Product({
        title: req.body.title,
        price: req.body.price,
        description: req.body.description,
        image: req.file.filename
    })

    await newData.save()

    res.redirect('/')
}


// UPDATE FORM - hiển thị form sửa
exports.getEditForm = async (req, res) => {
    const data = await Product.findById(req.params.id)
    res.render('update', { data: data })
}


// UPDATE - cập nhật sản phẩm
exports.updateProduct = async (req, res) => {
    let updateData = {
        title: req.body.title,
        price: req.body.price,
        description: req.body.description
    }

    if (req.file) {
        updateData.image = req.file.filename
    }

    await Product.findByIdAndUpdate(req.params.id, updateData)

    res.redirect('/')
}


// DELETE - xóa sản phẩm
exports.deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id)
    res.redirect('/')
}

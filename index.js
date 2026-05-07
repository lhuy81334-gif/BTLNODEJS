const express = require('express')
const session = require('express-session')
const app = express()

const connectDB = require('./config/database')
const productRoutes = require('./routes/productRoutes')
const authRoutes = require('./routes/authRoutes')


// Kết nối database
connectDB()


// Cấu hình view engine
app.set('view engine', 'ejs')


// Middleware
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use('/upload', express.static('upload'))

// Session middleware
app.use(session({
    secret: 'g2g-clone-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}))


// Routes
app.use('/', productRoutes)
app.use('/', authRoutes)


// Tạo tài khoản admin mặc định
const createDefaultAdmin = async () => {
    const Account = require('./models/account')
    const bcrypt = require('bcryptjs')

    try {
        const existingAdmin = await Account.findOne({ email: 'lhuy81334@gmail.com' })
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('Huy123456@', 10)
            const adminAccount = new Account({
                name: 'Admin',
                email: 'lhuy81334@gmail.com',
                password: hashedPassword,
                role: 'admin'
            })
            await adminAccount.save()
            console.log('Tài khoản admin mặc định đã được tạo')
        }
    } catch (error) {
        console.error('Lỗi khi tạo tài khoản admin:', error)
    }
}

createDefaultAdmin()


// Khởi động server
const PORT = 5000

app.listen(PORT, () => {
    console.log(`Server running localhost:${PORT}`)
})

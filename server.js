const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
app.use(express.json()); // Để đọc được req.body dưới dạng JSON

// Kết nối Database
// HƯỚNG DẪN: Xóa chữ <USERNAME> và <PASSWORD> đi, sau đó điền tài khoản thật của bạn vào.
// Lưu ý: Không giữ lại cặp dấu ngoặc nhọn < >.
const dbURI = process.env.MONGO_URI || 'mongodb://admin:baotrong@127.0.0.1:27017/my_database?authSource=admin';

mongoose.connect(dbURI)
    .then(() => console.log('Đã kết nối MongoDB!'))
    .catch(err => console.log('Lỗi kết nối DB:', err));

// Dùng Routes
app.use('/api', apiRoutes);

// Chạy server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
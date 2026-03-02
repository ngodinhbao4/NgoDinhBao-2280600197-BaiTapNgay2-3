const User = require('../models/User');

// --- CRUD CHO USER ---

// CREATE
exports.createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json(newUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

// READ (Get All - Có populate thêm thông tin Role)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).populate('role');
        res.status(200).json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// READ (Get by ID)
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json(user);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// UPDATE
exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

// DELETE (Soft Delete)
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "User soft deleted successfully" });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// --- HÀM ENABLE & DISABLE STATUS ---

// POST /enable
exports.enableUser = async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false }, 
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin hoặc user không tồn tại!" });
        res.status(200).json({ message: "Đã bật status thành true", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// POST /disable
exports.disableUser = async (req, res) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false }, 
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin hoặc user không tồn tại!" });
        res.status(200).json({ message: "Đã tắt status thành false", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
};
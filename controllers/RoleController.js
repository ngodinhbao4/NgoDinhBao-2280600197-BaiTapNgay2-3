const Role = require('../models/Role');

// CREATE
exports.createRole = async (req, res) => {
    try {
        const newRole = await Role.create(req.body);
        res.status(201).json(newRole);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

// READ (Get All - Bỏ qua những records đã bị xoá mềm)
exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.status(200).json(roles);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// READ (Get by ID)
exports.getRoleById = async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: "Role not found" });
        res.status(200).json(role);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// UPDATE
exports.updateRole = async (req, res) => {
    try {
        const updatedRole = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedRole);
    } catch (error) { res.status(400).json({ error: error.message }); }
};

// DELETE (Soft Delete)
exports.deleteRole = async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Role soft deleted successfully" });
    } catch (error) { res.status(500).json({ error: error.message }); }
};
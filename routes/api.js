const express = require('express');
const router = express.Router();

const roleCtrl = require('../controllers/RoleController');
const userCtrl = require('../controllers/UserController');

// Routes cho Role
router.post('/roles', roleCtrl.createRole);
router.get('/roles', roleCtrl.getAllRoles);
router.get('/roles/:id', roleCtrl.getRoleById);
router.put('/roles/:id', roleCtrl.updateRole);
router.delete('/roles/:id', roleCtrl.deleteRole);

// Routes cho User
router.post('/users', userCtrl.createUser);
router.get('/users', userCtrl.getAllUsers);
router.get('/users/:id', userCtrl.getUserById);
router.put('/users/:id', userCtrl.updateUser);
router.delete('/users/:id', userCtrl.deleteUser);

// Routes Enable/Disable User
router.post('/users/enable', userCtrl.enableUser);
router.post('/users/disable', userCtrl.disableUser);

module.exports = router;
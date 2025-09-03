const express = require('express');
const router = express.Router();
const RoleController = require('../controllers/RoleController');

router.post('/', RoleController.create);
router.get('/', RoleController.list);
router.get('/:id', RoleController.getById);
router.put('/:id', RoleController.update);

module.exports = router;

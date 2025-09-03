const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const authMiddleware = require('../middlewares/auth');

router.post('/', UserController.create);

router.get('/', authMiddleware, UserController.list);
router.get('/:id', authMiddleware, UserController.getById);
router.put('/:id', authMiddleware, UserController.update);
router.patch('/:id/deactivate', authMiddleware, UserController.deactivate);

module.exports = router;

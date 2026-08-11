const express = require('express');
const {
  createCategory,
  getCategories,
  createMenuItem,
  getMenuItems,
  updateMenuItem,
} = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/categories', getCategories);
router.post('/categories', protect, authorize('admin', 'manager'), createCategory);
router.get('/items', getMenuItems);
router.post('/items', protect, authorize('admin', 'manager', 'staff'), createMenuItem);
router.patch('/items/:id', protect, authorize('admin', 'manager', 'staff'), updateMenuItem);

module.exports = router;

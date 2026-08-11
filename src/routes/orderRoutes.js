const express = require('express');
const {
  createOrder,
  getMyOrders,
  getBranchOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('customer', 'admin', 'manager', 'staff'), createOrder);
router.get('/mine', protect, getMyOrders);
router.get(
  '/branch/:branchId',
  protect,
  authorize('admin', 'manager', 'staff'),
  getBranchOrders
);
router.patch(
  '/:id/status',
  protect,
  authorize('admin', 'manager', 'staff'),
  updateOrderStatus
);

module.exports = router;

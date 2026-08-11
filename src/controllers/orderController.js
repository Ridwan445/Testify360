const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const generateOrderNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `T360-${timestamp}-${random}`;
};

const createOrder = asyncHandler(async (req, res) => {
  const { branch, items, notes } = req.body;

  if (!branch || !Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, 'Branch and at least one item are required');
  }

  const orderItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const menuItem = await MenuItem.findById(item.menuItem);

    if (!menuItem || !menuItem.isAvailable) {
      throw new ApiError(400, `Menu item ${item.menuItem} is unavailable`);
    }

    if (String(menuItem.branch) !== String(branch)) {
      throw new ApiError(400, 'All items must belong to the selected branch');
    }

    const quantity = item.quantity || 1;
    orderItems.push({
      menuItem: menuItem._id,
      name: menuItem.name,
      quantity,
      unitPrice: menuItem.price,
    });

    totalAmount += menuItem.price * quantity;
  }

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    customer: req.user._id,
    branch,
    items: orderItems,
    totalAmount,
    notes,
  });

  res.status(201).json({ success: true, data: order });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ customer: req.user._id })
    .populate('branch', 'name code city')
    .sort({ createdAt: -1 });

  res.json({ success: true, data: orders });
});

const getBranchOrders = asyncHandler(async (req, res) => {
  const filter = { branch: req.params.branchId };

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const orders = await Order.find(filter)
    .populate('customer', 'name email phone')
    .sort({ createdAt: -1 });

  res.json({ success: true, data: orders });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!status) {
    throw new ApiError(400, 'Status is required');
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  res.json({ success: true, data: order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getBranchOrders,
  updateOrderStatus,
};

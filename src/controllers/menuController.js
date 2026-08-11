const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const createCategory = asyncHandler(async (req, res) => {
  const { name, description, branch } = req.body;

  if (!name) {
    throw new ApiError(400, 'Category name is required');
  }

  const category = await Category.create({ name, description, branch });
  res.status(201).json({ success: true, data: category });
});

const getCategories = asyncHandler(async (req, res) => {
  const filter = { isActive: true };

  if (req.query.branch) {
    filter.$or = [{ branch: req.query.branch }, { branch: null }];
  }

  const categories = await Category.find(filter);
  res.json({ success: true, data: categories });
});

const createMenuItem = asyncHandler(async (req, res) => {
  const { name, description, price, category, branch, imageUrl } = req.body;

  if (!name || price == null || !category || !branch) {
    throw new ApiError(400, 'Name, price, category, and branch are required');
  }

  const menuItem = await MenuItem.create({
    name,
    description,
    price,
    category,
    branch,
    imageUrl,
  });

  res.status(201).json({ success: true, data: menuItem });
});

const getMenuItems = asyncHandler(async (req, res) => {
  const filter = { isAvailable: true };

  if (req.query.branch) {
    filter.branch = req.query.branch;
  }

  if (req.query.category) {
    filter.category = req.query.category;
  }

  const menuItems = await MenuItem.find(filter)
    .populate('category', 'name')
    .populate('branch', 'name code city');

  res.json({ success: true, data: menuItems });
});

const updateMenuItem = asyncHandler(async (req, res) => {
  const menuItem = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!menuItem) {
    throw new ApiError(404, 'Menu item not found');
  }

  res.json({ success: true, data: menuItem });
});

module.exports = {
  createCategory,
  getCategories,
  createMenuItem,
  getMenuItems,
  updateMenuItem,
};

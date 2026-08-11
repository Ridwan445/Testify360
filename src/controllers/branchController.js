const Branch = require('../models/Branch');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const createBranch = asyncHandler(async (req, res) => {
  const { name, code, address, city, phone, manager } = req.body;

  if (!name || !code || !address || !city) {
    throw new ApiError(400, 'Name, code, address, and city are required');
  }

  const branch = await Branch.create({
    name,
    code,
    address,
    city,
    phone,
    manager,
  });

  res.status(201).json({ success: true, data: branch });
});

const getBranches = asyncHandler(async (req, res) => {
  const filter = req.query.includeInactive === 'true' ? {} : { isActive: true };
  const branches = await Branch.find(filter).populate('manager', 'name email');

  res.json({ success: true, data: branches });
});

const getBranchById = asyncHandler(async (req, res) => {
  const branch = await Branch.findById(req.params.id).populate('manager', 'name email');

  if (!branch) {
    throw new ApiError(404, 'Branch not found');
  }

  res.json({ success: true, data: branch });
});

const updateBranch = asyncHandler(async (req, res) => {
  const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!branch) {
    throw new ApiError(404, 'Branch not found');
  }

  res.json({ success: true, data: branch });
});

module.exports = {
  createBranch,
  getBranches,
  getBranchById,
  updateBranch,
};

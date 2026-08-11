const express = require('express');
const {
  createBranch,
  getBranches,
  getBranchById,
  updateBranch,
} = require('../controllers/branchController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getBranches);
router.get('/:id', getBranchById);
router.post('/', protect, authorize('admin', 'manager'), createBranch);
router.patch('/:id', protect, authorize('admin', 'manager'), updateBranch);

module.exports = router;

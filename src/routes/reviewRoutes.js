const express = require('express');
const {
  createReview,
  getBranchReviews,
  getBranchReviewSummary,
} = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('customer'), createReview);
router.get('/branch/:branchId', getBranchReviews);
router.get('/branch/:branchId/summary', getBranchReviewSummary);

module.exports = router;

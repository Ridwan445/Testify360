const mongoose = require('mongoose');
const Review = require('../models/Review');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const createReview = asyncHandler(async (req, res) => {
  const { branch, menuItem, order, rating, comment } = req.body;

  if (!branch || rating == null) {
    throw new ApiError(400, 'Branch and rating are required');
  }

  const review = await Review.create({
    customer: req.user._id,
    branch,
    menuItem,
    order,
    rating,
    comment,
  });

  res.status(201).json({ success: true, data: review });
});

const getBranchReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ branch: req.params.branchId })
    .populate('customer', 'name')
    .populate('menuItem', 'name')
    .sort({ createdAt: -1 });

  res.json({ success: true, data: reviews });
});

const getBranchReviewSummary = asyncHandler(async (req, res) => {
  const summary = await Review.aggregate([
    { $match: { branch: new mongoose.Types.ObjectId(req.params.branchId) } },
    {
      $group: {
        _id: '$branch',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  res.json({
    success: true,
    data: summary[0] || { averageRating: 0, totalReviews: 0 },
  });
});

module.exports = {
  createReview,
  getBranchReviews,
  getBranchReviewSummary,
};

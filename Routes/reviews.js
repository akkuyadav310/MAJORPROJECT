const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../Utils/wrapAsync.js");
const ExpressError = require("../Utils/ExpressError.js");
const Listing = require("../models/listing.js");

const Review = require("../models/review.js");
const {
  validateReview,
  isLoggedIn,
  isReviewOwner,
} = require("../middleware.js");

const reviewsController = require("../controllers/reviews.js");

//Review

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewsController.createReviews),
);

//Review Delete Route

router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewOwner,
  wrapAsync(reviewsController.destroyReviews),
);

module.exports = router;

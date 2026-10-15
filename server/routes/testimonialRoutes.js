const express = require("express");
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { reviewLimiter } = require("../middleware/rateLimiter");
const {
  validateBody,
  createTestimonialSchema,
  updateTestimonialSchema,
} = require("../validators/schemas");

// Public routes: fetch testimonials and submit new review
router.get("/", getTestimonials);
router.post(
  "/",
  reviewLimiter,
  validateBody(createTestimonialSchema),
  createTestimonial
);
router.put(
  "/:id",
  protect,
  authorize("owner", "staff"),
  validateBody(updateTestimonialSchema),
  updateTestimonial
);
router.delete("/:id", protect, authorize("owner"), deleteTestimonial);

module.exports = router;

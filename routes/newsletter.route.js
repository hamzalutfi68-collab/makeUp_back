const express = require("express");
const router = express.Router();
const {
  getAllNewsletters,
  createNewsletter,
  deleteNewsletter,
} = require("../controllers/newsletter.controller");

const { protect, authorize } = require("../middleware/auth.middleware");
const { ROLES } = require("../config/constants");

// Get all newsletters (Admin only), and create new subscription (public)
router
  .route("/")
  .get(protect, authorize(ROLES.ADMIN), getAllNewsletters)
  .post(createNewsletter);

// Delete a specific email (Admin only)
router.route("/:id").delete(protect, authorize(ROLES.ADMIN), deleteNewsletter);

module.exports = router;

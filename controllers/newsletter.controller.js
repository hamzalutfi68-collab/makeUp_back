const Newsletter = require("../models/newsletterModel");

// @desc Get all subscribed emails
exports.getAllNewsletters = async (req, res) => {
  const emails = await Newsletter.find();
  res.status(200).json(emails);
};

// @desc Add a new email
exports.createNewsletter = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  const exists = await Newsletter.findOne({ email });
  if (exists)
    return res.status(409).json({ message: "Email already subscribed" });

  const newEmail = await Newsletter.create({ email });
  res.status(201).json(newEmail);
};

// @desc Delete an email by ID
exports.deleteNewsletter = async (req, res) => {
  const { id } = req.params;
  const deleted = await Newsletter.findByIdAndDelete(id);

  if (!deleted) return res.status(404).json({ message: "Email not found" });

  res.status(200).json({ message: "Email deleted" });
};

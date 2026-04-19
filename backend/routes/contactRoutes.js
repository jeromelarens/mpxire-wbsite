import express from "express";
import Joi from 'joi';
import ContactMessage from "../models/ContactMessage.js";

const router = express.Router();

const contactSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  email: Joi.string().email().required(),
  message: Joi.string().min(1).max(1000).required()
});

router.post("/", async (req, res) => {
  const { error } = contactSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const msg = await ContactMessage.create(req.body);
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ message: "Failed to save message" });
  }
});

export default router;
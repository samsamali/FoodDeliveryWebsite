import express from "express";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const image = req.file.filename;

    const product = {
      name: req.body.name,
      price: req.body.price,
      img: image,
    };

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json(error);
  }
});

export default router;
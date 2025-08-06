import express from "express";
import multer from "multer";
import { uploadImage, uploadAudio } from "../controllers/uploadController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/s3front", upload.single("file"), uploadImage);
router.post("/s3back", upload.single("file"), uploadImage);
router.post("/s3left", upload.single("file"), uploadImage);
router.post("/s3right", upload.single("file"), uploadImage);
router.post("/s3accelarate", upload.single("file"), uploadAudio);
router.post("/s3deaccelarate", upload.single("file"), uploadAudio);

export default router;

import express from "express";
import { evaluateImage, writeFinalScore, getSize, mlDisplay, finalScore, display } from "../controllers/evaluationController.js";

const router = express.Router();

router.post("/evaluateImage", evaluateImage);
router.post("/writefinalscore", writeFinalScore);
router.get("/getsize", getSize);
router.get("/mldisplay", mlDisplay);
router.get("/finalscore", finalScore);
router.get("/display", display);

export default router;

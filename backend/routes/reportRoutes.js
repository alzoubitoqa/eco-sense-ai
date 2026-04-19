import express from "express";
import {
  createReport,
  getMyReports,
  getAllReports,
  updateReportStatus,
} from "../controllers/reportController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createReport);
router.get("/my-reports", protect, getMyReports);
router.get("/", protect, getAllReports);
router.patch("/:id/status", protect, updateReportStatus);

export default router;
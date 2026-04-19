import path from "path";
import { fileURLToPath } from "url";
import { readJsonFile, writeJsonFile } from "../utils/fileHelpers.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reportsFilePath = path.join(__dirname, "../data/reports.json");
const usersFilePath = path.join(__dirname, "../data/users.json");

export const createReport = async (req, res) => {
  try {
    const { issue, location, description, image } = req.body;

    if (!issue || !location || !description) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const reports = await readJsonFile(reportsFilePath);
    const users = await readJsonFile(usersFilePath);

    const currentUser = users.find((u) => u.id === req.user.id);

    const newReport = {
      id: Date.now().toString(),
      issue,
      location,
      description,
      image: image || null,
      status: "Pending",
      userId: req.user.id,
      userName: currentUser?.fullName || "User",
      createdAt: new Date().toISOString(),
    };

    reports.push(newReport);
    await writeJsonFile(reportsFilePath, reports);

    if (currentUser) {
      currentUser.points = (currentUser.points || 0) + 20;

      if (!Array.isArray(currentUser.activity)) {
        currentUser.activity = [];
      }

      currentUser.activity.unshift({
        action: `Submitted report: ${issue}`,
        points: 20,
        date: new Date().toISOString(),
      });

      await writeJsonFile(usersFilePath, users);
    }

    return res.status(201).json({
      message: "Report submitted successfully",
      report: newReport,
    });
  } catch (error) {
    console.error("CREATE REPORT ERROR:", error);
    return res.status(500).json({
      message: "Failed to create report",
    });
  }
};

export const getMyReports = async (req, res) => {
  try {
    const reports = await readJsonFile(reportsFilePath);

    const userReports = reports.filter((r) => r.userId === req.user.id);

    return res.json({ reports: userReports });
  } catch (error) {
    console.error("GET MY REPORTS ERROR:", error);
    return res.status(500).json({
      message: "Error fetching reports",
    });
  }
};

export const getAllReports = async (req, res) => {
  try {
    const reports = await readJsonFile(reportsFilePath);
    return res.json({ reports });
  } catch (error) {
    console.error("GET ALL REPORTS ERROR:", error);
    return res.status(500).json({
      message: "Error fetching all reports",
    });
  }
};

export const updateReportStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Under Review", "Resolved"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
      });
    }

    const reports = await readJsonFile(reportsFilePath);
    const reportIndex = reports.findIndex((report) => report.id === id);

    if (reportIndex === -1) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    reports[reportIndex].status = status;
    reports[reportIndex].updatedAt = new Date().toISOString();

    await writeJsonFile(reportsFilePath, reports);

    return res.json({
      message: "Report status updated successfully",
      report: reports[reportIndex],
    });
  } catch (error) {
    console.error("UPDATE REPORT STATUS ERROR:", error);
    return res.status(500).json({
      message: "Failed to update report status",
    });
  }
};
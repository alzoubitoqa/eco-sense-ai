import Report from "../models/Report.js";
import User from "../models/User.js";

export const createReport = async (req, res) => {
  try {
    let { issue, location, description, image } = req.body;

    issue = issue?.trim();
    location = location?.trim();
    description = description?.trim();

    if (!issue || !location || !description) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const currentUser = await User.findById(req.user.id);

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const newReport = await Report.create({
      issue,
      location,
      description,
      image: image || null,
      status: "Pending",
      userId: currentUser._id,
      userName: currentUser.fullName,
    });

    currentUser.points = (currentUser.points || 0) + 20;

    currentUser.activity.unshift({
      action: `Submitted report: ${issue}`,
      points: 20,
      date: new Date(),
    });

    await currentUser.save();

    return res.status(201).json({
      message: "Report submitted successfully",
      report: newReport,
      points: currentUser.points,
    });
  } catch (error) {
    console.error("CREATE REPORT ERROR:", error);

    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0];

      return res.status(400).json({
        message: firstError?.message || "Invalid report data",
      });
    }

    return res.status(500).json({
      message: "Failed to create report",
    });
  }
};

export const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    return res.json({
      reports,
    });
  } catch (error) {
    console.error("GET MY REPORTS ERROR:", error);

    return res.status(500).json({
      message: "Error fetching reports",
    });
  }
};

export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("userId", "fullName email role")
      .sort({
        createdAt: -1,
      });

    return res.json({
      reports,
    });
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

    const report = await Report.findByIdAndUpdate(
      id,
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    return res.json({
      message: "Report status updated successfully",
      report,
    });
  } catch (error) {
    console.error("UPDATE REPORT STATUS ERROR:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    return res.status(500).json({
      message: "Failed to update report status",
    });
  }
};
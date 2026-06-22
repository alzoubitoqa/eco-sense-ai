import Report from "../models/Report.js";
import User from "../models/User.js";

const buildWeeklyTrend = (reportsCount) => {
  const baseWater = 90 + reportsCount * 5;
  const baseElectricity = 30 + reportsCount * 4;

  return [
    {
      name: "Mon",
      water: baseWater,
      electricity: baseElectricity,
    },
    {
      name: "Tue",
      water: baseWater + 10,
      electricity: baseElectricity + 6,
    },
    {
      name: "Wed",
      water: baseWater - 6,
      electricity: baseElectricity + 3,
    },
    {
      name: "Thu",
      water: baseWater + 22,
      electricity: baseElectricity + 12,
    },
    {
      name: "Fri",
      water: baseWater + 8,
      electricity: baseElectricity + 8,
    },
    {
      name: "Sat",
      water: baseWater + 5,
      electricity: baseElectricity + 5,
    },
    {
      name: "Sun",
      water: baseWater + 15,
      electricity: baseElectricity + 10,
    },
  ];
};

const calculateRiskScore = (
  waterUsage,
  electricityUsage,
  reportsCount
) => {
  const waterScore = Math.min((waterUsage / 150) * 100, 100);

  const electricityScore = Math.min(
    (electricityUsage / 60) * 100,
    100
  );

  const reportScore = Math.min(
    (reportsCount / 5) * 100,
    100
  );

  const weightedScore =
    waterScore * 0.5 +
    electricityScore * 0.3 +
    reportScore * 0.2;

  let level = "Low";

  if (weightedScore >= 70) {
    level = "High";
  } else if (weightedScore >= 40) {
    level = "Medium";
  }

  return {
    score: Math.round(weightedScore),
    level,
  };
};

const buildImpactMetrics = (reportsCount, points) => {
  const estimatedWaterSaved = reportsCount * 15;
  const citizenContribution = Math.min(points * 2, 100);

  let reportsImpact = "Low";

  if (reportsCount >= 4) {
    reportsImpact = "High";
  } else if (reportsCount >= 2) {
    reportsImpact = "Medium";
  }

  return {
    estimatedWaterSaved,
    citizenContribution,
    reportsImpact,
  };
};

const generateSmartAlerts = (
  reports,
  waterUsage,
  electricityUsage,
  riskLevel
) => {
  const smartAlerts = [];

  if (waterUsage >= 120) {
    smartAlerts.push({
      id: `alert-water-${Date.now()}`,
      type: "critical",
      title: "Possible water leak detected",
      description:
        "Water usage is significantly above the normal range, which may indicate leakage or abnormal environmental activity.",
      time: "Just now",
    });
  }

  if (electricityUsage >= 50) {
    smartAlerts.push({
      id: `alert-electricity-${Date.now() + 1}`,
      type: "warning",
      title: "Energy usage above average",
      description:
        "Electricity consumption exceeded the expected threshold and should be reviewed.",
      time: "Just now",
    });
  }

  if (reports.length >= 1) {
    smartAlerts.push({
      id: `alert-report-${Date.now() + 2}`,
      type: "info",
      title: "New citizen report available",
      description:
        "A recently submitted environmental report requires monitoring and follow-up.",
      time: "Just now",
    });
  }

  if (riskLevel === "High") {
    smartAlerts.push({
      id: `alert-risk-${Date.now() + 3}`,
      type: "critical",
      title: "High environmental risk score",
      description:
        "The system detected a high overall risk level based on usage patterns and recent reporting activity.",
      time: "Just now",
    });
  }

  if (smartAlerts.length === 0) {
    smartAlerts.push({
      id: `alert-stable-${Date.now() + 4}`,
      type: "info",
      title: "System status normal",
      description:
        "No abnormal environmental behavior has been detected at the moment.",
      time: "Just now",
    });
  }

  return smartAlerts;
};

const generateRecommendations = (
  reports,
  waterUsage,
  electricityUsage,
  riskLevel
) => {
  const recommendations = [];

  if (waterUsage >= 120) {
    recommendations.push({
      id: "rec-water-1",
      title: "Inspect water lines",
      description:
        "Check pipelines, outdoor taps, and continuous flow points to reduce potential water loss.",
      priority: "high",
    });
  }

  if (electricityUsage >= 50) {
    recommendations.push({
      id: "rec-energy-1",
      title: "Reduce unnecessary electricity use",
      description:
        "Turn off unused devices and reduce peak-hour electricity consumption where possible.",
      priority: "medium",
    });
  }

  if (reports.length >= 2) {
    recommendations.push({
      id: "rec-report-1",
      title: "Review repeated issue locations",
      description:
        "Repeated reports may indicate a recurring environmental issue that needs direct follow-up.",
      priority: "medium",
    });
  }

  if (riskLevel === "High") {
    recommendations.push({
      id: "rec-risk-1",
      title: "Prioritize urgent field inspection",
      description:
        "The current risk score suggests that a field inspection should be scheduled as soon as possible.",
      priority: "high",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      id: "rec-normal-1",
      title: "Maintain current usage behavior",
      description:
        "Resource usage is within an acceptable range. Continue following sustainable practices.",
      priority: "low",
    });
  }

  return recommendations;
};

const buildSystemSummary = (
  alertsCount,
  reportsCount,
  points,
  riskLevel
) => {
  if (riskLevel === "High") {
    return {
      status: "Needs Attention",
      description:
        "The system detected a high-risk environmental pattern that requires closer monitoring and corrective action.",
    };
  }

  if (reportsCount >= 3) {
    return {
      status: "Active Monitoring",
      description:
        "User participation is high and the system is actively tracking submitted incidents.",
    };
  }

  if (points >= 40) {
    return {
      status: "Engaged User",
      description:
        "The user is actively contributing to environmental reporting and sustainability participation.",
    };
  }

  return {
    status: "Stable",
    description:
      "The monitoring environment is currently stable with no major abnormal patterns.",
  };
};

export const getDashboardData = async (req, res) => {
  try {
    const [userReports, currentUser] = await Promise.all([
      Report.find({
        userId: req.user.id,
      }).sort({
        createdAt: -1,
      }),

      User.findById(req.user.id),
    ]);

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const points = currentUser.points || 0;

    const waterUsage =
      100 + userReports.length * 10;

    const electricityUsage =
      40 + userReports.length * 5;

    const trend = buildWeeklyTrend(
      userReports.length
    );

    const risk = calculateRiskScore(
      waterUsage,
      electricityUsage,
      userReports.length
    );

    const smartAlerts = generateSmartAlerts(
      userReports,
      waterUsage,
      electricityUsage,
      risk.level
    );

    const recommendations = generateRecommendations(
      userReports,
      waterUsage,
      electricityUsage,
      risk.level
    );

    const impactMetrics = buildImpactMetrics(
      userReports.length,
      points
    );

    const systemSummary = buildSystemSummary(
      smartAlerts.length,
      userReports.length,
      points,
      risk.level
    );

    const recentReports = userReports.slice(0, 3);

    return res.json({
      water: waterUsage,
      electricity: electricityUsage,
      alerts: smartAlerts.length,
      points,
      reportsCount: userReports.length,
      smartAlerts,
      recommendations,
      systemSummary,
      trend,
      recentReports,
      risk,
      impactMetrics,
    });
  } catch (error) {
    console.error("DASHBOARD ERROR:", error);

    return res.status(500).json({
      message: "Error loading dashboard data",
    });
  }
};
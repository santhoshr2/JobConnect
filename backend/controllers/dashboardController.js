const Application = require("../models/Application");
const Job = require("../models/Job");

// Job Seeker Dashboard
const getJobSeekerDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all applications of logged-in job seeker
    const applications = await Application.find({
      applicant: userId,
    })
      .populate("job", "title location jobType salary company")
      .populate("recruiter", "name email")
      .sort({ appliedAt: -1 });

    // Application Statistics
    const totalApplications = applications.length;

    const pendingApplications = applications.filter(
      (app) => app.status === "Pending"
    ).length;

    const reviewedApplications = applications.filter(
      (app) => app.status === "Reviewed"
    ).length;

    const shortlistedApplications = applications.filter(
      (app) => app.status === "Shortlisted"
    ).length;

    const rejectedApplications = applications.filter(
      (app) => app.status === "Rejected"
    ).length;

    const acceptedApplications = applications.filter(
      (app) => app.status === "Accepted"
    ).length;

    res.status(200).json({
      success: true,
      message: "Job Seeker Dashboard loaded successfully",

      dashboard: {
        user: req.user.name,
        role: req.user.role,

        statistics: {
          totalApplications,
          pendingApplications,
          reviewedApplications,
          shortlistedApplications,
          rejectedApplications,
          acceptedApplications,
        },

        applications,
      },
    });
  } catch (error) {
    console.error("Job Seeker Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load Job Seeker Dashboard",
    });
  }
};

// Recruiter Dashboard
const getRecruiterDashboard = async (req, res) => {
  try {
    const recruiterId = req.user._id;

    // Get recruiter's jobs
    const jobs = await Job.find({
      recruiter: recruiterId,
    }).sort({ createdAt: -1 });

    // Get recruiter's applications
    const applications = await Application.find({
      recruiter: recruiterId,
    })
      .populate("job", "title location jobType")
      .populate("applicant", "name email phone")
      .sort({ appliedAt: -1 });

    // Calculate statistics
    const totalJobs = jobs.length;

    const activeJobs = jobs.filter(
      (job) => job.status === "Active"
    ).length;

    const closedJobs = jobs.filter(
      (job) => job.status === "Closed"
    ).length;

    const totalApplicants = applications.length;

    const pendingApplications = applications.filter(
      (app) => app.status === "Pending"
    ).length;

    const shortlistedApplications = applications.filter(
      (app) => app.status === "Shortlisted"
    ).length;

    const rejectedApplications = applications.filter(
      (app) => app.status === "Rejected"
    ).length;

    res.status(200).json({
      success: true,
      message: "Recruiter Dashboard loaded successfully",

      dashboard: {
        user: req.user.name,
        role: req.user.role,

        statistics: {
          totalJobs,
          activeJobs,
          closedJobs,
          totalApplicants,
          pendingApplications,
          shortlistedApplications,
          rejectedApplications,
        },

        jobs,
        applications,
      },
    });
  } catch (error) {
    console.error("Recruiter Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load Recruiter Dashboard",
    });
  }
};

// Admin Dashboard
const getAdminDashboard = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Welcome to Admin Dashboard",
      dashboard: {
        user: req.user.name,
        role: req.user.role,
        features: [
          "Manage Users",
          "Manage Recruiters",
          "Manage Jobs",
          "Manage Applications",
          "View Statistics",
        ],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load Admin Dashboard",
    });
  }
};

module.exports = {
  getJobSeekerDashboard,
  getRecruiterDashboard,
  getAdminDashboard,
};
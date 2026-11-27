const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Company = require("../models/Company");

// Admin - Get All Users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Get All Recruiters
const getAllRecruiters = async (req, res, next) => {
  try {
    const recruiters = await User.find({
      role: "recruiter",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: recruiters.length,
      recruiters,
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Get All Companies
const getAllCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find()
      .populate("recruiter", "name email phone isActive")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: companies.length,
      companies,
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Get All Jobs
const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find()
      .populate("company", "name logo location industry")
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Get All Applications
const getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate("applicant", "name email phone")
      .populate("job", "title location jobType")
      .populate("recruiter", "name email")
      .sort({ appliedAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Block / Unblock User
const updateUserStatus = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { isActive } = req.body;

    // Validate status
    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
    }

    // Find user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prevent blocking admin accounts
    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin accounts cannot be blocked",
      });
    }

    // Update user status
    user.isActive = isActive;

    await user.save();

    res.status(200).json({
      success: true,
      message: isActive
        ? "User unblocked successfully"
        : "User blocked successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};
// Admin - Dashboard Statistics
const getAdminStatistics = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalJobSeekers,
      totalRecruiters,
      totalJobs,
      activeJobs,
      totalApplications,
      pendingApplications,
      shortlistedApplications,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "jobseeker" }),
      User.countDocuments({ role: "recruiter" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "Active" }),
      Application.countDocuments(),
      Application.countDocuments({ status: "Pending" }),
      Application.countDocuments({ status: "Shortlisted" }),
    ]);

    res.status(200).json({
      success: true,
      statistics: {
        totalUsers,
        totalJobSeekers,
        totalRecruiters,
        totalJobs,
        activeJobs,
        totalApplications,
        pendingApplications,
        shortlistedApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin - Reports & Analytics
const getAdminAnalytics = async (req, res, next) => {
  try {
    // Last 6 months
    const startDate = new Date();
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);
    startDate.setMonth(startDate.getMonth() - 5);

    // Monthly aggregation helper
    const getMonthlyData = async (Model, dateField) => {
      return Model.aggregate([
        {
          $match: {
            [dateField]: { $gte: startDate },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: `$${dateField}` },
              month: { $month: `$${dateField}` },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
      ]);
    };

    const [
      monthlyUsers,
      monthlyJobs,
      monthlyApplications,
      monthlyCompanies,
      applicationStatuses,
    ] = await Promise.all([
      getMonthlyData(User, "createdAt"),
      getMonthlyData(Job, "createdAt"),
      getMonthlyData(Application, "appliedAt"),
      getMonthlyData(Company, "createdAt"),
      Application.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    // Generate last 6 months
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(startDate);
      date.setMonth(startDate.getMonth() + (5 - i));

      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const findCount = (data) => {
        const item = data.find(
          (entry) =>
            entry._id.year === year &&
            entry._id.month === month
        );

        return item ? item.count : 0;
      };

      months.push({
        month: date.toLocaleString("en-US", {
          month: "short",
        }),
        year,
        users: findCount(monthlyUsers),
        jobs: findCount(monthlyJobs),
        applications: findCount(monthlyApplications),
        companies: findCount(monthlyCompanies),
      });
    }

    const statusCounts = {
      Pending: 0,
      Reviewed: 0,
      Shortlisted: 0,
      Rejected: 0,
      Accepted: 0,
    };

    applicationStatuses.forEach((item) => {
      if (Object.prototype.hasOwnProperty.call(statusCounts, item._id)) {
        statusCounts[item._id] = item.count;
      }
    });

    res.status(200).json({
      success: true,
      analytics: {
        monthly: months,
        applicationStatuses: statusCounts,
      },
    });
  } catch (error) {
    next(error);
  }
};

const adminDeleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      res.status(404);
      throw new Error("Job not found");
    }

    // Delete related applications
    await Application.deleteMany({ job: job._id });

    // Delete job
    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job and related applications deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      res.status(400);
      return next(new Error("Invalid job ID"));
    }

    next(error);
  }
};
module.exports = {
  getAllUsers,
  getAllRecruiters,
  getAllCompanies,
  getAllJobs,
  getAllApplications,
  updateUserStatus,
  getAdminStatistics,
  getAdminAnalytics,
  adminDeleteJob,
};
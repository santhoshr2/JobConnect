const Job = require("../models/Job");
const Company = require("../models/Company");

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Recruiter
const createJob = async (req, res, next) => {
  try {
    const {
      title,
      description,
      jobType,
      category,
      location,
      salary,
      experience,
      skills,
      vacancies,
      applicationDeadline,
      status,
    } = req.body;

    // Validate required fields
    if (
      !title ||
      !description ||
      !jobType ||
      !category ||
      !location ||
      !applicationDeadline
    ) {
      res.status(400);
      throw new Error("Please provide all required job details");
    }

    // Find recruiter's company
    const company = await Company.findOne({
      recruiter: req.user._id,
    });

    if (!company) {
      res.status(404);
      throw new Error("Please create your company profile first");
    }

    // Validate application deadline
    const deadline = new Date(applicationDeadline);

    if (Number.isNaN(deadline.getTime())) {
      res.status(400);
      throw new Error("Invalid application deadline");
    }

    // Create job
    const job = await Job.create({
      title,
      description,
      company: company._id,
      recruiter: req.user._id,
      jobType,
      category,
      location,
      salary,
      experience,
      skills,
      vacancies,
      applicationDeadline: deadline,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all active jobs with search and filters
// @route   GET /api/jobs
// @access  Public
const getAllJobs = async (req, res, next) => {
  try {
    const {
      keyword,
      location,
      jobType,
      category,
      experience,
      skills,
    } = req.query;

    const filter = {
      status: "Active",
      applicationDeadline: { $gte: new Date() },
    };

    // Search by job title, description, or category
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
      ];
    }

    // Filter by location
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    // Filter by job type
    if (jobType) {
      filter.jobType = jobType;
    }

    // Filter by category
    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    // Filter by experience
    if (experience) {
      filter.experience = experience;
    }

    // Filter by skills
    if (skills) {
      const skillList = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      if (skillList.length > 0) {
        filter.skills = {
          $in: skillList.map(
            (skill) => new RegExp(skill, "i")
          ),
        };
      }
    }

    const jobs = await Job.find(filter)
      .populate("company", "name logo location industry")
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
// @desc    Get single job details
// @route   GET /api/jobs/:id
// @access  Public
const getSingleJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("company", "name logo description website industry location")
      .populate("recruiter", "name email");

    if (!job || job.status !== "Active") {
      res.status(404);
      throw new Error("Job not found");
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    if (error.name === "CastError") {
      res.status(404);
      return next(new Error("Invalid job ID"));
    }

    next(error);
  }
};
// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Recruiter
const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error("Job not found");
    }

    // Check job ownership
    if (job.recruiter.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("You are not authorized to update this job");
    }

    const allowedFields = [
      "title",
      "description",
      "jobType",
      "category",
      "location",
      "salary",
      "experience",
      "skills",
      "vacancies",
      "applicationDeadline",
      "status",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    const updatedJob = await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (error) {
    if (error.name === "CastError") {
      res.status(404);
      return next(new Error("Invalid job ID"));
    }

    next(error);
  }
};
// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Recruiter
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error("Job not found");
    }

    // Check job ownership
    if (job.recruiter.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("You are not authorized to delete this job");
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      res.status(404);
      return next(new Error("Invalid job ID"));
    }

    next(error);
  }
};


module.exports = {
  createJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob
};
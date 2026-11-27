const Company = require("../models/Company");

// @desc    Create company profile
// @route   POST /api/companies
// @access  Recruiter
const createCompany = async (req, res, next) => {
  try {
    const {
      name,
      logo,
      description,
      website,
      industry,
      location,
      email,
    } = req.body;

    if (!name || !name.trim()) {
      res.status(400);
      throw new Error("Company name is required");
    }

    const existingCompany = await Company.findOne({
      recruiter: req.user._id,
    });

    if (existingCompany) {
      res.status(400);
      throw new Error("You have already created a company profile");
    }

    const company = await Company.create({
      name,
      logo: logo || "",
      description,
      website,
      industry,
      location,
      email,
      recruiter: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Company created successfully",
      company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recruiter's company
// @route   GET /api/companies/my-company
// @access  Recruiter
const getMyCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      recruiter: req.user._id,
    });

    if (!company) {
      res.status(404);
      throw new Error("Company profile not found");
    }

    res.status(200).json({
      success: true,
      company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update company profile
// @route   PUT /api/companies/my-company
// @access  Recruiter
const updateCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      recruiter: req.user._id,
    });

    if (!company) {
      res.status(404);
      throw new Error("Company profile not found");
    }

    const {
      name,
      logo,
      description,
      website,
      industry,
      location,
      email,
    } = req.body;

    if (name !== undefined && !name.trim()) {
      res.status(400);
      throw new Error("Company name cannot be empty");
    }

    company.name = name ?? company.name;
    company.logo = logo ?? company.logo;
    company.description = description ?? company.description;
    company.website = website ?? company.website;
    company.industry = industry ?? company.industry;
    company.location = location ?? company.location;
    company.email = email ?? company.email;

    const updatedCompany = await company.save();

    res.status(200).json({
      success: true,
      message: "Company profile updated successfully",
      company: updatedCompany,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCompany,
  getMyCompany,
  updateCompany,
};
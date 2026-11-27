const User = require("../models/User")
const getMyProfile = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        phone: req.user.phone,
        profileImage: req.user.profileImage,
        resume: req.user.resume,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
};
// Update User Profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, skills, experience, education } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (name !== undefined) user.name = name.trim();
    if (phone !== undefined) user.phone = phone;
    if (skills !== undefined) {
      user.skills = Array.isArray(skills) ? skills : [];
    }
    if (experience !== undefined) user.experience = experience;
    if (education !== undefined) user.education = education;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        profileImage: updatedUser.profileImage,
        resume: updatedUser.resume,
        skills: updatedUser.skills,
        experience: updatedUser.experience,
        education: updatedUser.education,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { 
  getMyProfile,
  updateProfile
 };
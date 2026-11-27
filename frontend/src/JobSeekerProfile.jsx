import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Phone,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  Save,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function JobSeekerProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    education: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("jobconnect_token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_URL}/users/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = response.data.user;

        setFormData({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          skills: Array.isArray(user.skills) ? user.skills.join(", ") : "",
          experience: user.experience || "",
          education: user.education || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const response = await axios.put(
        `${API_URL}/users/profile`,
        {
          name: formData.name,
          phone: formData.phone,
          skills: formData.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
          experience: formData.experience,
          education: formData.education,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const updatedUser = response.data.user;

      const storedUser = JSON.parse(
        localStorage.getItem("jobconnect_user") || "{}",
      );

      localStorage.setItem(
        "jobconnect_user",
        JSON.stringify({
          ...storedUser,
          name: updatedUser.name,
          phone: updatedUser.phone,
          skills: updatedUser.skills,
          experience: updatedUser.experience,
          education: updatedUser.education,
        }),
      );

      window.dispatchEvent(new Event("auth-change"));

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Profile update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <RefreshCw className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/jobseeker/dashboard")}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-blue-600 px-6 py-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-4 rounded-full">
                <User size={32} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">My Profile</h1>
                <p className="text-blue-100 mt-1">
                  Manage your professional information
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            {message && (
              <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-5">
                {message}
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-5">
                {error}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full border border-slate-200 bg-slate-100 rounded-lg pl-10 pr-4 py-3 text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Experience
                </label>

                <div className="relative">
                  <BriefcaseBusiness
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Fresher / 2 Years"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Skills
                </label>

                <div className="relative">
                  <Code
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="JavaScript, React, Node.js, MongoDB"
                  />
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Separate multiple skills using commas.
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Education
                </label>

                <div className="relative">
                  <GraduationCap
                    className="absolute left-3 top-3 text-slate-400"
                    size={19}
                  />

                  <textarea
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    rows="3"
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your educational qualification"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-7 py-3 rounded-lg font-semibold"
              >
                {saving ? (
                  <>
                    <RefreshCw className="animate-spin" size={18} />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Profile
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default JobSeekerProfile;

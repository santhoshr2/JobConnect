import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  GraduationCap,
  Code,
  Save,
  ArrowLeft,
  Loader2,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function RecruiterProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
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
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/users/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const user = response.data.user;

      setProfile({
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

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.put(
        `${API_URL}/users/profile`,
        {
          name: profile.name,
          phone: profile.phone,
          skills: profile.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
          experience: profile.experience,
          education: profile.education,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const updatedUser = response.data.user;

      if (updatedUser) {
        const existingUser = JSON.parse(
          localStorage.getItem("jobconnect_user") || "{}",
        );

        localStorage.setItem(
          "jobconnect_user",
          JSON.stringify({
            ...existingUser,
            ...updatedUser,
          }),
        );

        window.dispatchEvent(new Event("auth-change"));
      }

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-blue-600" size={35} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/recruiter/dashboard")}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-blue-700 px-6 py-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-4 rounded-full">
                <UserRound size={35} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">Recruiter Profile</h1>
                <p className="text-blue-100 mt-1">
                  Manage your professional information
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            {message && (
              <div className="mb-5 bg-green-50 text-green-700 border border-green-200 p-3 rounded-lg">
                {message}
              </div>
            )}

            {error && (
              <div className="mb-5 bg-red-50 text-red-700 border border-red-200 p-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className="w-full border rounded-lg pl-11 pr-4 py-3 bg-gray-100 text-gray-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Experience
                </label>

                <div className="relative">
                  <BriefcaseBusiness
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="e.g. 3 Years"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Skills
                </label>

                <div className="relative">
                  <Code
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <input
                    type="text"
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Separate multiple skills using commas.
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Education
                </label>

                <div className="relative">
                  <GraduationCap
                    className="absolute left-3 top-3 text-gray-400"
                    size={19}
                  />

                  <textarea
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    rows="3"
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    placeholder="Enter your education details"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-lg font-semibold disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 className="animate-spin" size={19} />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={19} />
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

export default RecruiterProfile;

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";

const API_URL = "http://localhost:5000/api";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    jobType: "Full-Time",
    category: "",
    location: "",
    salary: {
      min: "",
      max: "",
      currency: "INR",
    },
    experience: "Fresher",
    skills: "",
    vacancies: 1,
    applicationDeadline: "",
    status: "Active",
  });

  const token = localStorage.getItem("jobconnect_token");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(`${API_URL}/jobs/${id}`);

        const job = response.data.job;

        setFormData({
          title: job.title || "",
          description: job.description || "",
          jobType: job.jobType || "Full-Time",
          category: job.category || "",
          location: job.location || "",
          salary: {
            min: job.salary?.min ?? "",
            max: job.salary?.max ?? "",
            currency: job.salary?.currency || "INR",
          },
          experience: job.experience || "Fresher",
          skills: Array.isArray(job.skills) ? job.skills.join(", ") : "",
          vacancies: job.vacancies || 1,
          applicationDeadline: job.applicationDeadline
            ? new Date(job.applicationDeadline).toISOString().split("T")[0]
            : "",
          status: job.status || "Active",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "salaryMin" || name === "salaryMax") {
      setFormData((prev) => ({
        ...prev,
        salary: {
          ...prev.salary,
          [name === "salaryMin" ? "min" : "max"]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const jobData = {
        ...formData,
        salary: {
          min: Number(formData.salary.min),
          max: Number(formData.salary.max),
          currency: formData.salary.currency,
        },
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        vacancies: Number(formData.vacancies),
      };

      await axios.put(`${API_URL}/jobs/${id}`, jobData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess("Job updated successfully!");

      setTimeout(() => {
        navigate("/recruiter/manage-jobs");
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update job.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading job details...
      </div>
    );
  }

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/recruiter/manage-jobs")}
          className="flex items-center gap-2 text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Manage Jobs
        </button>

        <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Job</h1>

          <p className="text-gray-500 mb-8">Update your job posting details.</p>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-medium mb-2">Job Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className={inputClass}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium mb-2">Job Type</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Full-Time</option>
                  <option>Part-Time</option>
                  <option>Internship</option>
                  <option>Contract</option>
                </select>
              </div>

              <div>
                <label className="block font-medium mb-2">Category</label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-2">Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium mb-2">
                  Minimum Salary (INR)
                </label>
                <input
                  type="number"
                  name="salaryMin"
                  value={formData.salary.min}
                  onChange={handleChange}
                  className={inputClass}
                  min="0"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Maximum Salary (INR)
                </label>
                <input
                  type="number"
                  name="salaryMax"
                  value={formData.salary.max}
                  onChange={handleChange}
                  className={inputClass}
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-2">Experience</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Fresher</option>
                <option>0-1 Years</option>
                <option>1-3 Years</option>
                <option>3-5 Years</option>
                <option>5+ Years</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Skills (comma separated)
              </label>
              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                className={inputClass}
                placeholder="React, Node.js, MongoDB"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium mb-2">Vacancies</label>
                <input
                  type="number"
                  name="vacancies"
                  value={formData.vacancies}
                  onChange={handleChange}
                  min="1"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Application Deadline
                </label>
                <input
                  type="date"
                  name="applicationDeadline"
                  value={formData.applicationDeadline}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-2">Job Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-semibold"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Update Job"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditJob;

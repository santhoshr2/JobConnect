import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Send, LoaderCircle } from "lucide-react";

const API_URL = "http://localhost:5000/api";

const RecruiterPostJob = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const token = localStorage.getItem("jobconnect_token");

      const response = await axios.get(`${API_URL}/companies/my-company`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCompany(response.data.company || response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Please create your company profile first.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSalaryChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      salary: {
        ...prev.salary,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const token = localStorage.getItem("jobconnect_token");

      const jobData = {
        ...formData,
        company: company._id,
        salary: {
          min: Number(formData.salary.min) || 0,
          max: Number(formData.salary.max) || 0,
          currency: formData.salary.currency,
        },
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        vacancies: Number(formData.vacancies),
      };

      const response = await axios.post(`${API_URL}/jobs`, jobData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage(response.data.message || "Job posted successfully!");

      setTimeout(() => {
        navigate("/recruiter/dashboard");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to post job. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoaderCircle size={40} className="animate-spin text-blue-600" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="rounded-xl bg-white p-8 text-center shadow-md">
          <h2 className="mb-3 text-xl font-bold text-slate-800">
            Company Profile Required
          </h2>

          <p className="mb-5 text-slate-500">
            Please create your company profile before posting a job.
          </p>

          <button
            onClick={() => navigate("/recruiter/company")}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Create Company Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="mb-2 font-semibold text-blue-600">RECRUITER PORTAL</p>

          <h1 className="text-3xl font-bold text-slate-800">Post a New Job</h1>

          <p className="mt-2 text-slate-500">
            Find talented candidates for your company.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          {/* Company */}
          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-sm font-medium text-blue-600">Posting Company</p>

            <h3 className="mt-1 text-lg font-bold text-slate-800">
              {company.name}
            </h3>
          </div>

          {/* Job Title */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Title *
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g. MERN Stack Developer"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Description *
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Describe the job responsibilities..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Job Type */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Type *
            </label>

            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            >
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Category *
            </label>

            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              placeholder="e.g. Software Development"
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          {/* Location */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Location *
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="e.g. Puducherry"
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          {/* Salary */}
          <div>
            <label className="mb-3 block text-sm font-semibold">
              Salary Range (INR)
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="number"
                name="min"
                value={formData.salary.min}
                onChange={handleSalaryChange}
                min="0"
                placeholder="Minimum Salary"
                className="w-full rounded-lg border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                name="max"
                value={formData.salary.max}
                onChange={handleSalaryChange}
                min="0"
                placeholder="Maximum Salary"
                className="w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Experience Level *
            </label>

            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            >
              <option value="Fresher">Fresher</option>
              <option value="0-1 Years">0-1 Years</option>
              <option value="1-3 Years">1-3 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
          </div>

          {/* Skills */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Required Skills *
            </label>

            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              required
              placeholder="React, Node.js, MongoDB, Express"
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />

            <p className="mt-1 text-xs text-slate-500">
              Separate skills using commas.
            </p>
          </div>

          {/* Vacancies */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Number of Vacancies *
            </label>

            <input
              type="number"
              name="vacancies"
              value={formData.vacancies}
              onChange={handleChange}
              min="1"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Application Deadline *
            </label>

            <input
              type="date"
              name="applicationDeadline"
              value={formData.applicationDeadline}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Job Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            >
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          {message && (
            <p className="rounded-lg bg-green-100 p-3 text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
          >
            {saving ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Send size={20} />
                Publish Job
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RecruiterPostJob;

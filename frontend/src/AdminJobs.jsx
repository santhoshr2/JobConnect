import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  RefreshCw,
  MapPin,
  Building2,
  Calendar,
  Filter,
  Trash2,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch All Jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("jobconnect_token");

      if (!token) {
        throw new Error("Admin login token not found. Please login again.");
      }

      const response = await axios.get(`${API_URL}/admin/jobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          _t: Date.now(),
        },
      });

      if (response.data.success) {
        setJobs(response.data.jobs || []);
      } else {
        setJobs([]);
        setError("Unable to fetch jobs.");
      }
    } catch (err) {
      console.error("ADMIN JOBS ERROR:", err.response?.data || err.message);

      setError(
        err.response?.data?.message || err.message || "Unable to load jobs.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Delete Job
  const handleDeleteJob = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job? All related applications will also be deleted.",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("jobconnect_token");

      const response = await axios.delete(`${API_URL}/admin/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));

        alert("Job deleted successfully!");
      }
    } catch (err) {
      console.error("DELETE JOB ERROR:", err.response?.data || err.message);

      alert(err.response?.data?.message || "Unable to delete job.");
    }
  };

  // Search and Filter
  const filteredJobs = jobs.filter((job) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      job.title?.toLowerCase().includes(keyword) ||
      job.company?.name?.toLowerCase().includes(keyword) ||
      job.location?.toLowerCase().includes(keyword);

    const matchesStatus = statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Status Colors
  const statusStyle = (status) => {
    if (status === "Active") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Closed") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Jobs Management
            </h1>

            <p className="mt-2 text-slate-500">
              View and monitor all jobs posted on JobConnect.
            </p>
          </div>

          <button
            onClick={fetchJobs}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Refresh Jobs
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Jobs</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {jobs.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Active Jobs</p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {jobs.filter((job) => job.status === "Active").length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Closed Jobs</p>

            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {jobs.filter((job) => job.status === "Closed").length}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search job title, company or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative md:w-56">
            <Filter
              className="absolute left-3 top-3 text-slate-400"
              size={18}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Jobs Table */}
        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            Loading jobs...
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white p-10 text-center text-red-600">
            {error}

            <button
              onClick={fetchJobs}
              className="ml-3 font-semibold text-blue-600"
            >
              Retry
            </button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            No jobs found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-[1000px] text-left">
              <thead className="bg-slate-100 text-sm text-slate-600">
                <tr>
                  <th className="p-4">Job Details</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Recruiter</th>
                  <th className="p-4">Job Type</th>
                  <th className="p-4">Posted Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job) => (
                  <tr
                    key={job._id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-4">
                      <div className="font-semibold text-slate-800">
                        {job.title}
                      </div>

                      <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                        <MapPin size={14} />
                        {job.location}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Building2 size={17} className="text-slate-400" />
                        {job.company?.name || "N/A"}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-medium text-slate-700">
                        {job.recruiter?.name || "N/A"}
                      </div>

                      <div className="text-xs text-slate-500">
                        {job.recruiter?.email || ""}
                      </div>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {job.jobType || "N/A"}
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Calendar size={15} />

                        {job.createdAt
                          ? new Date(job.createdAt).toLocaleDateString()
                          : "N/A"}
                      </div>
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(job.status)}`}
                      >
                        {job.status}
                      </span>
                    </td>

                    {/* Delete Action */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDeleteJob(job._id)}
                        className="inline-flex items-center justify-center rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-200"
                        title="Delete Job"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Count */}
        <p className="mt-4 text-sm text-slate-500">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </p>
      </div>
    </div>
  );
}

export default AdminJobs;

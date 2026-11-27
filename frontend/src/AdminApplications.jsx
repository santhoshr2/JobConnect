import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  RefreshCw,
  Briefcase,
  User,
  Building2,
  Calendar,
  Filter,
  Mail,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch All Applications
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("jobconnect_token");

      if (!token) {
        throw new Error("Admin login token not found. Please login again.");
      }

      const response = await axios.get(`${API_URL}/admin/applications`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          _t: Date.now(),
        },
      });

      console.log("ADMIN APPLICATIONS RESPONSE:", response.data);

      if (response.data.success) {
        setApplications(response.data.applications || []);
      } else {
        setApplications([]);
        setError("Unable to fetch applications.");
      }
    } catch (err) {
      console.error(
        "ADMIN APPLICATIONS ERROR:",
        err.response?.data || err.message,
      );

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load applications.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Status Colors
  const statusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Reviewed":
        return "bg-blue-100 text-blue-700";
      case "Shortlisted":
        return "bg-purple-100 text-purple-700";
      case "Accepted":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  // Search and Filter
  const filteredApplications = applications.filter((application) => {
    const keyword = search.toLowerCase();

    const applicantName = application.applicant?.name?.toLowerCase() || "";

    const applicantEmail = application.applicant?.email?.toLowerCase() || "";

    const jobTitle = application.job?.title?.toLowerCase() || "";

    const companyName = application.job?.company?.name?.toLowerCase() || "";

    const matchesSearch =
      applicantName.includes(keyword) ||
      applicantEmail.includes(keyword) ||
      jobTitle.includes(keyword) ||
      companyName.includes(keyword);

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Applications Management
            </h1>

            <p className="mt-2 text-slate-500">
              View and monitor all job applications on JobConnect.
            </p>
          </div>

          <button
            onClick={fetchApplications}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Refresh Applications
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Applications</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {applications.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Pending</p>

            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {applications.filter((app) => app.status === "Pending").length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Reviewed</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {applications.filter((app) => app.status === "Reviewed").length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Shortlisted</p>

            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              {
                applications.filter((app) => app.status === "Shortlisted")
                  .length
              }
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Accepted</p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {applications.filter((app) => app.status === "Accepted").length}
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
              placeholder="Search applicant, email, job or company..."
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
              <option value="Pending">Pending</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Applications Table */}
        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            Loading applications...
          </div>
        ) : error ? (
          <div className="rounded-xl bg-white p-10 text-center text-red-600">
            {error}

            <button
              onClick={fetchApplications}
              className="ml-3 font-semibold text-blue-600"
            >
              Retry
            </button>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            No applications found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-100 text-sm text-slate-600">
                <tr>
                  <th className="p-4">Applicant</th>
                  <th className="p-4">Job Details</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Recruiter</th>
                  <th className="p-4">Applied Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Resume</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((application) => (
                  <tr
                    key={application._id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    {/* Applicant */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <User size={17} className="text-slate-400" />

                        <span className="font-semibold text-slate-800">
                          {application.applicant?.name || "N/A"}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <Mail size={13} />
                        {application.applicant?.email || "N/A"}
                      </div>
                    </td>

                    {/* Job */}
                    <td className="p-4">
                      <div className="flex items-center gap-2 font-medium text-slate-800">
                        <Briefcase size={16} className="text-slate-400" />
                        {application.job?.title || "Job Deleted"}
                      </div>
                    </td>

                    {/* Company */}
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Building2 size={16} className="text-slate-400" />
                        {application.job?.company?.name || "N/A"}
                      </div>
                    </td>

                    {/* Recruiter */}
                    <td className="p-4">
                      <div className="font-medium text-slate-700">
                        {application.recruiter?.name || "N/A"}
                      </div>

                      <div className="text-xs text-slate-500">
                        {application.recruiter?.email || ""}
                      </div>
                    </td>

                    {/* Applied Date */}
                    <td className="p-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Calendar size={15} />

                        {application.appliedAt
                          ? new Date(application.appliedAt).toLocaleDateString()
                          : application.createdAt
                            ? new Date(
                                application.createdAt,
                              ).toLocaleDateString()
                            : "N/A"}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(application.status)}`}
                      >
                        {application.status || "Pending"}
                      </span>
                    </td>

                    {/* Resume */}
                    <td className="p-4">
                      {application.resume ? (
                        <a
                          href={application.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          View Resume
                        </a>
                      ) : (
                        <span className="text-sm text-slate-400">
                          Not Available
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Count */}
        <p className="mt-4 text-sm text-slate-500">
          Showing {filteredApplications.length} of {applications.length}{" "}
          applications
        </p>
      </div>
    </div>
  );
}

export default AdminApplications;

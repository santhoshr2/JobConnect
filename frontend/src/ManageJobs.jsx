import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("jobconnect_token");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/dashboard/recruiter`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(response.data.dashboard.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      await axios.put(
        `${API_URL}/jobs/${jobId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setMessage("Job status updated successfully!");
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update job status.");
    }
  };

  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));

      setMessage("Job deleted successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete job.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold text-gray-600">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Jobs</h1>
            <p className="text-gray-500 mt-2">
              View, update and manage your job postings.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            <Plus size={18} />
            Post New Job
          </Link>
        </div>

        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-5 border-b flex justify-between items-center">
            <h2 className="font-bold text-xl text-gray-800">
              Your Job Listings ({jobs.length})
            </h2>

            <button
              onClick={fetchJobs}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-16">
              <BriefcaseBusiness
                size={48}
                className="mx-auto text-gray-300 mb-4"
              />

              <h3 className="text-xl font-semibold text-gray-700">
                No Jobs Posted Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Start by publishing your first job.
              </p>

              <Link
                to="/recruiter/post-job"
                className="inline-flex items-center gap-2 mt-5 bg-blue-600 text-white px-5 py-3 rounded-lg"
              >
                <Plus size={18} />
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100 text-gray-600 text-sm">
                  <tr>
                    <th className="p-4">Job Details</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Job Type</th>
                    <th className="p-4">Applicants</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr key={job._id} className="border-t hover:bg-gray-50">
                      <td className="p-4">
                        <p className="font-semibold text-gray-900">
                          {job.title}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          {job.category}
                        </p>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <MapPin size={15} />
                          {job.location}
                        </div>
                      </td>

                      <td className="p-4 text-gray-600">{job.jobType}</td>

                      <td className="p-4 text-gray-700">
                        {job.applicantsCount ?? 0}
                      </td>

                      <td className="p-4">
                        <select
                          value={job.status}
                          onChange={(e) =>
                            handleStatusChange(job._id, e.target.value)
                          }
                          className="border rounded-lg px-3 py-2 text-sm outline-none"
                        >
                          <option value="Active">Active</option>
                          <option value="Draft">Draft</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <Link
                            to={`/recruiter/edit-job/${job._id}`}
                            className="text-blue-600 hover:text-blue-800"
                            title="Edit Job"
                          >
                            <Pencil size={18} />
                          </Link>

                          <button
                            onClick={() => handleDelete(job._id)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete Job"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageJobs;

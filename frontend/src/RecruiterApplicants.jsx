import { useEffect, useState } from "react";
import axios from "axios";
import { Users, MapPin, Calendar, FileText, RefreshCw } from "lucide-react";

const API_URL = "http://localhost:5000/api";

function RecruiterApplicants() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("All");

  const token = localStorage.getItem("jobconnect_token");

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/dashboard/recruiter`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setApplications(response.data.dashboard.applications || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      setError("");
      setMessage("");

      await axios.put(
        `${API_URL}/applications/${applicationId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setApplications((prev) =>
        prev.map((application) =>
          application._id === applicationId
            ? { ...application, status: newStatus }
            : application,
        ),
      );

      setMessage("Application status updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update application status.",
      );
    }
  };

  const filteredApplications =
    filter === "All"
      ? applications
      : applications.filter((application) => application.status === filter);

  const statusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Reviewed: "bg-blue-100 text-blue-700",
      Shortlisted: "bg-purple-100 text-purple-700",
      Rejected: "bg-red-100 text-red-700",
      Accepted: "bg-green-100 text-green-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold text-gray-600">
          Loading applicants...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Job Applicants</h1>
            <p className="text-gray-500 mt-2">
              Review and manage applications received for your jobs.
            </p>
          </div>

          <button
            onClick={fetchApplicants}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {["All", "Pending", "Reviewed", "Shortlisted", "Rejected"].map(
            (status) => {
              const count =
                status === "All"
                  ? applications.length
                  : applications.filter((app) => app.status === status).length;

              return (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`p-4 rounded-xl border text-left ${
                    filter === status
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <p className="text-sm">{status}</p>
                  <p className="text-2xl font-bold mt-1">{count}</p>
                </button>
              );
            },
          )}
        </div>

        {filteredApplications.length === 0 ? (
          <div className="bg-white rounded-xl border p-12 text-center">
            <Users size={48} className="mx-auto text-gray-300 mb-4" />

            <h2 className="text-xl font-bold text-gray-700">
              No Applicants Found
            </h2>

            <p className="text-gray-500 mt-2">
              There are no applications under this category.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredApplications.map((application) => {
              const applicant = application.applicant || {};
              const job = application.job || {};

              return (
                <div
                  key={application._id}
                  className="bg-white rounded-xl border shadow-sm p-5 md:p-6"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-5">
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-900">
                        {applicant.name || "Applicant"}
                      </h2>

                      <p className="text-gray-500 mt-1">
                        {applicant.email || "Email unavailable"}
                      </p>

                      <p className="text-gray-500 mt-1">
                        Phone: {applicant.phone || "Not provided"}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <FileText size={15} />
                          {job.title || "Job"}
                        </span>

                        <span className="flex items-center gap-1">
                          <MapPin size={15} />
                          {job.location || "Location unavailable"}
                        </span>

                        <span className="flex items-center gap-1">
                          <Calendar size={15} />
                          {application.appliedAt
                            ? new Date(
                                application.appliedAt,
                              ).toLocaleDateString()
                            : "Date unavailable"}
                        </span>
                      </div>

                      {application.coverLetter && (
                        <div className="mt-4 bg-gray-50 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-700 mb-1">
                            Cover Letter
                          </h3>
                          <p className="text-gray-600 text-sm whitespace-pre-line">
                            {application.coverLetter}
                          </p>
                        </div>
                      )}

                      {application.resume && (
                        <a
                          href={application.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:text-blue-800 font-semibold"
                        >
                          <FileText size={18} />
                          View Resume
                        </a>
                      )}
                    </div>

                    <div className="md:w-52 flex flex-col gap-3">
                      <span
                        className={`inline-block text-center px-4 py-2 rounded-full text-sm font-semibold ${statusStyle(
                          application.status,
                        )}`}
                      >
                        {application.status}
                      </span>

                      <label className="text-sm font-medium text-gray-700">
                        Update Application Status
                      </label>

                      <select
                        value={application.status}
                        onChange={(e) =>
                          handleStatusChange(application._id, e.target.value)
                        }
                        className="w-full border rounded-lg px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Accepted">Accepted</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecruiterApplicants;

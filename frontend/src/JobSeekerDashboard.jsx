import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  Eye,
  ArrowLeft,
  UserRound,
} from "lucide-react";

const JobSeekerDashboard = () => {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("jobconnect_token");

        const response = await axios.get(
          "http://localhost:5000/api/dashboard/jobseeker",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-lg font-semibold text-blue-600">
        Loading Dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  const stats = dashboard.statistics;

  const cards = [
    {
      title: "Total Applications",
      value: stats.totalApplications,
      icon: BriefcaseBusiness,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: stats.pendingApplications,
      icon: Clock,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Reviewed",
      value: stats.reviewedApplications,
      icon: Eye,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Shortlisted",
      value: stats.shortlistedApplications,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Rejected",
      value: stats.rejectedApplications,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Accepted",
      value: stats.acceptedApplications,
      icon: CheckCircle,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Reviewed: "bg-purple-100 text-purple-700",
      Shortlisted: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Accepted: "bg-emerald-100 text-emerald-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Header */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 sm:p-8 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-blue-100">Job Seeker Dashboard</p>

              <h1 className="mt-2 text-3xl font-extrabold">
                Welcome, {dashboard.user}!
              </h1>

              <p className="mt-3 text-blue-100">
                Track your job applications and monitor your career progress.
              </p>
            </div>

            {/* My Profile Button */}
            <button
              onClick={() => navigate("/jobseeker/profile")}
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-md transition hover:bg-blue-50"
            >
              <UserRound size={20} />
              My Profile
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-4 ${card.color}`}>
                    <Icon size={26} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Applications Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              My Applications
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Track the status of your submitted applications.
            </p>
          </div>

          {dashboard.applications.length === 0 ? (
            <div className="p-12 text-center">
              <FileText size={48} className="mx-auto text-slate-300" />

              <h3 className="mt-4 text-lg font-bold text-slate-700">
                No Applications Yet
              </h3>

              <p className="mt-2 text-slate-500">
                Start applying for jobs to track your progress here.
              </p>

              <Link
                to="/"
                className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Job Type</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Resume</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {dashboard.applications.map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {app.job?.title || "Job Unavailable"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {app.job?.location || "-"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {app.job?.jobType || "-"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {app.appliedAt
                          ? new Date(app.appliedAt).toLocaleDateString("en-IN")
                          : "-"}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(
                            app.status,
                          )}`}
                        >
                          {app.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        {app.resume ? (
                          <a
                            href={app.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-blue-600 hover:underline"
                          >
                            View Resume
                          </a>
                        ) : (
                          "-"
                        )}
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
};

export default JobSeekerDashboard;

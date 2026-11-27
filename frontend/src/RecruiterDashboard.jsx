import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  PlusCircle,
  ClipboardList,
  Building2,
  LoaderCircle,
  UserRound,
} from "lucide-react";

const RecruiterDashboard = () => {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("jobconnect_token");

        if (!token) {
          setError("Please login to access your dashboard.");
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/dashboard/recruiter",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load Recruiter Dashboard.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const features = [
    {
      title: "Post a Job",
      description: "Create and publish new job opportunities.",
      icon: PlusCircle,
      link: "/recruiter/post-job",
    },
    {
      title: "Manage Jobs",
      description: "View, edit and manage your job postings.",
      icon: BriefcaseBusiness,
      link: "/recruiter/manage-jobs",
    },
    {
      title: "View Applicants",
      description: "Review candidates who applied for your jobs.",
      icon: Users,
      link: "/recruiter/applicants",
    },
    {
      title: "Company Profile",
      description: "Manage your company information.",
      icon: Building2,
      link: "/recruiter/company",
    },
  ];

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const token = localStorage.getItem("jobconnect_token");

      await axios.put(
        `http://localhost:5000/api/applications/${applicationId}/status`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDashboard((prev) => ({
        ...prev,
        applications: prev.applications.map((application) =>
          application._id === applicationId
            ? { ...application, status: newStatus }
            : application,
        ),
      }));
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to update application status.",
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="rounded-lg bg-red-100 px-6 py-4 text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 font-semibold text-blue-600">
              RECRUITER DASHBOARD
            </p>

            <h1 className="text-3xl font-bold text-slate-800 md:text-4xl">
              Welcome, {dashboard?.user || "Recruiter"}!
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your job postings and find the right candidates.
            </p>
          </div>

          {/* My Profile Button */}
          <button
            onClick={() => navigate("/recruiter/profile")}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <UserRound size={20} />
            My Profile
          </button>
        </div>

        {/* Recruiter Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Total Jobs",
              value: dashboard?.statistics?.totalJobs || 0,
              color: "text-blue-600",
              bg: "bg-blue-100",
            },
            {
              title: "Active Jobs",
              value: dashboard?.statistics?.activeJobs || 0,
              color: "text-green-600",
              bg: "bg-green-100",
            },
            {
              title: "Closed Jobs",
              value: dashboard?.statistics?.closedJobs || 0,
              color: "text-red-600",
              bg: "bg-red-100",
            },
            {
              title: "Total Applicants",
              value: dashboard?.statistics?.totalApplicants || 0,
              color: "text-purple-600",
              bg: "bg-purple-100",
            },
            {
              title: "Pending Applications",
              value: dashboard?.statistics?.pendingApplications || 0,
              color: "text-orange-600",
              bg: "bg-orange-100",
            },
            {
              title: "Shortlisted",
              value: dashboard?.statistics?.shortlistedApplications || 0,
              color: "text-teal-600",
              bg: "bg-teal-100",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className={`mb-4 inline-block rounded-lg p-3 ${item.bg}`}>
                <ClipboardList className={item.color} size={25} />
              </div>

              <h3 className="text-sm font-medium text-slate-500">
                {item.title}
              </h3>

              <p className={`mt-2 text-3xl font-bold ${item.color}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Applicants */}
        <div className="mb-10 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-800">
              Recent Applicants
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest candidates who applied for your jobs.
            </p>
          </div>

          {dashboard?.applications?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th className="px-6 py-4">Applicant</th>
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Update Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {dashboard.applications.slice(0, 10).map((application) => (
                    <tr key={application._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {application.applicant?.name || "Unavailable"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {application.job?.title || "Job Unavailable"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {application.applicant?.email || "N/A"}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {application.appliedAt
                          ? new Date(application.appliedAt).toLocaleDateString()
                          : "N/A"}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            application.status === "Shortlisted"
                              ? "bg-green-100 text-green-700"
                              : application.status === "Rejected"
                                ? "bg-red-100 text-red-700"
                                : application.status === "Accepted"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <select
                          value={application.status}
                          onChange={(e) =>
                            handleStatusChange(application._id, e.target.value)
                          }
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Accepted">Accepted</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center">
              <Users size={40} className="mx-auto mb-3 text-slate-300" />

              <h3 className="font-semibold text-slate-700">
                No Applicants Yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Applicants will appear here when candidates apply for your jobs.
              </p>
            </div>
          )}
        </div>

        {/* Dashboard Features */}
        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Link
                to={feature.link}
                key={index}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-lg bg-blue-100 p-3 text-blue-600">
                  <Icon size={25} />
                </div>

                <h2 className="mb-2 text-lg font-bold text-slate-800">
                  {feature.title}
                </h2>

                <p className="text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Information */}
        <div className="rounded-xl bg-blue-600 p-8 text-white">
          <ClipboardList size={35} className="mb-4" />

          <h2 className="mb-2 text-2xl font-bold">Build Your Dream Team</h2>

          <p className="max-w-2xl text-blue-100">
            Post job opportunities, review applications and connect with
            talented candidates through JobConnect.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;

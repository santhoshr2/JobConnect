import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  PlusCircle,
  ClipboardList,
  Building2,
  LoaderCircle,
  UserRound,
  ArrowUpRight,
  CalendarDays,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Clock3,
  XCircle,
  Search,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const RecruiterDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("jobconnect_token");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(`${API_URL}/dashboard/recruiter`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDashboard(data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to load recruiter dashboard.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleStatusChange = async (applicationId, status) => {
    try {
      setUpdating(applicationId);

      await axios.put(
        `${API_URL}/applications/${applicationId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDashboard((prev) => ({
        ...prev,
        recentApplicants: prev.recentApplicants?.map((app) =>
          app._id === applicationId ? { ...app, status } : app,
        ),
      }));
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to update application status",
      );
    } finally {
      setUpdating(null);
    }
  };

  const stats = [
    {
      title: "Total Jobs",
      value: dashboard?.totalJobs ?? 0,
      icon: BriefcaseBusiness,
      color: "blue",
      description: "All posted jobs",
    },
    {
      title: "Active Jobs",
      value: dashboard?.activeJobs ?? 0,
      icon: CheckCircle2,
      color: "emerald",
      description: "Currently hiring",
    },
    {
      title: "Closed Jobs",
      value: dashboard?.closedJobs ?? 0,
      icon: XCircle,
      color: "rose",
      description: "No longer active",
    },
    {
      title: "Total Applicants",
      value: dashboard?.totalApplicants ?? 0,
      icon: Users,
      color: "violet",
      description: "Candidates applied",
    },
    {
      title: "Pending",
      value: dashboard?.pendingApplications ?? 0,
      icon: Clock3,
      color: "amber",
      description: "Awaiting review",
    },
    {
      title: "Shortlisted",
      value: dashboard?.shortlistedApplications ?? 0,
      icon: TrendingUp,
      color: "cyan",
      description: "Promising candidates",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    cyan: "bg-cyan-50 text-cyan-600",
  };

  const statusStyles = {
    Pending: "bg-amber-50 text-amber-700",
    Reviewed: "bg-blue-50 text-blue-700",
    Shortlisted: "bg-violet-50 text-violet-700",
    Rejected: "bg-rose-50 text-rose-700",
    Accepted: "bg-emerald-50 text-emerald-700",
  };

  const applicants = (
    dashboard?.recentApplicants ||
    dashboard?.applications ||
    []
  ).filter((app) => {
    const name =
      app.jobSeeker?.name ||
      app.applicant?.name ||
      app.user?.name ||
      app.name ||
      "";

    const email =
      app.jobSeeker?.email ||
      app.applicant?.email ||
      app.user?.email ||
      app.email ||
      "";

    const jobTitle = app.job?.title || app.jobTitle || "";

    return `${name} ${email} ${jobTitle}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  });

  const quickActions = [
    {
      title: "Post a New Job",
      description: "Find your next great employee.",
      icon: PlusCircle,
      link: "/recruiter/post-job",
      color: "blue",
    },
    {
      title: "Manage Jobs",
      description: "Edit and manage your job listings.",
      icon: BriefcaseBusiness,
      link: "/recruiter/manage-jobs",
      color: "violet",
    },
    {
      title: "View Applicants",
      description: "Review candidate applications.",
      icon: Users,
      link: "/recruiter/applicants",
      color: "emerald",
    },
    {
      title: "Company Profile",
      description: "Manage your company information.",
      icon: Building2,
      link: "/recruiter/company",
      color: "amber",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <LoaderCircle className="mx-auto h-10 w-10 animate-spin text-blue-600" />
          <p className="mt-4 font-medium text-slate-600">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <XCircle className="mx-auto h-12 w-12 text-rose-500" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            onClick={fetchDashboard}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const recruiterName =
    typeof dashboard?.user === "string"
      ? dashboard.user
      : dashboard?.user?.name || dashboard?.recruiter?.name || "Recruiter";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-lg font-extrabold text-white shadow-lg shadow-blue-200">
              JC
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Job<span className="text-blue-600">Connect</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Recruiter Portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/recruiter/company"
              className="hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 sm:flex"
            >
              <Building2 size={17} />
              Company Profile
            </Link>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {recruiterName.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-900 px-6 py-9 shadow-xl md:px-10 md:py-12">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                <Sparkles size={14} />
                Recruiter Dashboard
              </div>

              <h2 className="text-3xl font-extrabold text-white md:text-4xl">
                Welcome back, {recruiterName}!
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 md:text-base">
                Manage your job postings, discover talented candidates, and
                build your dream team with JobConnect.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/recruiter/post-job"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
              >
                <PlusCircle size={18} />
                Post a Job
              </Link>

              <Link
                to="/recruiter/applicants"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Applicants
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Dashboard Heading */}
        <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track your recruitment performance.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500">
            <CalendarDays size={16} />
            Overview
          </div>
        </div>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      {stat.description}
                    </p>
                  </div>

                  <div className={`rounded-2xl p-3 ${colorStyles[stat.color]}`}>
                    <Icon size={23} />
                  </div>
                </div>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Everything you need to manage recruitment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.link}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`rounded-xl p-3 ${colorStyles[action.color]}`}
                    >
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    {action.title}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-slate-500">
                    {action.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Applicants */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Recent Applicants
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review and manage your latest candidates.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search applicants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56"
                />
              </div>

              <Link
                to="/recruiter/applicants"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View All
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {applicants.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                <Users size={28} className="text-slate-400" />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                No applicants found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {searchTerm
                  ? "Try searching with another keyword."
                  : "Applicants will appear here when candidates apply to your jobs."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Candidate</th>
                    <th className="px-6 py-4">Position</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Update Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {applicants.slice(0, 10).map((app) => {
                    const candidate =
                      app.jobSeeker || app.applicant || app.user || {};

                    const name = candidate.name || app.name || "Candidate";

                    const email = candidate.email || app.email || "No email";

                    const jobTitle =
                      app.job?.title || app.jobTitle || "Job Position";

                    const currentStatus = app.status || "Pending";

                    return (
                      <tr
                        key={app._id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 font-bold text-blue-700">
                              {name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-900">
                                {name}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-medium text-slate-700">
                            {jobTitle}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <span className="text-sm text-slate-500">
                            {app.createdAt
                              ? new Date(app.createdAt).toLocaleDateString(
                                  "en-IN",
                                )
                              : "N/A"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                              statusStyles[currentStatus] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {currentStatus}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <select
                              value={currentStatus}
                              disabled={updating === app._id}
                              onChange={(e) =>
                                handleStatusChange(app._id, e.target.value)
                              }
                              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 disabled:opacity-50"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Rejected">Rejected</option>
                              <option value="Accepted">Accepted</option>
                            </select>

                            {updating === app._id && (
                              <LoaderCircle
                                size={16}
                                className="animate-spin text-blue-600"
                              />
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <section className="relative mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-7 md:p-9">
          <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                Ready to find your next great hire?
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                Create a job listing and connect with talented professionals.
              </p>
            </div>

            <Link
              to="/recruiter/post-job"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
            >
              <PlusCircle size={19} />
              Create Job Post
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-sm font-semibold text-slate-700">
            JobConnect
            <span className="ml-2 font-normal text-slate-400">
              Recruiter Portal
            </span>
          </p>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} JobConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RecruiterDashboard;

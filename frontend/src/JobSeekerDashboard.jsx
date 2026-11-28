import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  XCircle,
  FileText,
  Eye,
  ArrowLeft,
  UserRound,
  Search,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Building2,
  Download,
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
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-semibold text-slate-600">
            Preparing your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <XCircle size={28} />
          </div>
          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Dashboard unavailable
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {error || "We couldn't load your dashboard right now."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const stats = dashboard.statistics || {};
  const applications = dashboard.applications || [];

  const cards = [
    {
      title: "Total Applications",
      value: stats.totalApplications ?? 0,
      icon: BriefcaseBusiness,
      accent: "bg-blue-50 text-blue-700",
      bar: "bg-blue-500",
    },
    {
      title: "Pending Review",
      value: stats.pendingApplications ?? 0,
      icon: Clock3,
      accent: "bg-amber-50 text-amber-700",
      bar: "bg-amber-500",
    },
    {
      title: "Reviewed",
      value: stats.reviewedApplications ?? 0,
      icon: Eye,
      accent: "bg-violet-50 text-violet-700",
      bar: "bg-violet-500",
    },
    {
      title: "Shortlisted",
      value: stats.shortlistedApplications ?? 0,
      icon: CheckCircle2,
      accent: "bg-emerald-50 text-emerald-700",
      bar: "bg-emerald-500",
    },
    {
      title: "Rejected",
      value: stats.rejectedApplications ?? 0,
      icon: XCircle,
      accent: "bg-rose-50 text-rose-700",
      bar: "bg-rose-500",
    },
    {
      title: "Accepted",
      value: stats.acceptedApplications ?? 0,
      icon: CheckCircle2,
      accent: "bg-teal-50 text-teal-700",
      bar: "bg-teal-500",
    },
  ];

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-amber-50 text-amber-700 ring-amber-200",
      Reviewed: "bg-violet-50 text-violet-700 ring-violet-200",
      Shortlisted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
      Accepted: "bg-teal-50 text-teal-700 ring-teal-200",
    };

    return styles[status] || "bg-slate-100 text-slate-700 ring-slate-200";
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {/* Top navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/20">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                Job<span className="text-blue-600">Connect</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Career dashboard
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/"
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-blue-700 sm:inline-flex"
            >
              <Search size={16} />
              Find Jobs
            </Link>
            <button
              onClick={() => navigate("/jobseeker/profile")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4"
            >
              <UserRound size={17} />
              <span className="hidden sm:inline">My Profile</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Welcome banner */}
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#102b65] via-[#1747a6] to-[#2563eb] px-6 py-8 text-white shadow-xl shadow-blue-900/10 sm:px-9 sm:py-10">
          <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-32 right-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-100">
                <Sparkles size={14} />
                YOUR CAREER OVERVIEW
              </div>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Welcome back, {dashboard.user}!
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Keep your job search moving. Review your applications, follow
                employer updates, and take the next step in your career.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Explore Jobs
                  <ArrowUpRight size={17} />
                </Link>
                <button
                  onClick={() => navigate("/jobseeker/profile")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <UserRound size={17} />
                  Update Profile
                </button>
              </div>
            </div>

            <div className="hidden min-w-52 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:block">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <TrendingUp size={22} />
              </div>
              <p className="mt-4 text-sm font-medium text-blue-100">
                Applications submitted
              </p>
              <p className="mt-1 text-4xl font-extrabold">
                {stats.totalApplications ?? 0}
              </p>
              <p className="mt-2 text-xs text-blue-100/80">
                Your job search at a glance
              </p>
            </div>
          </div>
        </section>

        {/* Section heading */}
        <div className="mt-9 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600">
              Performance snapshot
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Application Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at the progress of your applications.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Live application statistics
          </span>
        </div>

        {/* Statistics cards */}
        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/70"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      {card.title}
                    </p>
                    <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                      {card.value}
                    </p>
                  </div>
                  <div className={`rounded-2xl p-3.5 ${card.accent}`}>
                    <Icon size={23} strokeWidth={2.1} />
                  </div>
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${card.bar} transition-all`}
                    style={{
                      width: `${Math.min(
                        100,
                        (Number(card.value) /
                          Math.max(1, Number(stats.totalApplications) || 1)) *
                          100,
                      )}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* Applications */}
        <section className="mt-9 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <FileText size={21} />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  My Applications
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Track the latest updates from employers.
                </p>
              </div>
            </div>
            <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
              {applications.length}{" "}
              {applications.length === 1 ? "application" : "applications"}
            </span>
          </div>

          {applications.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FileText size={30} />
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                Your next opportunity starts here
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                You haven't applied for any jobs yet. Explore opportunities that
                match your skills and start building your career.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Browse available jobs
                <ArrowUpRight size={17} />
              </Link>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] text-left">
                  <thead className="bg-slate-50/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-7 py-4">Position</th>
                      <th className="px-5 py-4">Location</th>
                      <th className="px-5 py-4">Job Type</th>
                      <th className="px-5 py-4">Applied On</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Resume</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {applications.map((app) => (
                      <tr
                        key={app._id}
                        className="transition hover:bg-blue-50/40"
                      >
                        <td className="px-7 py-5">
                          <div className="font-bold text-slate-800">
                            {app.job?.title || "Job Unavailable"}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                            <Building2 size={12} />
                            Job application
                          </div>
                        </td>
                        <td className="px-5 py-5 text-sm text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={14} className="text-slate-400" />
                            {app.job?.location || "-"}
                          </span>
                        </td>
                        <td className="px-5 py-5 text-sm text-slate-600">
                          {app.job?.jobType || "-"}
                        </td>
                        <td className="px-5 py-5 text-sm text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays
                              size={14}
                              className="text-slate-400"
                            />
                            {app.appliedAt
                              ? new Date(app.appliedAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )
                              : "-"}
                          </span>
                        </td>
                        <td className="px-5 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(
                              app.status,
                            )}`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="px-5 py-5">
                          {app.resume ? (
                            <a
                              href={app.resume}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 transition hover:text-blue-800"
                            >
                              <Download size={15} />
                              View
                            </a>
                          ) : (
                            <span className="text-sm text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile application cards */}
              <div className="space-y-3 p-4 md:hidden">
                {applications.map((app) => (
                  <article
                    key={app._id}
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-slate-900">
                          {app.job?.title || "Job Unavailable"}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin size={13} />
                          {app.job?.location || "Location unavailable"}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${getStatusStyle(
                          app.status,
                        )}`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span>{app.job?.jobType || "Job type unavailable"}</span>
                      <span>
                        {app.appliedAt
                          ? new Date(app.appliedAt).toLocaleDateString("en-IN")
                          : "Date unavailable"}
                      </span>
                      {app.resume && (
                        <a
                          href={app.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-blue-600"
                        >
                          <Download size={14} />
                          View Resume
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <footer className="py-8 text-center text-xs font-medium text-slate-400">
          © {new Date().getFullYear()} JobConnect. Keep moving toward your next
          opportunity.
        </footer>
      </main>
    </div>
  );
};

export default JobSeekerDashboard;

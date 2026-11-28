import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import {
  Users,
  UserRound,
  Building2,
  BriefcaseBusiness,
  CheckCircle,
  FileText,
  Clock,
  Star,
  RefreshCw,
  ShieldCheck,
  ArrowRight,
  BarChart3,
  LoaderCircle,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  LayoutDashboard,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("jobconnect_token");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setRefreshing(true);
      setError("");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [dashboardResponse, statisticsResponse] = await Promise.all([
        axios.get(`${API_URL}/dashboard/admin`, { headers }),
        axios.get(`${API_URL}/admin/statistics`, { headers }),
      ]);

      setDashboard(dashboardResponse.data.dashboard);
      setStatistics(statisticsResponse.data.statistics);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load Admin Dashboard.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: statistics?.totalUsers,
      icon: Users,
      color: "blue",
      description: "Registered platform users",
    },
    {
      title: "Job Seekers",
      value: statistics?.totalJobSeekers,
      icon: UserRound,
      color: "green",
      description: "Active job seekers",
    },
    {
      title: "Recruiters",
      value: statistics?.totalRecruiters,
      icon: Building2,
      color: "purple",
      description: "Registered recruiters",
    },
    {
      title: "Total Jobs",
      value: statistics?.totalJobs,
      icon: BriefcaseBusiness,
      color: "orange",
      description: "All job listings",
    },
    {
      title: "Active Jobs",
      value: statistics?.activeJobs,
      icon: CheckCircle,
      color: "emerald",
      description: "Currently available jobs",
    },
    {
      title: "Applications",
      value: statistics?.totalApplications,
      icon: FileText,
      color: "indigo",
      description: "Total applications",
    },
    {
      title: "Pending",
      value: statistics?.pendingApplications,
      icon: Clock,
      color: "yellow",
      description: "Awaiting review",
    },
    {
      title: "Shortlisted",
      value: statistics?.shortlistedApplications,
      icon: Star,
      color: "pink",
      description: "Selected candidates",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    emerald: "bg-emerald-50 text-emerald-600",
    indigo: "bg-indigo-50 text-indigo-600",
    yellow: "bg-amber-50 text-amber-600",
    pink: "bg-pink-50 text-pink-600",
  };

  const managementCards = [
    {
      title: "Manage Users",
      description: "View, search and manage all platform users.",
      icon: Users,
      color: "blue",
      path: "/admin/users",
    },
    {
      title: "Manage Recruiters",
      description: "Monitor all registered recruiters.",
      icon: Building2,
      color: "purple",
      path: "/admin/recruiters",
    },
    {
      title: "Manage Companies",
      description: "View and monitor all registered companies.",
      icon: Building2,
      color: "emerald",
      path: "/admin/companies",
    },
    {
      title: "Manage Jobs",
      description: "View and manage all posted jobs.",
      icon: BriefcaseBusiness,
      color: "orange",
      path: "/admin/jobs",
    },
    {
      title: "Manage Applications",
      description: "View and monitor all job applications.",
      icon: FileText,
      color: "indigo",
      path: "/admin/applications",
    },
    {
      title: "Reports & Analytics",
      description: "View platform growth and application reports.",
      icon: BarChart3,
      color: "blue",
      path: "/admin/analytics",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
            <LoaderCircle size={32} className="animate-spin text-blue-600" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-800">
            Loading Admin Dashboard
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Preparing your platform overview...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <ShieldCheck size={42} className="mx-auto text-rose-500" />
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Dashboard Unavailable
          </h2>
          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            onClick={fetchDashboard}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const adminName =
    typeof dashboard?.user === "string"
      ? dashboard.user
      : dashboard?.user?.name || "Admin";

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
                Administration Portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              System Active
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {adminName.charAt(0).toUpperCase()}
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
                <ShieldCheck size={15} />
                ADMIN CONTROL PANEL
              </div>

              <h2 className="text-3xl font-extrabold text-white md:text-4xl">
                Welcome back, {adminName}!
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 md:text-base">
                Manage your platform, monitor recruitment activity, and keep
                JobConnect running smoothly.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={fetchDashboard}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={17}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh Dashboard
              </button>
            </div>
          </div>
        </section>

        {/* Overview Heading */}
        <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <LayoutDashboard size={21} className="text-blue-600" />
              <h2 className="text-2xl font-extrabold text-slate-900">
                Platform Overview
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Real-time statistics from your JobConnect database.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-500">
            <TrendingUp size={16} className="text-emerald-500" />
            Platform Statistics
          </div>
        </div>

        {/* Statistics Cards */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
                      {(card.value ?? 0).toLocaleString("en-IN")}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      {card.description}
                    </p>
                  </div>

                  <div
                    className={`rounded-2xl p-3 ${colorClasses[card.color]}`}
                  >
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

        {/* Management Section */}
        <section className="mt-10">
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={22} className="text-blue-600" />
              <h2 className="text-2xl font-extrabold text-slate-900">
                Admin Management
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Manage users, recruiters, companies, jobs and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {managementCards.map((feature) => {
              const Icon = feature.icon;

              return (
                <button
                  key={feature.title}
                  onClick={() => navigate(feature.path)}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorClasses[feature.color]}`}
                    >
                      <Icon size={24} />
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-600">
                    Manage
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Admin Security Banner */}
        <section className="relative mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-7 md:p-9">
          <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <Sparkles size={14} />
                JOBCONNECT ADMIN
              </div>

              <h2 className="text-2xl font-extrabold text-white">
                Your platform, under control.
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                Monitor platform activity and manage everything from one place.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <ShieldCheck size={34} className="text-white" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-sm font-semibold text-slate-700">
            JobConnect
            <span className="ml-2 font-normal text-slate-400">
              Administration Portal
            </span>
          </p>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} JobConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default AdminDashboard;

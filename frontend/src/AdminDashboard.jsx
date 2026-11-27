import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("jobconnect_token");

  // Fetch Dashboard Data
  const fetchDashboard = async () => {
    try {
      setLoading(true);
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
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Statistics Cards
  const statCards = [
    {
      title: "Total Users",
      value: statistics?.totalUsers,
      icon: Users,
      color: "blue",
    },
    {
      title: "Job Seekers",
      value: statistics?.totalJobSeekers,
      icon: UserRound,
      color: "green",
    },
    {
      title: "Recruiters",
      value: statistics?.totalRecruiters,
      icon: Building2,
      color: "purple",
    },
    {
      title: "Total Jobs",
      value: statistics?.totalJobs,
      icon: BriefcaseBusiness,
      color: "orange",
    },
    {
      title: "Active Jobs",
      value: statistics?.activeJobs,
      icon: CheckCircle,
      color: "emerald",
    },
    {
      title: "Total Applications",
      value: statistics?.totalApplications,
      icon: FileText,
      color: "indigo",
    },
    {
      title: "Pending Applications",
      value: statistics?.pendingApplications,
      icon: Clock,
      color: "yellow",
    },
    {
      title: "Shortlisted",
      value: statistics?.shortlistedApplications,
      icon: Star,
      color: "pink",
    },
  ];

  // Colors
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    emerald: "bg-emerald-100 text-emerald-600",
    indigo: "bg-indigo-100 text-indigo-600",
    yellow: "bg-yellow-100 text-yellow-600",
    pink: "bg-pink-100 text-pink-600",
  };

  // Admin Management Features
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
      description: "View platform growth, application reports and statistics.",
      icon: BarChart3,
      color: "blue",
      path: "/admin/analytics",
    },
  ];

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg font-semibold text-gray-600">
          Loading Admin Dashboard...
        </p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">{error}</p>

        <button
          onClick={fetchDashboard}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-slate-900 text-white px-5 py-8 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck size={30} className="text-blue-400" />

              <span className="text-blue-300 font-semibold">
                ADMIN CONTROL PANEL
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold">
              Welcome, {dashboard?.user || "Admin"}!
            </h1>

            <p className="text-gray-400 mt-2">
              Manage and monitor your JobConnect platform.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
          >
            <RefreshCw size={18} />
            Refresh Dashboard
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Platform Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Platform Overview
          </h2>

          <p className="text-gray-500 mt-1">
            Real-time statistics from your JobConnect database.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white rounded-xl border shadow-sm p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">
                      {card.title}
                    </p>

                    <h3 className="text-3xl font-bold text-gray-900 mt-3">
                      {card.value ?? 0}
                    </h3>
                  </div>

                  <div className={`p-4 rounded-xl ${colorClasses[card.color]}`}>
                    <Icon size={26} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Admin Management */}
        <div className="mt-10 bg-white border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Admin Management
          </h2>

          <p className="text-gray-500 text-sm mb-6">
            Manage users, recruiters, jobs and applications.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {managementCards.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  onClick={() => navigate(feature.path)}
                  className="group cursor-pointer bg-gray-50 border rounded-xl p-5 transition hover:bg-white hover:shadow-md hover:-translate-y-1"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${colorClasses[feature.color]}`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="font-semibold text-gray-800">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600">
                    Manage
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

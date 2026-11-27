import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  BarChart3,
  Users,
  BriefcaseBusiness,
  FileText,
  Building2,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#8b5cf6"];

function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("jobconnect_token");

      const response = await axios.get(`${API_URL}/admin/analytics`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAnalytics(response.data.analytics);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const downloadPDF = () => {
    if (!analytics) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("JobConnect - Admin Report", 14, 20);

    doc.setFontSize(11);
    doc.text(`Generated Date: ${new Date().toLocaleDateString()}`, 14, 30);

    // Monthly Growth Report
    autoTable(doc, {
      startY: 40,
      head: [["Month", "Users", "Jobs", "Applications", "Companies"]],
      body: analytics.monthly.map((item) => [
        `${item.month} ${item.year}`,
        item.users,
        item.jobs,
        item.applications,
        item.companies,
      ]),
      theme: "grid",
      headStyles: { fillColor: [37, 99, 235] },
    });

    const downloadExcel = () => {
      if (!analytics) return;

      // Monthly Growth Sheet
      const monthlyData = analytics.monthly.map((item) => ({
        Month: `${item.month} ${item.year}`,
        Users: item.users,
        Jobs: item.jobs,
        Applications: item.applications,
        Companies: item.companies,
      }));

      const monthlySheet = XLSX.utils.json_to_sheet(monthlyData);

      // Application Status Sheet
      const statusData = Object.entries(analytics.applicationStatuses).map(
        ([status, count]) => ({
          "Application Status": status,
          Count: count,
        }),
      );

      const statusSheet = XLSX.utils.json_to_sheet(statusData);

      // Create Workbook
      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, monthlySheet, "Monthly Growth");

      XLSX.utils.book_append_sheet(workbook, statusSheet, "Application Status");

      // Download Excel
      XLSX.writeFile(workbook, "JobConnect-Admin-Report.xlsx");
    };

    // Application Status Report
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 15,
      head: [["Application Status", "Count"]],
      body: Object.entries(analytics.applicationStatuses).map(
        ([status, count]) => [status, count],
      ),
      theme: "grid",
      headStyles: { fillColor: [16, 185, 129] },
    });

    doc.save("JobConnect-Admin-Report.pdf");
  };

  const downloadExcel = () => {
    if (!analytics) return;

    // Monthly Growth Sheet
    const monthlyData = analytics.monthly.map((item) => ({
      Month: `${item.month} ${item.year}`,
      Users: item.users,
      Jobs: item.jobs,
      Applications: item.applications,
      Companies: item.companies,
    }));

    const monthlySheet = XLSX.utils.json_to_sheet(monthlyData);

    // Application Status Sheet
    const statusData = Object.entries(analytics.applicationStatuses).map(
      ([status, count]) => ({
        "Application Status": status,
        Count: count,
      }),
    );

    const statusSheet = XLSX.utils.json_to_sheet(statusData);

    // Create Workbook
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, monthlySheet, "Monthly Growth");

    XLSX.utils.book_append_sheet(workbook, statusSheet, "Application Status");

    // Download Excel
    XLSX.writeFile(workbook, "JobConnect-Admin-Report.xlsx");
  };

  const statusData = analytics
    ? Object.entries(analytics.applicationStatuses).map(([name, value]) => ({
        name,
        value,
      }))
    : [];

  const summaryCards = analytics
    ? [
        {
          title: "Total Users",
          value: analytics.monthly.reduce((sum, item) => sum + item.users, 0),
          icon: Users,
          color: "blue",
        },
        {
          title: "Jobs Posted",
          value: analytics.monthly.reduce((sum, item) => sum + item.jobs, 0),
          icon: BriefcaseBusiness,
          color: "emerald",
        },
        {
          title: "Applications",
          value: analytics.monthly.reduce(
            (sum, item) => sum + item.applications,
            0,
          ),
          icon: FileText,
          color: "amber",
        },
        {
          title: "Companies",
          value: analytics.monthly.reduce(
            (sum, item) => sum + item.companies,
            0,
          ),
          icon: Building2,
          color: "purple",
        },
      ]
    : [];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    emerald: "bg-emerald-100 text-emerald-600",
    amber: "bg-amber-100 text-amber-600",
    purple: "bg-purple-100 text-purple-600",
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <RefreshCw className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchAnalytics}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <BarChart3 size={24} />
              <span className="font-semibold">Platform Insights</span>
            </div>

            <h1 className="text-3xl font-bold text-slate-800">
              Reports & Analytics
            </h1>

            <p className="text-slate-500 mt-2">
              Monitor JobConnect platform performance and growth.
            </p>
          </div>

          <button
            onClick={fetchAnalytics}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            <RefreshCw size={18} />
            Refresh Data
          </button>
          <button
            onClick={downloadPDF}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-lg"
          >
            Download PDF
          </button>
          <button
            onClick={downloadExcel}
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
          >
            Download Excel
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white rounded-xl p-5 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{card.title}</p>
                    <h2 className="text-3xl font-bold text-slate-800 mt-2">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`p-3 rounded-xl ${colorClasses[card.color]}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Monthly Growth Chart */}
        <div className="bg-white rounded-xl p-5 md:p-6 shadow-sm border border-slate-100 mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Monthly Platform Growth
          </h2>

          <p className="text-sm text-slate-500 mb-6">
            User, job, application and company growth over the last six months.
          </p>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="jobs"
                  name="Jobs"
                  stroke="#10b981"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="applications"
                  name="Applications"
                  stroke="#f59e0b"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="companies"
                  name="Companies"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Applications Chart */}
        <div className="bg-white rounded-xl p-5 md:p-6 shadow-sm border border-slate-100 mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Monthly Applications
          </h2>

          <p className="text-sm text-slate-500 mb-6">
            Application activity across the last six months.
          </p>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="applications"
                  name="Applications"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Application Status Chart */}
        <div className="bg-white rounded-xl p-5 md:p-6 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Application Status Overview
          </h2>

          <p className="text-sm text-slate-500 mb-6">
            Distribution of applications by current status.
          </p>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;

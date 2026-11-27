import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Search,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Building2,
  Ban,
  CheckCircle,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  const token = localStorage.getItem("jobconnect_token");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (userId, currentStatus) => {
    try {
      setUpdatingId(userId);
      setError("");
      setMessage("");

      const response = await axios.put(
        `${API_URL}/admin/users/${userId}/status`,
        {
          isActive: !currentStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId
            ? { ...user, isActive: response.data.user.isActive }
            : user,
        ),
      );

      setMessage(response.data.message || "User status updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update user status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const jobSeekers = users.filter((user) => user.role === "jobseeker").length;

  const recruiters = users.filter((user) => user.role === "recruiter").length;

  const activeUsers = users.filter((user) => user.isActive !== false).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg font-semibold text-gray-600">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              User Management
            </h1>

            <p className="text-gray-500 mt-2">
              View and manage all JobConnect users.
            </p>
          </div>

          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Messages */}

        {message && (
          <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
            {error}
          </div>
        )}

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            {
              title: "Total Users",
              value: users.length,
              icon: Users,
              color: "blue",
            },
            {
              title: "Job Seekers",
              value: jobSeekers,
              icon: UserRound,
              color: "green",
            },
            {
              title: "Recruiters",
              value: recruiters,
              icon: Building2,
              color: "purple",
            },
            {
              title: "Active Users",
              value: activeUsers,
              icon: CheckCircle,
              color: "emerald",
            },
          ].map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white p-6 rounded-xl border shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">{card.title}</p>

                    <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
                  </div>

                  <div
                    className={`p-4 rounded-xl ${
                      card.color === "blue"
                        ? "bg-blue-100 text-blue-600"
                        : card.color === "green"
                          ? "bg-green-100 text-green-600"
                          : card.color === "purple"
                            ? "bg-purple-100 text-purple-600"
                            : "bg-emerald-100 text-emerald-600"
                    }`}
                  >
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}

        <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-4 top-3.5 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Roles</option>
              <option value="jobseeker">Job Seekers</option>
              <option value="recruiter">Recruiters</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>

        {/* Users Table */}

        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <div className="p-5 border-b">
            <h2 className="text-xl font-bold text-gray-800">
              All Users ({filteredUsers.length})
            </h2>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="text-center py-16">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />

              <h3 className="text-xl font-semibold text-gray-700">
                No Users Found
              </h3>

              <p className="text-gray-500 mt-2">
                Try changing your search or role filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100 text-gray-600 text-sm">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Account Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => {
                    const isActive = user.isActive !== false;

                    return (
                      <tr key={user._id} className="border-t hover:bg-gray-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                              {user.name?.charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-900">
                                {user.name}
                              </p>

                              <p className="text-xs text-gray-400">
                                ID: {user._id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 text-gray-600">{user.email}</td>

                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              user.role === "admin"
                                ? "bg-red-100 text-red-700"
                                : user.role === "recruiter"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>

                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {isActive ? "Active" : "Inactive"}
                          </span>
                        </td>

                        <td className="p-4">
                          {user.role === "admin" ? (
                            <span className="flex items-center gap-2 text-gray-400 text-sm">
                              <ShieldCheck size={17} />
                              Protected
                            </span>
                          ) : (
                            <button
                              disabled={updatingId === user._id}
                              onClick={() =>
                                handleStatusChange(user._id, isActive)
                              }
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-white disabled:opacity-50 ${
                                isActive
                                  ? "bg-red-600 hover:bg-red-700"
                                  : "bg-green-600 hover:bg-green-700"
                              }`}
                            >
                              {isActive ? (
                                <>
                                  <Ban size={16} />
                                  {updatingId === user._id
                                    ? "Updating..."
                                    : "Deactivate"}
                                </>
                              ) : (
                                <>
                                  <CheckCircle size={16} />
                                  {updatingId === user._id
                                    ? "Updating..."
                                    : "Activate"}
                                </>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Search,
  RefreshCw,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminRecruiters() {
  const [recruiters, setRecruiters] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const token = localStorage.getItem("jobconnect_token");

  const fetchRecruiters = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/admin/recruiters`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRecruiters(response.data.recruiters || []);
    } catch (error) {
      console.error("Failed to fetch recruiters:", error);
      alert(error.response?.data?.message || "Unable to load recruiters");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  const handleStatusChange = async (recruiter) => {
    try {
      setUpdatingId(recruiter._id);

      const newStatus = !recruiter.isActive;

      await axios.put(
        `${API_URL}/admin/users/${recruiter._id}/status`,
        {
          isActive: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setRecruiters((prev) =>
        prev.map((item) =>
          item._id === recruiter._id ? { ...item, isActive: newStatus } : item,
        ),
      );

      alert(
        newStatus
          ? "Recruiter activated successfully"
          : "Recruiter deactivated successfully",
      );
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to update recruiter status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredRecruiters = recruiters.filter((recruiter) => {
    const searchText = search.toLowerCase();

    return (
      recruiter.name?.toLowerCase().includes(searchText) ||
      recruiter.email?.toLowerCase().includes(searchText) ||
      recruiter.phone?.toLowerCase().includes(searchText)
    );
  });

  const activeRecruiters = recruiters.filter(
    (recruiter) => recruiter.isActive,
  ).length;

  const inactiveRecruiters = recruiters.length - activeRecruiters;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Recruiter Management
          </h1>

          <p className="mt-2 text-slate-500">
            Manage and monitor all registered recruiters.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Recruiters</p>

                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {recruiters.length}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Users size={28} />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Active Recruiters</p>

                <h2 className="mt-2 text-3xl font-bold text-green-600">
                  {activeRecruiters}
                </h2>
              </div>

              <div className="rounded-lg bg-green-100 p-3 text-green-600">
                <UserCheck size={28} />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Inactive Recruiters</p>

                <h2 className="mt-2 text-3xl font-bold text-red-600">
                  {inactiveRecruiters}
                </h2>
              </div>

              <div className="rounded-lg bg-red-100 p-3 text-red-600">
                <UserX size={28} />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Refresh */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={fetchRecruiters}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Recruiters Table */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Registered Recruiters
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredRecruiters.length} recruiter(s) found
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading recruiters...
            </div>
          ) : filteredRecruiters.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No recruiters found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th className="px-6 py-4">Recruiter</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Registered Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredRecruiters.map((recruiter) => (
                    <tr key={recruiter._id} className="hover:bg-slate-50">
                      {/* Recruiter */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                            {recruiter.name?.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800">
                              {recruiter.name}
                            </p>

                            <p className="text-xs text-slate-400">Recruiter</p>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-6 py-4">
                        <div className="space-y-2 text-sm text-slate-600">
                          <p className="flex items-center gap-2">
                            <Mail size={15} />
                            {recruiter.email}
                          </p>

                          <p className="flex items-center gap-2">
                            <Phone size={15} />
                            {recruiter.phone || "Not provided"}
                          </p>
                        </div>
                      </td>

                      {/* Registered Date */}
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />

                          {recruiter.createdAt
                            ? new Date(recruiter.createdAt).toLocaleDateString(
                                "en-IN",
                              )
                            : "N/A"}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            recruiter.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {recruiter.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleStatusChange(recruiter)}
                          disabled={updatingId === recruiter._id}
                          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:opacity-50 ${
                            recruiter.isActive
                              ? "bg-red-500 hover:bg-red-600"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {updatingId === recruiter._id ? (
                            "Updating..."
                          ) : recruiter.isActive ? (
                            <>
                              <UserX size={15} />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <ShieldCheck size={15} />
                              Activate
                            </>
                          )}
                        </button>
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

export default AdminRecruiters;

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Building2,
  Search,
  RefreshCw,
  MapPin,
  Globe,
  Mail,
  Users,
  Calendar,
  BriefcaseBusiness,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AdminCompanies() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("jobconnect_token");

  const fetchCompanies = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/admin/companies`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCompanies(response.data.companies || []);
    } catch (error) {
      console.error("Failed to fetch companies:", error);

      alert(error.response?.data?.message || "Unable to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Search Companies
  const filteredCompanies = companies.filter((company) => {
    const searchText = search.toLowerCase();

    return (
      company.name?.toLowerCase().includes(searchText) ||
      company.industry?.toLowerCase().includes(searchText) ||
      company.location?.toLowerCase().includes(searchText) ||
      company.email?.toLowerCase().includes(searchText) ||
      company.recruiter?.name?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Building2 size={30} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Company Management
              </h1>

              <p className="mt-1 text-slate-500">
                View and monitor all registered companies.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Companies</p>

                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {companies.length}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Building2 size={28} />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Companies With Recruiter
                </p>

                <h2 className="mt-2 text-3xl font-bold text-green-600">
                  {companies.filter((company) => company.recruiter).length}
                </h2>
              </div>

              <div className="rounded-lg bg-green-100 p-3 text-green-600">
                <Users size={28} />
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
              placeholder="Search company, industry, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={fetchCompanies}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Companies Table */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Registered Companies
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredCompanies.length} company(s) found
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading companies...
            </div>
          ) : filteredCompanies.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No companies found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th className="px-6 py-4">Company</th>
                    <th className="px-6 py-4">Industry</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Recruiter</th>
                    <th className="px-6 py-4">Registered</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredCompanies.map((company) => (
                    <tr key={company._id} className="hover:bg-slate-50">
                      {/* Company */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {company.logo ? (
                            <img
                              src={company.logo}
                              alt={company.name}
                              className="h-11 w-11 rounded-lg border object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                              <Building2 size={22} />
                            </div>
                          )}

                          <div>
                            <p className="font-semibold text-slate-800">
                              {company.name}
                            </p>

                            {company.website && (
                              <a
                                href={company.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 flex items-center gap-1 text-xs text-blue-600 hover:underline"
                              >
                                <Globe size={13} />
                                Visit Website
                              </a>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Industry */}
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                          {company.industry || "Not specified"}
                        </span>
                      </td>

                      {/* Location */}
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          {company.location || "Not provided"}
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <Mail size={15} />
                          {company.email || "Not provided"}
                        </div>
                      </td>

                      {/* Recruiter */}
                      <td className="px-6 py-4">
                        {company.recruiter ? (
                          <div>
                            <p className="font-medium text-slate-800">
                              {company.recruiter.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {company.recruiter.email}
                            </p>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400">
                            Not available
                          </span>
                        )}
                      </td>

                      {/* Registered Date */}
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />

                          {company.createdAt
                            ? new Date(company.createdAt).toLocaleDateString(
                                "en-IN",
                              )
                            : "N/A"}
                        </div>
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

export default AdminCompanies;

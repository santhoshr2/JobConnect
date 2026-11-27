import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import JobDetails from "./JobDetails.jsx";
import Login from "./Login.jsx";
import JobSeekerDashboard from "./JobSeekerDashboard.jsx";
import Register from "./Register.jsx";
import RecruiterDashboard from "./RecruiterDashboard.jsx";
import RecruiterCompany from "./RecruiterCompany.jsx";
import RecruiterPostJob from "./RecruiterPostJob.jsx";
import ManageJobs from "./ManageJobs.jsx";
import EditJob from "./EditJob.jsx";
import RecruiterApplicants from "./RecruiterApplicants.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import AdminUsers from "./AdminUsers.jsx";
import AdminJobs from "./AdminJobs.jsx";
import AdminApplications from "./AdminApplications.jsx";
import AdminRecruiters from "./AdminRecruiters";
import AdminCompanies from "./AdminCompanies";
import AdminAnalytics from "./AdminAnalytics";
import JobSeekerProfile from "./JobSeekerProfile";
import RecruiterProfile from "./RecruiterProfile";
import ForgotPassword from "./ForgotPassword";
import ProtectedRoute from "./ProtectedRoute";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Code,
  Palette,
  BarChart3,
  Megaphone,
  Headphones,
  ArrowRight,
  Clock,
  Bookmark,
  Building2,
  Users,
  FileText,
  TrendingUp,
} from "lucide-react";

const categories = [
  { name: "Technology", jobs: "120+ Jobs", icon: Code },
  { name: "Design", jobs: "80+ Jobs", icon: Palette },
  { name: "Marketing", jobs: "95+ Jobs", icon: Megaphone },
  { name: "Finance", jobs: "60+ Jobs", icon: BarChart3 },
  { name: "Customer Service", jobs: "45+ Jobs", icon: Headphones },
  { name: "Business", jobs: "70+ Jobs", icon: BriefcaseBusiness },
];

function App() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/jobs");

        setFeaturedJobs(response.data.jobs || []);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setJobsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      setJobsLoading(true);

      const response = await axios.get("http://localhost:5000/api/jobs", {
        params: {
          keyword: searchKeyword,
          location: searchLocation,
        },
      });

      setFeaturedJobs(response.data.jobs || []);
    } catch (error) {
      console.error("Job search failed:", error);
    } finally {
      setJobsLoading(false);
    }
  };
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("jobconnect_user")) || null,
  );
  useEffect(() => {
    const updateUser = () => {
      const user = localStorage.getItem("jobconnect_user");

      setLoggedInUser(user ? JSON.parse(user) : null);
    };

    window.addEventListener("auth-change", updateUser);

    return () => {
      window.removeEventListener("auth-change", updateUser);
    };
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-white text-slate-800">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <a href="/" className="text-2xl font-extrabold text-blue-600">
                  Job<span className="text-slate-900">Connect</span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                  <a href="/" className="font-semibold text-blue-600">
                    Home
                  </a>
                  <a
                    href="#jobs"
                    className="text-slate-600 hover:text-blue-600"
                  >
                    Find Jobs
                  </a>
                  <a
                    href="#categories"
                    className="text-slate-600 hover:text-blue-600"
                  >
                    Categories
                  </a>
                  <a
                    href="#about"
                    className="text-slate-600 hover:text-blue-600"
                  >
                    About
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  {loggedInUser ? (
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-slate-700">
                        Welcome, {loggedInUser.name}
                      </span>

                      {loggedInUser?.role === "jobseeker" && (
                        <Link
                          to="/jobseeker/dashboard"
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Dashboard
                        </Link>
                      )}
                      {loggedInUser?.role === "recruiter" && (
                        <Link
                          to="/recruiter/dashboard"
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Dashboard
                        </Link>
                      )}
                      {loggedInUser?.role === "admin" && (
                        <Link
                          to="/admin/dashboard"
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Dashboard
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          localStorage.removeItem("jobconnect_token");
                          localStorage.removeItem("jobconnect_user");
                          setLoggedInUser(null);
                          window.location.href = "/";
                        }}
                        className="rounded-lg bg-red-500 px-5 py-2 font-semibold text-white hover:bg-red-600"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="rounded-lg border border-blue-600 px-5 py-2 font-semibold text-blue-600 hover:bg-blue-50"
                      >
                        Login
                      </Link>

                      <Link
                        to="/register"
                        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </nav>

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
              <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
                <div>
                  <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                    🚀 Your Career Starts Here
                  </span>

                  <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
                    Find Your
                    <span className="block text-blue-600">Dream Job</span>
                    Today.
                  </h1>

                  <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                    Discover exciting career opportunities, connect with top
                    companies, and take the next step in your professional
                    journey.
                  </p>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <a
                      href="#jobs"
                      className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                    >
                      Explore Jobs <ArrowRight size={19} />
                    </a>

                    <button className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-bold text-slate-700 hover:border-blue-600 hover:text-blue-600">
                      Post a Job
                    </button>
                  </div>

                  <div className="mt-10 flex flex-wrap gap-8">
                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        500+
                      </h3>
                      <p className="text-sm text-slate-500">
                        Job Opportunities
                      </p>
                    </div>

                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        200+
                      </h3>
                      <p className="text-sm text-slate-500">Companies</p>
                    </div>

                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        1K+
                      </h3>
                      <p className="text-sm text-slate-500">Job Seekers</p>
                    </div>
                  </div>
                </div>

                {/* Hero Illustration */}
                <div className="relative">
                  <div className="rounded-3xl bg-blue-600 p-8 shadow-2xl shadow-blue-200 md:p-12">
                    <div className="rounded-2xl bg-white p-7 shadow-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-slate-500">
                            Career Opportunity
                          </p>
                          <h3 className="mt-1 text-2xl font-bold text-slate-900">
                            Your Future
                          </h3>
                        </div>

                        <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                          <TrendingUp size={28} />
                        </div>
                      </div>

                      <div className="mt-8 space-y-4">
                        {[
                          "Discover Opportunities",
                          "Connect with Companies",
                          "Build Your Career",
                        ].map((item, index) => (
                          <div
                            key={item}
                            className="flex items-center gap-4 rounded-xl bg-slate-50 p-4"
                          >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                              {index + 1}
                            </div>
                            <span className="font-semibold text-slate-700">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 rounded-xl bg-blue-50 p-5">
                        <p className="font-bold text-blue-700">
                          Your Dream Career Awaits!
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Start exploring opportunities today.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Search Section */}
            <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-6">
              <form
                onSubmit={handleSearch}
                className="grid gap-3 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-[1fr_1fr_auto] md:p-7"
              >
                {/* Job Keyword */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                  <Search className="text-blue-600" />
                  <input
                    type="text"
                    placeholder="Job title or keyword"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="w-full outline-none"
                  />
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                  <MapPin className="text-blue-600" />
                  <input
                    type="text"
                    placeholder="Location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full outline-none"
                  />
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white hover:bg-blue-700"
                >
                  <Search size={19} />
                  Search Jobs
                </button>
              </form>
            </section>

            {/* Categories */}
            <section id="categories" className="mx-auto max-w-7xl px-6 py-24">
              <div className="mb-12 text-center">
                <p className="font-bold uppercase tracking-widest text-blue-600">
                  Explore Categories
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                  Browse Jobs by Category
                </h2>

                <p className="mt-4 text-slate-500">
                  Explore opportunities across different industries.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => {
                  const Icon = category.icon;

                  return (
                    <div
                      key={category.name}
                      className="group cursor-pointer rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                        <Icon size={27} />
                      </div>

                      <h3 className="text-xl font-bold text-slate-900">
                        {category.name}
                      </h3>

                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                          {category.jobs}
                        </p>
                        <ArrowRight
                          size={20}
                          className="text-blue-600 transition group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Jobs */}
            <section id="jobs" className="bg-slate-50 py-24">
              <div className="mx-auto max-w-7xl px-6">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-bold uppercase tracking-widest text-blue-600">
                      Latest Opportunities
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                      Featured Jobs
                    </h2>

                    <p className="mt-3 text-slate-500">
                      Discover jobs that match your skills and interests.
                    </p>
                  </div>

                  <a
                    href="#jobs"
                    className="flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800"
                  >
                    View All Jobs <ArrowRight size={19} />
                  </a>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {jobsLoading ? (
                    <p className="col-span-3 text-center text-slate-500">
                      Loading jobs...
                    </p>
                  ) : featuredJobs.length === 0 ? (
                    <p className="col-span-3 text-center text-slate-500">
                      No jobs available right now.
                    </p>
                  ) : (
                    featuredJobs.slice(0, 3).map((job) => (
                      <div
                        key={job._id}
                        className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Building2 size={27} />
                        </div>

                        <p className="mt-6 text-sm font-semibold text-blue-600">
                          {job.category}
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-slate-900">
                          {job.title}
                        </h3>

                        <p className="mt-2 text-slate-500">
                          {job.company?.name || "Company"}
                        </p>

                        <div className="mt-5 space-y-3 text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <MapPin size={17} />
                            {job.location}
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock size={17} />
                            {job.jobType}
                          </div>

                          <div className="flex items-center gap-2">
                            <BriefcaseBusiness size={17} />₹
                            {job.salary?.min || 0} - ₹{job.salary?.max || 0}
                          </div>
                        </div>

                        <Link
                          to={`/jobs/${job._id}`}
                          className="mt-7 block w-full rounded-xl border border-blue-600 py-3 text-center font-bold text-blue-600 hover:bg-blue-600 hover:text-white"
                        >
                          View Details
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>

            {/* Statistics */}
            <section id="about" className="mx-auto max-w-7xl px-6 py-20">
              <div className="grid gap-8 rounded-3xl bg-blue-600 px-8 py-14 text-center text-white sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    number: "500+",
                    label: "Available Jobs",
                    icon: BriefcaseBusiness,
                  },
                  {
                    number: "200+",
                    label: "Partner Companies",
                    icon: Building2,
                  },
                  { number: "1,000+", label: "Job Seekers", icon: Users },
                  { number: "800+", label: "Applications", icon: FileText },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div key={stat.label}>
                      <Icon className="mx-auto mb-4 opacity-80" size={32} />
                      <h3 className="text-3xl font-extrabold">{stat.number}</h3>
                      <p className="mt-2 text-blue-100">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 px-6 py-12 text-white">
              <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
                <div>
                  <h2 className="text-2xl font-extrabold">
                    Job<span className="text-blue-400">Connect</span>
                  </h2>

                  <p className="mt-4 max-w-sm leading-7 text-slate-400">
                    Connecting talented people with exciting career
                    opportunities. Build your future with JobConnect.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold">Quick Links</h3>

                  <div className="mt-4 flex flex-col gap-3 text-slate-400">
                    <a href="/" className="hover:text-white">
                      Home
                    </a>
                    <a href="#jobs" className="hover:text-white">
                      Find Jobs
                    </a>
                    <a href="#categories" className="hover:text-white">
                      Categories
                    </a>
                    <a href="#about" className="hover:text-white">
                      About Us
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold">For Employers</h3>

                  <div className="mt-4 flex flex-col gap-3 text-slate-400">
                    <a href="#jobs" className="hover:text-white">
                      Post a Job
                    </a>
                    <a href="#about" className="hover:text-white">
                      Browse Candidates
                    </a>
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
                © {new Date().getFullYear()} JobConnect. All rights reserved.
              </div>
            </footer>
          </div>
        }
      />

      {/* Public Routes */}
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Job Seeker Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["jobseeker"]} />}>
        <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} />
        <Route path="/jobseeker/profile" element={<JobSeekerProfile />} />
      </Route>

      {/* Recruiter Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["recruiter"]} />}>
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/company" element={<RecruiterCompany />} />
        <Route path="/recruiter/post-job" element={<RecruiterPostJob />} />
        <Route path="/recruiter/manage-jobs" element={<ManageJobs />} />
        <Route path="/recruiter/edit-job/:id" element={<EditJob />} />
        <Route path="/recruiter/applicants" element={<RecruiterApplicants />} />
        <Route path="/recruiter/profile" element={<RecruiterProfile />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/jobs" element={<AdminJobs />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/recruiters" element={<AdminRecruiters />} />
        <Route path="/admin/companies" element={<AdminCompanies />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Route>
    </Routes>
  );
}

export default App;

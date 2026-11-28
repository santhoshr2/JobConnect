import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link } from "react-router-dom";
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
  Clock3,
  Building2,
  Users,
  FileText,
  TrendingUp,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Globe2,
  ChevronRight,
} from "lucide-react";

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

const API_URL = "http://localhost:5000/api";

const categories = [
  { name: "Technology", description: "Engineering, software & IT", icon: Code },
  {
    name: "Design",
    description: "UI/UX, creative & visual design",
    icon: Palette,
  },
  {
    name: "Marketing",
    description: "Growth, content & campaigns",
    icon: Megaphone,
  },
  {
    name: "Finance",
    description: "Accounts, banking & analysis",
    icon: BarChart3,
  },
  {
    name: "Customer Service",
    description: "Support & customer success",
    icon: Headphones,
  },
  {
    name: "Business",
    description: "Operations, sales & management",
    icon: BriefcaseBusiness,
  },
];

const formatSalary = (salary) => {
  if (!salary) return "Salary not specified";
  const min = salary.min;
  const max = salary.max;

  if (!min && !max) return "Salary not specified";

  const formatAmount = (amount) => Number(amount || 0).toLocaleString("en-IN");
  if (min && max) return `₹${formatAmount(min)} – ₹${formatAmount(max)}`;
  if (min) return `From ₹${formatAmount(min)}`;
  return `Up to ₹${formatAmount(max)}`;
};

const getCompanyInitial = (name = "Company") =>
  name.trim().charAt(0).toUpperCase() || "C";

function App() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jobconnect_user") || "null");
    } catch {
      return null;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchJobs = async (params = {}) => {
    try {
      setJobsLoading(true);
      const response = await axios.get(`${API_URL}/jobs`, { params });
      setFeaturedJobs(response.data.jobs || []);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
      setFeaturedJobs([]);
    } finally {
      setJobsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    const updateUser = () => {
      try {
        const user = localStorage.getItem("jobconnect_user");
        setLoggedInUser(user ? JSON.parse(user) : null);
      } catch {
        setLoggedInUser(null);
      }
    };

    window.addEventListener("auth-change", updateUser);
    return () => window.removeEventListener("auth-change", updateUser);
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    await fetchJobs({
      keyword: searchKeyword.trim(),
      location: searchLocation.trim(),
      category: selectedCategory,
    });
    document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategorySelect = async (categoryName) => {
    setSelectedCategory(categoryName);
    setSearchKeyword("");
    setSearchLocation("");
    await fetchJobs({ category: categoryName });
    document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem("jobconnect_token");
    localStorage.removeItem("jobconnect_user");
    setLoggedInUser(null);
    window.dispatchEvent(new Event("auth-change"));
    window.location.href = "/";
  };

  const companyCount = new Set(
    featuredJobs.map((job) => job.company?.name).filter(Boolean),
  ).size;

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen overflow-hidden bg-white text-slate-800">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-100 backdrop-blur">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                <Link to="/" className="flex shrink-0 items-center gap-2.5">
                  <img
                    src="/logo.png"
                    alt="JobConnect logo"
                    className="h-10 w-10 object-contain"
                  />
                  <span className="text-2xl font-black tracking-tight text-slate-950">
                    Job<span className="text-blue-600">Connect</span>
                  </span>
                </Link>

                <div className="hidden items-center gap-8 lg:flex">
                  <a
                    href="#home"
                    className="text-sm font-semibold text-blue-700"
                  >
                    Home
                  </a>
                  <a
                    href="#jobs"
                    className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
                  >
                    Find Jobs
                  </a>
                  <a
                    href="#categories"
                    className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
                  >
                    Categories
                  </a>
                  <a
                    href="#about"
                    className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
                  >
                    About
                  </a>
                </div>

                <div className="hidden items-center gap-3 lg:flex">
                  {loggedInUser ? (
                    <>
                      <span className="max-w-36 truncate text-sm font-semibold text-slate-600">
                        Hi, {loggedInUser.name}
                      </span>
                      <Link
                        to={
                          loggedInUser.role === "admin"
                            ? "/admin/dashboard"
                            : loggedInUser.role === "recruiter"
                              ? "/recruiter/dashboard"
                              : "/jobseeker/dashboard"
                        }
                        className="rounded-xl px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                      >
                        Log in
                      </Link>
                      <Link
                        to="/register"
                        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                      >
                        Get started
                      </Link>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>

              {mobileMenuOpen && (
                <div className="border-t border-slate-100 bg-white px-5 py-4 lg:hidden">
                  <div className="flex flex-col gap-4">
                    <a
                      onClick={() => setMobileMenuOpen(false)}
                      href="#home"
                      className="font-semibold text-slate-700"
                    >
                      Home
                    </a>
                    <a
                      onClick={() => setMobileMenuOpen(false)}
                      href="#jobs"
                      className="font-semibold text-slate-700"
                    >
                      Find Jobs
                    </a>
                    <a
                      onClick={() => setMobileMenuOpen(false)}
                      href="#categories"
                      className="font-semibold text-slate-700"
                    >
                      Categories
                    </a>
                    <a
                      onClick={() => setMobileMenuOpen(false)}
                      href="#about"
                      className="font-semibold text-slate-700"
                    >
                      About
                    </a>
                    {loggedInUser ? (
                      <>
                        <Link
                          onClick={() => setMobileMenuOpen(false)}
                          to={
                            loggedInUser.role === "admin"
                              ? "/admin/dashboard"
                              : loggedInUser.role === "recruiter"
                                ? "/recruiter/dashboard"
                                : "/jobseeker/dashboard"
                          }
                          className="font-semibold text-blue-700"
                        >
                          Dashboard
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="text-left font-semibold text-red-600"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <div className="flex gap-3 pt-2">
                        <Link
                          onClick={() => setMobileMenuOpen(false)}
                          to="/login"
                          className="flex-1 rounded-xl border border-slate-200 py-2.5 text-center font-bold"
                        >
                          Log in
                        </Link>
                        <Link
                          onClick={() => setMobileMenuOpen(false)}
                          to="/register"
                          className="flex-1 rounded-xl bg-blue-600 py-2.5 text-center font-bold text-white"
                        >
                          Get started
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </nav>

            <main>
              {/* Hero */}
              <section id="home" className="relative isolate bg-slate-950">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/50 via-slate-950 to-slate-950" />
                <div className="absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-32">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-200">
                      <Sparkles size={16} />
                      Find work that moves you forward
                    </div>
                    <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                      Make your next
                      <span className="block bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                        career move.
                      </span>
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                      Discover meaningful opportunities, connect with growing
                      companies, and take the next step in your professional
                      journey with JobConnect.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <a
                        href="#jobs"
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 font-bold text-white shadow-xl shadow-blue-950/40 transition hover:-translate-y-0.5 hover:bg-blue-400"
                      >
                        Explore opportunities <ArrowRight size={18} />
                      </a>
                      <Link
                        to="/register"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                      >
                        Create free account
                      </Link>
                    </div>

                    <div className="mt-11 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                      <div>
                        <p className="text-2xl font-black text-white">
                          {featuredJobs.length}+
                        </p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                          Active opportunities
                        </p>
                      </div>
                      <div>
                        <p className="text-2xl font-black text-white">3</p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                          Dedicated user roles
                        </p>
                      </div>
                      <div>
                        <p className="text-2xl font-black text-white">One</p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                          Connected platform
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Hero dashboard preview */}
                  <div className="relative mx-auto w-full max-w-xl">
                    <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/20 blur-2xl" />
                    <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl shadow-black/40 backdrop-blur">
                      <div className="rounded-[1.5rem] bg-white p-5 sm:p-7">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                              Your career workspace
                            </p>
                            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                              Find your fit
                            </h2>
                          </div>
                          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                            <TrendingUp size={25} />
                          </div>
                        </div>

                        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs font-medium text-slate-500">
                                Featured opportunity
                              </p>
                              <p className="mt-1 font-bold text-slate-900">
                                MERN Stack Developer
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                Technology · Full-time
                              </p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                              <Code size={23} />
                            </div>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                              React
                            </span>
                            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                              Node.js
                            </span>
                            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                              MongoDB
                            </span>
                          </div>
                          <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                            <span className="text-sm font-bold text-slate-800">
                              Explore opportunities
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                              <ArrowRight size={16} />
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-slate-100 p-4">
                            <div className="flex items-center gap-2 text-emerald-600">
                              <CheckCircle2 size={17} />
                              <span className="text-xs font-bold">
                                Job seekers
                              </span>
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-800">
                              Apply & track
                            </p>
                          </div>
                          <div className="rounded-2xl border border-slate-100 p-4">
                            <div className="flex items-center gap-2 text-blue-600">
                              <Building2 size={17} />
                              <span className="text-xs font-bold">
                                Recruiters
                              </span>
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-800">
                              Hire talent
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/60 bg-white px-4 py-3 shadow-xl sm:flex">
                      <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
                        <GraduationCap size={21} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">
                          Career opportunities
                        </p>
                        <p className="text-sm font-extrabold text-slate-900">
                          Start with confidence
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Search panel */}
              <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 lg:px-8">
                <form
                  onSubmit={handleSearch}
                  className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-300/50 md:grid-cols-[1fr_1fr_auto] md:p-5"
                >
                  <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3.5 focus-within:ring-2 focus-within:ring-blue-500/30">
                    <Search className="shrink-0 text-blue-600" size={20} />
                    <input
                      type="text"
                      placeholder="Job title, skill or keyword"
                      value={searchKeyword}
                      onChange={(event) => {
                        setSearchKeyword(event.target.value);
                        setSelectedCategory("");
                      }}
                      className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </label>
                  <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3.5 focus-within:ring-2 focus-within:ring-blue-500/30">
                    <MapPin className="shrink-0 text-blue-600" size={20} />
                    <input
                      type="text"
                      placeholder="City or location"
                      value={searchLocation}
                      onChange={(event) =>
                        setSearchLocation(event.target.value)
                      }
                      className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                  >
                    <Search size={18} /> Search jobs
                  </button>
                </form>
              </section>

              {/* Categories */}
              <section
                id="categories"
                className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 lg:px-8"
              >
                <div className="mx-auto mb-12 max-w-2xl text-center">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-600">
                    Explore by interest
                  </p>
                  <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                    Find a role in your field
                  </h2>
                  <p className="mt-4 leading-7 text-slate-500">
                    Explore opportunities across popular industries and discover
                    where your skills can make an impact.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const count = featuredJobs.filter(
                      (job) =>
                        (job.category || "").toLowerCase() ===
                        category.name.toLowerCase(),
                    ).length;
                    return (
                      <button
                        key={category.name}
                        type="button"
                        onClick={() => handleCategorySelect(category.name)}
                        className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                      >
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                          <Icon size={25} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-extrabold text-slate-900">
                            {category.name}
                          </span>
                          <span className="mt-1 block text-xs text-slate-500">
                            {category.description}
                          </span>
                          <span className="mt-2 block text-xs font-bold text-blue-600">
                            {count} matching {count === 1 ? "job" : "jobs"}
                          </span>
                        </span>
                        <ChevronRight
                          className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
                          size={20}
                        />
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Featured jobs */}
              <section id="jobs" className="scroll-mt-24 bg-slate-50 py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                  <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-600">
                        Take the next step
                      </p>
                      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                        {selectedCategory
                          ? `${selectedCategory} opportunities`
                          : "Latest job opportunities"}
                      </h2>
                      <p className="mt-3 max-w-xl text-slate-500">
                        Explore current openings from companies looking for
                        talented people like you.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("");
                        setSearchKeyword("");
                        setSearchLocation("");
                        fetchJobs();
                      }}
                      className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 sm:self-auto"
                    >
                      Clear filters <ArrowRight size={16} />
                    </button>
                  </div>

                  {jobsLoading ? (
                    <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
                      <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                      <p className="mt-4 text-sm font-medium text-slate-500">
                        Finding opportunities for you...
                      </p>
                    </div>
                  ) : featuredJobs.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                      <BriefcaseBusiness
                        className="mx-auto text-slate-300"
                        size={38}
                      />
                      <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                        No matching jobs found
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        Try another keyword or location, or clear your filters.
                      </p>
                      <button
                        onClick={() => {
                          setSelectedCategory("");
                          setSearchKeyword("");
                          setSearchLocation("");
                          fetchJobs();
                        }}
                        className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                      >
                        Show all jobs
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {featuredJobs.slice(0, 6).map((job) => (
                        <article
                          key={job._id}
                          className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-300/40"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-blue-50 text-lg font-black text-blue-700">
                              {job.company?.logo ? (
                                <img
                                  src={job.company.logo}
                                  alt={`${job.company?.name || "Company"} logo`}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                getCompanyInitial(job.company?.name)
                              )}
                            </div>
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                              {job.status || "Active"}
                            </span>
                          </div>

                          <div className="mt-5 flex-1">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                              {job.category || "Opportunity"}
                            </p>
                            <h3 className="mt-2 text-xl font-extrabold leading-snug text-slate-950 transition group-hover:text-blue-700">
                              {job.title}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-slate-500">
                              {job.company?.name || "Company"}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                <MapPin size={13} />
                                {job.location || "Location not specified"}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                <Clock3 size={13} />
                                {job.jobType || "Job"}
                              </span>
                            </div>
                          </div>

                          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                Compensation
                              </p>
                              <p className="mt-1 text-sm font-extrabold text-slate-900">
                                {formatSalary(job.salary)}
                              </p>
                            </div>
                            <Link
                              to={`/jobs/${job._id}`}
                              className="inline-flex items-center gap-1 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                            >
                              Details <ArrowRight size={15} />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* Platform value */}
              <section
                id="about"
                className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24 lg:px-8"
              >
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-600">
                      Why JobConnect
                    </p>
                    <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
                      A simpler way to move your career forward.
                    </h2>
                    <p className="mt-5 max-w-xl leading-8 text-slate-500">
                      JobConnect brings job seekers, recruiters, and platform
                      administrators together in one organized space. Find
                      opportunities, manage applications, and streamline
                      recruitment from one place.
                    </p>
                    <div className="mt-8 space-y-4">
                      {[
                        "Discover jobs and apply with your resume",
                        "Track application progress in one place",
                        "Help recruiters manage openings and applicants",
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            className="mt-0.5 shrink-0 text-emerald-500"
                            size={20}
                          />
                          <span className="font-semibold text-slate-700">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Link
                      to="/register"
                      className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                    >
                      Join JobConnect <ArrowRight size={18} />
                    </Link>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-950 p-7 text-white sm:col-span-2">
                      <div className="flex items-center justify-between">
                        <div className="rounded-2xl bg-white/10 p-3 text-blue-300">
                          <Globe2 size={25} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                          One connected platform
                        </span>
                      </div>
                      <h3 className="mt-7 text-2xl font-black">
                        From discovery to decision.
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-7 text-slate-400">
                        A focused workflow for candidates, recruiters, and
                        administrators.
                      </p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-6">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 w-fit">
                        <BriefcaseBusiness size={23} />
                      </div>
                      <p className="mt-5 text-3xl font-black text-slate-950">
                        {featuredJobs.length}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-500">
                        Jobs currently returned
                      </p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-6">
                      <div className="rounded-xl bg-violet-50 p-3 text-violet-600 w-fit">
                        <Building2 size={23} />
                      </div>
                      <p className="mt-5 text-3xl font-black text-slate-950">
                        {companyCount}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-500">
                        Companies in job listings
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Recruiter call to action */}
              <section className="px-5 pb-24 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl bg-blue-600 px-7 py-10 text-white shadow-xl shadow-blue-900/15 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-12">
                  <div className="max-w-2xl">
                    <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-100">
                      For employers
                    </p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                      Build your team with JobConnect.
                    </h2>
                    <p className="mt-3 leading-7 text-blue-100">
                      Create a recruiter account, publish opportunities, and
                      manage applicants through your recruiter workspace.
                    </p>
                  </div>
                  <Link
                    to="/register"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-extrabold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    Start hiring <ArrowRight size={18} />
                  </Link>
                </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="bg-slate-950 px-5 pb-8 pt-14 text-white lg:px-8">
              <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
                <div className="sm:col-span-2">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-2xl font-black"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm">
                      JC
                    </span>
                    Job<span className="text-blue-400">Connect</span>
                  </Link>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                    Connecting talented people with meaningful career
                    opportunities. Build your future with JobConnect.
                  </p>
                </div>
                <div>
                  <h3 className="font-extrabold">Explore</h3>
                  <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
                    <a href="#home" className="transition hover:text-white">
                      Home
                    </a>
                    <a href="#jobs" className="transition hover:text-white">
                      Find Jobs
                    </a>
                    <a
                      href="#categories"
                      className="transition hover:text-white"
                    >
                      Categories
                    </a>
                    <a href="#about" className="transition hover:text-white">
                      About JobConnect
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="font-extrabold">Get started</h3>
                  <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
                    <Link to="/login" className="transition hover:text-white">
                      Log in
                    </Link>
                    <Link
                      to="/register"
                      className="transition hover:text-white"
                    >
                      Create account
                    </Link>
                    <Link
                      to="/register"
                      className="transition hover:text-white"
                    >
                      For employers
                    </Link>
                  </div>
                </div>
              </div>
              <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row">
                <p>
                  © {new Date().getFullYear()} JobConnect. All rights reserved.
                </p>
                <p>Built with the MERN Stack.</p>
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

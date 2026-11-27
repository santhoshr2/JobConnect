import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  Clock,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
} from "lucide-react";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [applyLoading, setApplyLoading] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");

  const handleApplySubmit = async (e) => {
    e.preventDefault();

    if (!resumeFile) {
      setApplyMessage("Please upload your resume.");
      return;
    }

    const token = localStorage.getItem("jobconnect_token");

    if (!token) {
      setApplyMessage("Please login to apply for this job.");
      return;
    }

    try {
      setApplyLoading(true);
      setApplyMessage("");

      const formData = new FormData();

      formData.append("resume", resumeFile);
      formData.append("coverLetter", coverLetter);

      const response = await axios.post(
        `http://localhost:5000/api/applications/${id}/apply`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setApplyMessage(response.data.message);

      setCoverLetter("");
      setResumeFile(null);
    } catch (error) {
      setApplyMessage(
        error.response?.data?.message ||
          "Application submission failed. Please try again.",
      );
    } finally {
      setApplyLoading(false);
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/jobs/${id}`,
        );

        setJob(response.data.job);
      } catch (err) {
        console.error("Failed to fetch job:", err);
        setError("Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-lg text-slate-500">
        Loading job details...
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-lg text-red-500">{error || "Job not found."}</p>
        <Link to="/" className="font-bold text-blue-600">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Building2 size={32} />
          </div>

          <p className="mt-6 font-semibold text-blue-600">{job.category}</p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            {job.title}
          </h1>

          <p className="mt-3 text-lg text-slate-500">
            {job.company?.name || "Company"}
          </p>

          <div className="mt-6 grid gap-4 border-y border-slate-100 py-6 sm:grid-cols-2">
            <div className="flex items-center gap-3 text-slate-600">
              <MapPin className="text-blue-600" />
              {job.location}
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <Clock className="text-blue-600" />
              {job.jobType}
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <BriefcaseBusiness className="text-blue-600" />
              {job.experience || "Not specified"}
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <CalendarDays className="text-blue-600" />
              {job.applicationDeadline
                ? new Date(job.applicationDeadline).toLocaleDateString("en-IN")
                : "Not specified"}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">Salary</h2>
            <p className="mt-2 text-slate-600">
              {job.salary?.currency || "INR"} {job.salary?.min || 0} -{" "}
              {job.salary?.max || 0}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">
              Job Description
            </h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
              {job.description}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">
              Required Skills
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.skills?.length > 0 ? (
                job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-slate-500">No specific skills listed.</p>
              )}
            </div>
          </div>

          <button
            onClick={() => {
              setApplyMessage("");
              setShowApplyForm(true);
            }}
            className="mt-10 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700"
          >
            Apply Now
          </button>

          {/* Application Form */}
          {showApplyForm && (
            <form
              onSubmit={handleApplySubmit}
              className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <h2 className="text-2xl font-bold text-slate-900">
                Apply for {job.title}
              </h2>

              <p className="mt-2 text-slate-500">
                Complete the details below to apply for this job.
              </p>

              {/* Cover Letter */}
              <div className="mt-6">
                <label className="mb-2 block font-semibold text-slate-700">
                  Cover Letter
                </label>

                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Write why you are suitable for this job..."
                  rows="5"
                  className="w-full rounded-xl border border-slate-300 bg-white p-4 outline-none focus:border-blue-500"
                />
              </div>

              {/* Resume Upload */}
              <div className="mt-6">
                <label className="mb-2 block font-semibold text-slate-700">
                  Upload Resume (PDF, DOC, DOCX)
                </label>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files[0] || null)}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3"
                />

                {resumeFile && (
                  <p className="mt-2 text-sm text-green-600">
                    Selected: {resumeFile.name}
                  </p>
                )}
              </div>

              {/* Success / Error Message */}
              {applyMessage && (
                <div className="mt-4 rounded-lg bg-blue-50 p-3 text-sm font-medium text-blue-700">
                  {applyMessage}
                </div>
              )}

              {/* Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={applyLoading}
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {applyLoading ? "Submitting..." : "Submit Application"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowApplyForm(false);
                    setApplyMessage("");
                  }}
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-600 hover:bg-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobDetails;

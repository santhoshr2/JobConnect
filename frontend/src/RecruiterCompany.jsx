import { useEffect, useState } from "react";
import axios from "axios";
import {
  Building2,
  Globe,
  MapPin,
  Mail,
  Save,
  LoaderCircle,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const RecruiterCompany = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    logo: "",
    website: "",
    industry: "",
    location: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [companyExists, setCompanyExists] = useState(false);

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const token = localStorage.getItem("jobconnect_token");

      const response = await axios.get(`${API_URL}/companies/my-company`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const company = response.data.company || response.data;

      if (company && company.name) {
        setFormData({
          name: company.name || "",
          description: company.description || "",
          logo: company.logo || "",
          website: company.website || "",
          industry: company.industry || "",
          location: company.location || "",
          email: company.email || "",
        });

        setCompanyExists(true);
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        setError(
          err.response?.data?.message || "Unable to load company profile.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const token = localStorage.getItem("jobconnect_token");

      const response = await axios.put(
        `${API_URL}/companies/my-company`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setCompanyExists(true);

      setMessage(
        response.data.message || "Company profile updated successfully!",
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update company profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoaderCircle size={40} className="animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-2 font-semibold text-blue-600">RECRUITER PORTAL</p>

          <h1 className="text-3xl font-bold text-slate-800">Company Profile</h1>

          <p className="mt-2 text-slate-500">
            Add your company information to JobConnect.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="flex items-center gap-3 border-b pb-5">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Building2 size={28} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Company Information
              </h2>

              <p className="text-sm text-slate-500">
                Enter your company details below.
              </p>
            </div>
          </div>

          {[
            {
              name: "name",
              label: "Company Name",
              placeholder: "Enter company name",
              required: true,
            },
            {
              name: "industry",
              label: "Industry",
              placeholder: "e.g. Information Technology",
            },
            {
              name: "website",
              label: "Website URL",
              placeholder: "https://example.com",
            },
            {
              name: "logo",
              label: "Company Logo URL",
              placeholder: "https://example.com/logo.png",
            },
            {
              name: "location",
              label: "Company Location",
              placeholder: "e.g. Puducherry, India",
            },
            {
              name: "email",
              label: "Contact Email",
              placeholder: "company@example.com",
              type: "email",
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                {field.label}
              </label>

              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required || false}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          ))}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Company Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Tell us about your company..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {formData.logo && (
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">
                Logo Preview
              </p>

              <img
                src={formData.logo}
                alt="Company Logo"
                className="h-20 w-20 rounded-lg border object-contain p-2"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          {message && (
            <p className="rounded-lg bg-green-100 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {saving ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save size={20} />
                Update Company Profile
              </>
            )}
          </button>

          {companyExists && (
            <p className="text-center text-sm text-green-600">
              Your company profile is available.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default RecruiterCompany;

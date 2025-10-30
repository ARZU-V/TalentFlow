import React, { useState, useEffect } from "react";
import axios from "axios";
import { type Job } from "../../services/seed/jobsSeed";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface JobModalProps {
  job?: Job | null;
  onClose: () => void;
  onSave: () => void;
}

const JobModal: React.FC<JobModalProps> = ({ job, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: job?.title || "",
    location: job?.location || "",
    jobType:
      (job?.jobType as "Full-time" | "Remote" | "Part-time" | "Contract") ||
      "Full-time",
    salary: job?.salary || "",
    description: job?.description || "",
    requirements: job?.requirements.join("\n") || "",
    tags: job?.tags.join(", ") || "",
    status: job?.status || "active",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const jobData = {
        ...formData,
        requirements: formData.requirements
          .split("\n")
          .filter((r) => r.trim()),
        tags: formData.tags
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
      };

      if (job) {
        await axios.patch(`/jobs/${job.id}`, jobData);
      } else {
        await axios.post("/jobs", jobData);
      }
      toast.success("Job saved successfully");
      onSave();
    } catch (error) {
      // <-- FIX WAS HERE
      console.error("Error saving job:", error);
      toast.error("Error saving job");
    } finally {
      // <-- AND HERE
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-4xl text-gray-300 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-xl font-semibold text-white">
            {job ? "Edit Job Posting" : "Create New Job"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* --- Main Column (Left) --- */}
            <div className="lg:col-span-2 space-y-4">
              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Job Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                    errors.title ? "border-rose-500" : "border-gray-600"
                  }`}
                  placeholder="e.g., Senior React Developer"
                />
                {errors.title && (
                  <p className="text-rose-400 text-xs mt-1">{errors.title}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                    errors.description ? "border-rose-500" : "border-gray-600"
                  }`}
                  placeholder="Describe the role, responsibilities..."
                />
                {errors.description && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Requirements */}
              <div>
                <label
                  htmlFor="requirements"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Requirements (one per line)
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="3+ years of React&#10;Strong TypeScript skills"
                />
              </div>
            </div>

            {/* --- Sidebar (Right) --- */}
            <div className="lg:col-span-1 space-y-4">
              {/* Status */}
              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {/* Job Type */}
              <div>
                <label
                  htmlFor="jobType"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Job Type
                </label>
                <select
                  id="jobType"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="e.g., San Francisco, CA"
                />
              </div>

              {/* Salary */}
              <div>
                <label
                  htmlFor="salary"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Salary Range
                </label>
                <input
                  type="text"
                  id="salary"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="e.g., $60K - $120K"
                />
              </div>

              {/* Tags */}
              <div>
                <label
                  htmlFor="tags"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="React, TypeScript, Remote"
                />
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 flex justify-end gap-3 border-t border-gray-700 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-teal-600 text-white hover:bg-teal-500 disabled:opacity-50 transition-colors"
            >
              {loading ? "Saving..." : job ? "Update Job" : "Create Job"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default JobModal;
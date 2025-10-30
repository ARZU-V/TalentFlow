import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import type { Job } from "../services/seed/jobsSeed";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface JobDetailsProps {
  job: Job | null;
  onClose: () => void;
  onSave: () => void;
}

const JobDetails: React.FC<JobDetailsProps> = ({ job, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "Full-time",
    tags: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title,
        description: job.description,
        requirements: job.requirements.join("\n"), // Convert array to string
        salary: job.salary,
        location: job.location,
        jobType: job.jobType,
        tags: job.tags.join(", "), // Convert array to string
      });
    }
  }, [job]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      ...formData,
      requirements: formData.requirements
        .split("\n")
        .filter((req) => req.trim() !== ""),
      tags: formData.tags.split(",").map((tag) => tag.trim()),
    };

    try {
      if (job) {
        await axios.patch(`/jobs/${job.id}`, payload);
        toast.success("Job updated successfully!");
      } else {
        await axios.post("/jobs", payload);
        toast.success("Job created successfully!");
      }
      onSave();
    } catch (error) {
      console.error("Error saving job:", error);
      toast.error("Failed to save job.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-2xl text-gray-300"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">
            {job ? "Edit Job" : "Create New Job"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
            {/* Form Fields */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1.5">
                Job Title
              </label>
              <input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
                <input id="location" name="location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500" />
              </div>
              <div>
                <label htmlFor="salary" className="block text-sm font-medium text-gray-300 mb-1.5">Salary</label>
                <input id="salary" name="salary" value={formData.salary} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500" />
              </div>
            </div>
            
            <div>
              <label htmlFor="jobType" className="block text-sm font-medium text-gray-300 mb-1.5">Job Type</label>
              <select id="jobType" name="jobType" value={formData.jobType} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500">
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Remote</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500"></textarea>
            </div>

            <div>
              <label htmlFor="requirements" className="block text-sm font-medium text-gray-300 mb-1.5">Requirements (one per line)</label>
              <textarea id="requirements" name="requirements" value={formData.requirements} onChange={handleChange} rows={4} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500"></textarea>
            </div>

            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-gray-300 mb-1.5">Tags (comma-separated)</label>
              <input id="tags" name="tags" value={formData.tags} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-teal-500 focus:border-teal-500" />
            </div>
          </div>
          
          <div className="p-6 flex justify-end gap-3 border-t border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-teal-600 text-white hover:bg-teal-500 disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Job"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default JobDetails;
import React, { useState } from "react";
import axios from "axios";
import { type Job } from "../../services/seed/jobsSeed";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { X, Send } from "lucide-react"; // <-- Import new icons

interface ApplicationModalProps {
  job: Job;
  onClose: () => void;
  onSuccess: () => void;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({
  job,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    candidateName: "",
    candidateEmail: "",
    candidatePhone: "",
    coverLetter: "",
    experience: "",
    education: "",
    skills: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.candidateName.trim()) {
      newErrors.candidateName = "Name is required";
    }

    if (!formData.candidateEmail.trim()) {
      newErrors.candidateEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.candidateEmail)) {
      newErrors.candidateEmail = "Please enter a valid email";
    }

    if (!formData.candidatePhone.trim()) {
      newErrors.candidatePhone = "Phone number is required";
    }

    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = "Cover letter is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const candidateData = {
        jobId: job.id,
        name: formData.candidateName,
        email: formData.candidateEmail,
        phone: formData.candidatePhone,
        resume: "", // Will be set by the system
        coverLetter: formData.coverLetter,
        experience: formData.experience,
        education: formData.education,
        skills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s),
        stage: "applied" as const,
        // Add other required fields from your seed
        appliedAt: new Date(),
        updatedAt: new Date(),
      };

      await axios.post("/applications", candidateData);
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error submitting application:", error);
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
        className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-2xl text-gray-300 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 flex-shrink-0">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Apply for Position
            </h2>
            <p className="text-teal-400 font-medium">{job.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="candidateName"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="candidateName"
                  name="candidateName"
                  value={formData.candidateName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                    errors.candidateName
                      ? "border-rose-500"
                      : "border-gray-600"
                  }`}
                  placeholder="John Doe"
                />
                {errors.candidateName && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.candidateName}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="candidateEmail"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="candidateEmail"
                  name="candidateEmail"
                  value={formData.candidateEmail}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                    errors.candidateEmail
                      ? "border-rose-500"
                      : "border-gray-600"
                  }`}
                  placeholder="john@example.com"
                />
                {errors.candidateEmail && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.candidateEmail}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="candidatePhone"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="candidatePhone"
                  name="candidatePhone"
                  value={formData.candidatePhone}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                    errors.candidatePhone
                      ? "border-rose-500"
                      : "border-gray-600"
                  }`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.candidatePhone && (
                  <p className="text-rose-400 text-xs mt-1">
                    {errors.candidatePhone}
                  </p>
                )}
              </div>

              {/* Education */}
              <div>
                <label
                  htmlFor="education"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Education
                </label>
                <input
                  type="text"
                  id="education"
                  name="education"
                  value={formData.education}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Bachelor's in Computer Science"
                />
              </div>
            </div>

            {/* Experience */}
            <div>
              <label
                htmlFor="experience"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Professional Experience
              </label>
              <textarea
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Describe your relevant work experience..."
              />
            </div>

            {/* Skills */}
            <div>
              <label
                htmlFor="skills"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Skills (comma-separated)
              </label>
              <input
                type="text"
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                className="w-full px-3 py-2.5 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="React, TypeScript, Node.js, Python"
              />
            </div>

            {/* Cover Letter */}
            <div>
              <label
                htmlFor="coverLetter"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Cover Letter *
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleInputChange}
                rows={4}
                className={`w-full px-3 py-2.5 rounded-lg bg-gray-700 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                  errors.coverLetter
                    ? "border-rose-500"
                    : "border-gray-600"
                }`}
                placeholder="Tell us why you're interested in this position..."
              />
              {errors.coverLetter && (
                <p className="text-rose-400 text-xs mt-1">
                  {errors.coverLetter}
                </p>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 flex justify-end space-x-3 border-t border-gray-700 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-teal-600 text-white hover:bg-teal-500 disabled:opacity-50 transition-colors
                         flex items-center gap-2"
            >
              {loading ? "Submitting..." : "Submit Application"}
              {!loading && <Send size={16} />}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ApplicationModal;
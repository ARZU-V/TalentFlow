import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import type { Assessment } from "../services/seed/assessmentsSeed";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ClipboardPlus,
  Plus,
  Trash2,
  Edit,
  Eye,
  BarChart2,
  X,
  Briefcase,
  Search,
} from "lucide-react";

// --- Interfaces ---
interface AssessmentsResponse {
  data: Assessment[];
}
interface JobsResponse {
  data: Job[];
}

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
  },
};

// --- NEW Dark-Themed Skeleton ---
const LoadingSkeleton: React.FC = () => (
  <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
    <div className="flex justify-between items-center mb-8">
      <div>
        <div className="h-8 w-48 bg-gray-700 rounded-lg mb-2"></div>
        <div className="h-4 w-72 bg-gray-800 rounded-md"></div>
      </div>
      <div className="h-10 w-40 bg-gray-800 rounded-lg"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-56 bg-gray-900 border border-gray-800 rounded-xl"></div>
      ))}
    </div>
  </div>
);

// --- NEW Job Selection Modal ---
const JobSelectionModal: React.FC<{
  jobs: Job[];
  assessments: Assessment[];
  onClose: () => void;
  onSelect: (jobId: string) => void;
}> = ({ jobs, assessments, onClose, onSelect }) => {
  const [search, setSearch] = useState("");

  // Filter out jobs that already have an assessment
  const availableJobs = useMemo(() => {
    const assessedJobIds = new Set(assessments.map((a) => a.jobId));
    return jobs.filter(
      (job) =>
        !assessedJobIds.has(job.id) &&
        job.status === "active" &&
        job.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [jobs, assessments, search]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-2xl text-gray-300 flex flex-col max-h-[80vh]"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">
            Create New Assessment
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-sm text-gray-400 mb-4">
            Select an active job to create a new assessment for. Jobs that
            already have an assessment are not shown.
          </p>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={20} />
            </span>
            <input
              type="text"
              placeholder="Search active jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-lg bg-gray-700 text-gray-300 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 space-y-3">
          {availableJobs.length > 0 ? (
            availableJobs.map((job) => (
              <button
                key={job.id}
                onClick={() => onSelect(job.id)}
                className="w-full flex items-center gap-4 p-4 rounded-lg bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-teal-500 transition-all"
              >
                <Briefcase size={20} className="text-teal-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-medium text-white">{job.title}</p>
                  <p className="text-sm text-gray-400">{job.location}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">No available jobs found.</p>
            </div>
          )}
        </div>

        <div className="p-6 flex justify-end gap-3 border-t border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---
const Assessments: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showJobModal, setShowJobModal] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [assessmentsResponse, jobsResponse] = await Promise.all([
        axios.get<AssessmentsResponse>("/assessments"),
        axios.get<JobsResponse>("/jobs?pageSize=100"),
      ]);
      setAssessments(assessmentsResponse.data.data);
      setJobs(jobsResponse.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Refresh data when navigating back
  useEffect(() => {
    if (location.pathname === "/dashboard/assessments") {
      fetchData();
    }
  }, [location.pathname, fetchData]);

  const handleDeleteAssessment = async (assessmentId: string) => {
    if (!window.confirm("Are you sure you want to delete this assessment?")) return;
    try {
      await axios.delete(`/assessments/${assessmentId}`);
      toast.success("Assessment deleted successfully");
      fetchData();
    } catch (error) {
      console.error("Error deleting assessment:", error);
      toast.error("Error deleting assessment");
    }
  };

  const handleJobSelected = (jobId: string) => {
    setShowJobModal(false);
    navigate(`/assessments/builder/${jobId}`);
  };

  const getJobTitle = (jobId: string) => {
    return jobs.find((j) => j.id === jobId)?.title || "Unknown Job";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-300">
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white mb-1">
                Assessment Hub
              </h1>
              <p className="text-lg text-gray-400">
                Create, manage, and review candidate assessments.
              </p>
            </div>
            <button
              onClick={() => setShowJobModal(true)}
              className="px-4 py-2.5 rounded-lg text-sm font-medium
                         bg-teal-600 text-white hover:bg-teal-500
                         flex items-center gap-2 self-start md:self-center
                         shadow-lg hover:shadow-teal-500/30 transition-all"
            >
              <Plus size={16} />
              <span>New Assessment</span>
            </button>
          </div>
        </motion.div>

        {/* --- Assessments List --- */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {assessments.length === 0 ? (
            <motion.div
              variants={itemVariants}
              className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl"
            >
              <ClipboardPlus size={48} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-white">
                No assessments created yet
              </h3>
              <p className="mt-2 text-gray-400">
                Get started by creating your first assessment.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assessments.map((assessment) => (
                <motion.div
                  key={assessment.id}
                  variants={itemVariants}
                  layout
                  className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg 
                             flex flex-col overflow-hidden"
                >
                  <div className="p-6 flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {assessment.title || "Assessment"}
                    </h3>
                    <p className="text-sm text-teal-400 font-medium mb-4">
                      For: {getJobTitle(assessment.jobId)}
                    </p>
                    <div className="flex gap-4 text-sm text-gray-400">
                      <span>
                        <strong className="text-white">
                          {assessment.sections.length}
                        </strong>{" "}
                        Sections
                      </span>
                      <span>
                        <strong className="text-white">
                          {assessment.sections.reduce(
                            (total, s) => total + s.questions.length,
                            0
                          )}
                        </strong>{" "}
                        Questions
                      </span>
                    </div>
                  </div>
                  
                  {/* Action Footer */}
                  <div className="p-4 bg-gray-800/50 border-t border-gray-800 flex justify-end gap-2">
                    <button
                      onClick={() => navigate(`/assessments/builder/${assessment.jobId}`)}
                      className="p-2 rounded-md text-gray-400 hover:text-sky-400 hover:bg-gray-700"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => navigate(`/assessments/preview/${assessment.jobId}`)}
                      className="p-2 rounded-md text-gray-400 hover:text-teal-400 hover:bg-gray-700"
                      title="Preview"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => navigate(`/assessments/results/${assessment.jobId}`)}
                      className="p-2 rounded-md text-gray-400 hover:text-emerald-400 hover:bg-gray-700"
                      title="Results"
                    >
                      <BarChart2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteAssessment(assessment.id)}
                      className="p-2 rounded-md text-gray-400 hover:text-rose-500 hover:bg-gray-700"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* --- Job Selection Modal --- */}
      <AnimatePresence>
        {showJobModal && (
          <JobSelectionModal
            jobs={jobs}
            assessments={assessments}
            onClose={() => setShowJobModal(false)}
            onSelect={handleJobSelected}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Assessments;
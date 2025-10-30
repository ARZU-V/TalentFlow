import React, { useState, useEffect, useCallback } from "react"; // 1. Import useCallback
import { useNavigate } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import JobModal from "../components/Jobs/JobModal";
import { DeleteConfirmationModal } from "../components/Jobs/DeleteConfirmationModal";
import { toast } from "react-hot-toast";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  Search,
  Plus,
  Users,
  Eye,
  Edit2,
  Archive,
  Trash2,
  GripVertical,
  ChevronLeft,
  ChevronRight,
  Briefcase,
} from "lucide-react";
import { Button } from "../components/ui/Button";

// --- API Response Interface ---
interface JobsResponse {
  data: Job[];
  total: number;
  page: number;
  pageSize: number;
}

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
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
        <div className="h-8 w-40 bg-gray-700 rounded-lg mb-2"></div>
        <div className="h-4 w-64 bg-gray-800 rounded-md"></div>
      </div>
      <div className="flex gap-4">
        <div className="h-10 w-36 bg-gray-800 rounded-lg"></div>
        <div className="h-10 w-32 bg-gray-800 rounded-lg"></div>
      </div>
    </div>
    <div className="h-16 bg-gray-800 rounded-lg mb-6"></div>
    <div className="bg-gray-900 border border-gray-800 rounded-xl space-y-4 p-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 bg-gray-800 rounded-lg"></div>
      ))}
    </div>
  </div>
);

// --- Main Component ---
const Jobs: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const [pageSize] = useState(10);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [draggedJob, setDraggedJob] = useState<Job | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  // 2. Wrap fetchJobs in useCallback
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get<JobsResponse>("/jobs", {
        params: { search, status: statusFilter, page: currentPage, pageSize },
      });
      setJobs(response.data.data);
      setTotalJobs(response.data.total);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, currentPage, pageSize]); // Add dependencies

  // 3. Wrap fetchCandidates in useCallback
  const fetchCandidates = useCallback(async () => {
    try {
      const response = await axios.get("/candidates");
      setCandidates(response.data.data || []);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
  }, []); // No dependencies

  // 4. Update useEffect to depend on the stable functions
  useEffect(() => {
    fetchJobs();
    fetchCandidates();
  }, [fetchJobs, fetchCandidates]);

  const handleArchive = async (job: Job) => {
    try {
      await axios.patch(`/jobs/${job.id}`, {
        status: job.status === "active" ? "archived" : "active",
      });
      toast.success(
        `Job ${job.status === "active" ? "archived" : "activated"}`
      );
      fetchJobs();
    } catch (error) {
      console.error("Error updating job status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (jobId: string) => {
    try {
      await axios.delete(`/jobs/${jobId}`);
      toast.success("Job deleted successfully");
      fetchJobs();
      setShowDeleteModal(false);
      setJobToDelete(null);
    } catch (error) {
      console.error("Error deleting job:", error);
      toast.error("Error deleting job");
    }
  };

  const getApplicationsForJob = (jobId: string) => {
    return candidates.filter((candidate) => candidate.jobId === jobId).length;
  };

  const handleDragStart = (e: React.DragEvent, job: Job) => {
    setDraggedJob(job);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (!draggedJob) return;

    const draggedIndex = jobs.findIndex((job) => job.id === draggedJob.id);
    if (draggedIndex === -1 || draggedIndex === targetIndex) {
      setDraggedJob(null);
      return;
    }

    const newJobs = [...jobs];
    const [movedJob] = newJobs.splice(draggedIndex, 1);
    newJobs.splice(targetIndex, 0, movedJob);
    setJobs(newJobs); // Optimistic update

    try {
      await axios.patch(`/jobs/${movedJob.id}/reorder`, {
        /* ... */
      });
    } catch (error) {
      console.error("Error reordering jobs:", error);
      fetchJobs(); // Rollback
    }
    setDraggedJob(null);
  };

  const totalPages = Math.ceil(totalJobs / pageSize);

  if (loading && jobs.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    // 1. Added min-h-screen and bg-gray-950 here for the full page background
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-gray-300">
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white mb-1">
                Job Postings
              </h1>
              <p className="text-lg text-gray-400">
                Create, manage, and track your open roles.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate("/dashboard/candidates")}
                className="px-4 py-2.5 rounded-lg text-sm font-medium
                         text-teal-300 bg-gray-800 border border-gray-700
                         hover:bg-gray-700 hover:text-white
                         flex items-center gap-2"
              >
                <Users size={16} />
                <span>View Candidates</span>
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium
                         bg-teal-600 text-white hover:bg-teal-500
                         flex items-center gap-2
                         shadow-lg hover:shadow-teal-500/30 transition-all"
              >
                <Plus size={16} />
                <span>Create New Job</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* --- Filters --- */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-4 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
                <Search size={20} />
              </span>
              <input
                type="text"
                placeholder="Search jobs by title or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-lg 
                         bg-gray-800 text-gray-300
                         border border-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-teal-500 
                         placeholder-gray-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="sm:w-48 w-full px-3 py-3 rounded-lg 
                       bg-gray-800 text-gray-300
                       border border-gray-700 
                       focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </motion.div>

        {/* --- Jobs List --- */}
        <motion.div
          layout
          className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg overflow-hidden"
        >
          {jobs.length === 0 ? (
            <div className="text-center py-20">
              <Briefcase size={40} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-white">No jobs found</h3>
              <p className="mt-1 text-gray-400">
                {search || statusFilter
                  ? "Try adjusting your search criteria."
                  : "Get started by creating your first job."}
              </p>
            </div>
          ) : (
            <motion.div
              layout
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="divide-y divide-gray-800"
            >
              {/* Table Header */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <div className="md:col-span-1"></div> {/* Drag Handle */}
                <div className="md:col-span-4">Job Title</div>
                <div className="md:col-span-2">Status</div>
                <div className="md:col-span-2">Applicants</div>
                <div className="md:col-span-3 text-right">Actions</div>
              </div>
              
              {/* Table Body */}
              {jobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  variants={itemVariants}
                  layout
                  draggable
                  onDragStart={(e) => handleDragStart(e, job)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 
                            hover:bg-gray-800/50 transition-colors duration-200 
                            ${
                              draggedJob?.id === job.id
                                ? "opacity-30 bg-gray-800"
                                : ""
                            }`}
                >
                  <div
                    className="md:col-span-1 text-gray-500 cursor-move hidden md:flex justify-center"
                    title="Drag to reorder"
                  >
                    <GripVertical size={20} />
                  </div>
                  
                  <div className="md:col-span-4 min-w-0">
                    <h3 className="text-base font-semibold text-white truncate">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-400 truncate">
                      {job.location}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <span
                      className={`px-2.5 py-1 text-xs font-medium rounded-full inline-flex items-center gap-1.5
                        ${
                          job.status === "active"
                            ? "bg-emerald-900 text-emerald-300"
                            : "bg-gray-700 text-gray-300"
                        }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          job.status === "active"
                            ? "bg-emerald-400"
                            : "bg-gray-400"
                        }`}
                      ></span>
                      {job.status}
                    </span>
                  </div>

                  <div className="md:col-span-2">
                    <span className="flex items-center gap-2 text-sm text-gray-300">
                      <Users size={16} className="text-gray-500" />
                      {getApplicationsForJob(job.id)}
                    </span>
                  </div>

                  <div className="md:col-span-3 flex md:justify-end items-center gap-2">
                    <button
                      onClick={() =>
                        navigate(`/dashboard/candidates?job=${job.id}`)
                      }
                      className="p-2 rounded-md text-gray-400 hover:text-teal-400 hover:bg-gray-700"
                      title="View Candidates"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => setEditingJob(job)}
                      className="p-2 rounded-md text-gray-400 hover:text-sky-400 hover:bg-gray-700"
                      title="Edit Job"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleArchive(job)}
                      className="p-2 rounded-md text-gray-400 hover:text-amber-400 hover:bg-gray-700"
                      title={job.status === "active" ? "Archive" : "Unarchive"}
                    >
                      <Archive size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteModal(true);
                        setJobToDelete(job);
                      }}
                      className="p-2 rounded-md text-gray-400 hover:text-rose-500 hover:bg-gray-700"
                      title="Delete Job"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* --- Pagination --- */}
          {totalPages > 1 && (
            <div className="p-4 border-t border-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">
                  Page{" "}
                  <span className="font-semibold text-white">{currentPage}</span>{" "}
                  of{" "}
                  <span className="font-semibold text-white">{totalPages}</span>
                </span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-2"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-2"
                  >
                    Next
                    <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* --- Modals --- */}
        <AnimatePresence>
          {(showCreateModal || editingJob) && (
            <JobModal
              job={editingJob}
              onClose={() => {
                setShowCreateModal(false);
                setEditingJob(null);
              }}
              onSave={() => {
                fetchJobs();
                setShowCreateModal(false);
                setEditingJob(null);
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showDeleteModal && jobToDelete && (
            <DeleteConfirmationModal
              isOpen={showDeleteModal}
              onClose={() => setShowDeleteModal(false)}
              onConfirm={() => handleDelete(jobToDelete.id)}
              jobTitle={jobToDelete.title}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Jobs;
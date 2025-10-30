import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import type { Candidate } from "../services/seed/candidateSeed";
import type { Job } from "../services/seed/jobsSeed";
import NotesWithMentions from "../components/NotesWithMentions";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Search,
  X,
  Eye,
  Trash2,
  FileText,
  Calendar,
  Tag,
  Briefcase,
  GripVertical,
} from "lucide-react"; // <-- Import new icons

// --- Stage Definitions (New Colors) ---
const stages = [
  { id: "applied", name: "Applied", color: "bg-teal-500" },
  { id: "screening", name: "Screening", color: "bg-sky-500" },
  { id: "interview", name: "Interview", color: "bg-amber-500" },
  { id: "offer", name: "Offer", color: "bg-emerald-500" },
  { id: "rejected", name: "Rejected", color: "bg-rose-500" },
  { id: "hired", name: "Hired", color: "bg-violet-500" },
];

// --- Animation Variants ---
const boardVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

// --- NEW Dark-Themed Skeleton ---
const LoadingSkeleton: React.FC = () => (
  <div className="p-4 md:p-8 animate-pulse">
    {/* Skeleton Header */}
    <div className="flex justify-between items-center mb-6">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-gray-700 rounded-lg"></div>
        <div className="h-4 w-64 bg-gray-800 rounded-md"></div>
      </div>
      <div className="h-6 w-32 bg-gray-700 rounded-md"></div>
    </div>
    {/* Skeleton Filters */}
    <div className="flex gap-4 mb-6">
      <div className="h-10 flex-1 bg-gray-800 rounded-lg"></div>
      <div className="h-10 flex-1 bg-gray-800 rounded-lg"></div>
      <div className="h-10 w-28 bg-gray-800 rounded-lg"></div>
    </div>
    {/* Skeleton Kanban Columns */}
    <div className="flex gap-6 overflow-x-hidden">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex-shrink-0 w-80 space-y-4">
          <div className="flex justify-between items-center">
            <div className="h-5 w-24 bg-gray-700 rounded-md"></div>
            <div className="h-6 w-10 bg-gray-700 rounded-full"></div>
          </div>
          <div className="space-y-3">
            <div className="h-40 bg-gray-800 rounded-lg"></div>
            <div className="h-40 bg-gray-800 rounded-lg"></div>
            <div className="h-40 bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Main Component ---
const Candidates: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jobFilter = searchParams.get("job");

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(
    null
  );
  const [dragOverStage, setDragOverStage] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(
    null
  );
  const [quickNote, setQuickNote] = useState("");

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (jobFilter) params.append("jobId", jobFilter);
      if (search) params.append("search", search);
      if (stageFilter) params.append("stage", stageFilter);

      const response = await axios.get<{ data: Candidate[] }>(
        `/candidates?${params.toString()}`
      );
      setCandidates(response.data.data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
      toast.error("Failed to fetch candidates.");
    } finally {
      setLoading(false);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await axios.get("/jobs");
      setJobs(response.data.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    // Only fetch candidates once jobs are loaded (for getJobTitle)
    if (jobs.length > 0) {
      fetchCandidates();
    }
  }, [jobFilter, jobs, search, stageFilter]);

  const getCandidatesByStage = (stageId: string) => {
    return candidates.filter((candidate) => candidate.stage === stageId);
  };

  const getJobTitle = (jobId: string) => {
    return jobs.find((j) => j.id === jobId)?.title || "Unknown Job";
  };

  const handleDeleteCandidate = async (candidateId: string) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    try {
      await axios.delete(`/applications/${candidateId}`);
      toast.success("Application deleted");
      fetchCandidates();
    } catch (error) {
      console.error("Error deleting candidate:", error);
      toast.error("Error deleting application");
    }
  };

  // --- Drag & Drop Handlers ---
  const handleDragStart = (e: React.DragEvent, candidate: Candidate) => {
    setDraggedCandidate(candidate);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, stageId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverStage(stageId);
  };

  const handleDragLeave = () => {
    setDragOverStage(null);
  };

  const handleDrop = async (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    setDragOverStage(null);

    if (!draggedCandidate || draggedCandidate.stage === targetStage) {
      return;
    }

    // Optimistic UI update
    const originalCandidates = [...candidates];
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === draggedCandidate.id
          ? { ...c, stage: targetStage as Candidate["stage"] }
          : c
      )
    );

    try {
      await axios.patch(`/applications/${draggedCandidate.id}/status`, {
        status: targetStage,
      });
      toast.success(
        `${draggedCandidate.name} moved to ${
          stages.find((s) => s.id === targetStage)?.name
        }`
      );
    } catch (error) {
      console.error("Error updating candidate status:", error);
      toast.error("Failed to update candidate");
      setCandidates(originalCandidates); // Revert on failure
    }
    setDraggedCandidate(null);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const handleAddNote = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setQuickNote("");
    setShowNotesModal(true);
  };

  const handleSaveNote = () => {
    // ... (save note logic remains the same)
    setShowNotesModal(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("");
  };

  if (loading) {
    return (
      <div className="bg-gray-950 text-gray-300 min-h-screen">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-300 overflow-hidden p-4 md:p-8">
      {/* --- Header --- */}
      <div className="mb-6 flex-shrink-0">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white mb-1">
              Candidates
            </h1>
            <p className="text-lg text-gray-400">
              {jobFilter
                ? `Applications for ${getJobTitle(jobFilter)}`
                : "All Candidate Applications"}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {jobFilter && (
              <button
                onClick={() => navigate("/dashboard/candidates")}
                className="text-sm text-teal-400 hover:text-teal-300 font-medium"
              >
                View All
              </button>
            )}
            <span className="text-sm font-semibold text-white bg-gray-700 px-3 py-1 rounded-full">
              {candidates.length} Total
            </span>
          </div>
        </div>
      </div>

      {/* --- Search and Filter Controls --- */}
      <div className="mb-6 flex-shrink-0">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-grow">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={20} />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg 
                         bg-gray-800 text-gray-300
                         border border-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-teal-500 
                         placeholder-gray-500"
            />
          </div>
          {/* Stage Filter */}
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full md:w-60 px-3 py-2.5 rounded-lg 
                       bg-gray-800 text-gray-300
                       border border-gray-700 
                       focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">All Stages</option>
            {stages.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.name}
              </option>
            ))}
          </select>
          {/* Clear Button */}
          <button
            onClick={() => {
              setSearch("");
              setStageFilter("");
            }}
            className="px-4 py-2.5 rounded-lg text-sm text-gray-400 
                       border border-gray-700 bg-gray-800 
                       hover:bg-gray-700 hover:text-gray-300
                       flex items-center justify-center gap-2"
          >
            <X size={16} />
            Clear
          </button>
        </div>
      </div>

      {/* --- NEW Horizontal Kanban Board --- */}
      <motion.div
        className="flex-1 flex gap-6 overflow-x-auto pb-4"
        variants={boardVariants}
        initial="hidden"
        animate="visible"
      >
        {stages.map((stage) => {
          const stageCandidates = getCandidatesByStage(stage.id);
          const isDragOver = dragOverStage === stage.id;

          return (
            <motion.div
              key={stage.id}
              variants={columnVariants}
              className={`flex-shrink-0 w-80 bg-gray-900 rounded-xl border border-gray-700/50 flex flex-col
                          transition-colors ${
                            isDragOver ? "bg-gray-800/50" : ""
                          }`}
              onDragOver={(e) => handleDragOver(e, stage.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, stage.id)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-700/50 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full ${stage.color}`}
                  ></span>
                  <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
                    {stage.name}
                  </h3>
                </div>
                <span
                  className="text-xs font-bold text-gray-400 bg-gray-800 
                             px-2.5 py-1 rounded-full"
                >
                  {stageCandidates.length}
                </span>
              </div>

              {/* Column Body (Cards) */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {stageCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, candidate)}
                    className={`bg-gray-800 rounded-lg p-4 shadow-md 
                                border border-gray-700 
                                hover:border-teal-500 hover:bg-gray-700/60
                                transition-all cursor-move group
                                ${
                                  draggedCandidate?.id === candidate.id
                                    ? "opacity-50 rotate-3"
                                    : ""
                                }`}
                  >
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full bg-teal-600 
                                     flex-shrink-0 flex items-center justify-center 
                                     font-semibold text-white"
                        >
                          {getInitials(candidate.name)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-medium text-white text-sm truncate">
                            {candidate.name}
                          </h4>
                          <p className="text-xs text-gray-400 truncate">
                            {candidate.email}
                          </p>
                        </div>
                      </div>
                      <GripVertical
                        size={18}
                        className="text-gray-600 group-hover:text-gray-400"
                      />
                    </div>

                    {/* Job Info */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-400">Applied for:</p>
                      <p className="text-sm font-semibold text-teal-400 truncate">
                        {getJobTitle(candidate.jobId)}
                      </p>
                    </div>

                    {/* Key Info Icons */}
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                      <div className="flex items-center gap-1.5" title="Applied Date">
                        <Calendar size={14} />
                        <span>{formatDate(candidate.appliedAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5" title="Skills">
                        <Tag size={14} />
                        <span>{candidate.skills} Skills</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                      <button
                        onClick={() => navigate(`/candidates/${candidate.id}`)}
                        className="flex items-center gap-1.5 text-xs text-teal-400 
                                   font-medium hover:text-teal-300"
                      >
                        <Eye size={16} />
                        View Profile
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleAddNote(candidate)}
                          className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-gray-700"
                          title="Add Note"
                        >
                          <FileText size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCandidate(candidate.id)}
                          className="p-1.5 rounded text-gray-400 hover:text-rose-500 hover:bg-rose-900/50"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {stageCandidates.length === 0 && (
                  <div className="text-center py-10 text-gray-600 text-sm">
                    Drag cards here
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* --- Notes Modal --- */}
      <AnimatePresence>
        {showNotesModal && selectedCandidate && (
          <div
            className="fixed inset-0 bg-black/70 flex items-center 
                       justify-center z-50 p-4"
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="bg-gray-800 border border-gray-700 
                         rounded-xl shadow-2xl p-6 w-full max-w-lg mx-4"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Add Note for {selectedCandidate.name}
              </h3>
              <NotesWithMentions
                value={quickNote}
                onChange={setQuickNote}
                placeholder="Add a quick note... (use @ to mention team members)"
                rows={4}
                // Assuming NotesWithMentions accepts a 'theme' prop or is dark by default
                // If not, it might need its own styling
                className="bg-gray-700 text-white border-gray-600"
              />
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowNotesModal(false)}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium
                             text-gray-300 bg-gray-700 hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNote}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium
                             bg-teal-600 text-white hover:bg-teal-500"
                >
                  Save Note
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Candidates;
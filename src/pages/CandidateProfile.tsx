import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import type { Candidate } from "../services/seed/candidateSeed";
import type { Job } from "../services/seed/jobsSeed";
import NotesWithMentions from "../components/NotesWithMentions";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  Mail,
  Phone,
  CalendarDays,
  Briefcase,

  Plus,
  Check,
  User,
  ClipboardCheck,
  MessageCircle,
  FileText,
  X,
  UserCheck,
  UserPlus,
} from "lucide-react"; // <-- Import icons

// --- Interface & Data ---
interface TimelineEvent {
  stage: string;
  date: Date;
  note: string;
}

const stages = [
  { id: "applied", name: "Applied", color: "bg-teal-500", icon: UserPlus },
  { id: "screening", name: "Screening", color: "bg-sky-500", icon: FileText },
  {
    id: "interview",
    name: "Interview",
    color: "bg-amber-500",
    icon: MessageCircle,
  },
  { id: "offer", name: "Offer", color: "bg-emerald-500", icon: ClipboardCheck },
  { id: "rejected", name: "Rejected", color: "bg-rose-500", icon: X },
  { id: "hired", name: "Hired", color: "bg-violet-500", icon: UserCheck },
];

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

const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: { duration: 0.15, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

// --- NEW Dark-Themed Skeleton ---
const LoadingSkeleton: React.FC = () => (
  <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
    {/* Header Skeleton */}
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex justify-between items-center mb-8">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gray-800"></div>
        <div>
          <div className="h-8 w-48 bg-gray-700 rounded-lg mb-2"></div>
          <div className="h-5 w-64 bg-gray-800 rounded-md"></div>
        </div>
      </div>
      <div className="h-10 w-24 bg-gray-800 rounded-lg"></div>
    </div>
    {/* Main Grid Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-36"></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-48"></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-64"></div>
      </div>
      <div className="lg:col-span-1">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-96"></div>
      </div>
    </div>
  </div>
);

// --- Main Component ---
const CandidateProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [newNote, setNewNote] = useState("");
  const [isStageMenuOpen, setIsStageMenuOpen] = useState(false);
  const stageMenuRef = useRef<HTMLDivElement>(null);

  // --- Data Fetching ---
  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // In a real app, you'd batch these, but for this structure:
      const candidateResponse = await axios.get(`/candidates/${id}`);
      setCandidate(candidateResponse.data);

      // Mock timeline as it's not in the seed
      const mockTimeline: TimelineEvent[] = [
        {
          stage: "applied",
          date: candidateResponse.data.appliedAt,
          note: "Candidate applied.",
        },
      ];
      setTimeline(mockTimeline);

      if (candidateResponse.data.jobId) {
        const jobResponse = await axios.get(
          `/jobs/${candidateResponse.data.jobId}`
        );
        setJob(jobResponse.data);
      }

      const savedNotes = localStorage.getItem(`candidate-notes-${id}`);
      if (savedNotes) {
        setNotes(savedNotes);
      }
    } catch (error) {
      console.error("Error fetching candidate data:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- Event Handlers ---
  const handleStageChange = async (newStage: string) => {
    if (!candidate || candidate.stage === newStage) return;
    setIsStageMenuOpen(false); // Close menu

    try {
      // Optimistic update
      setCandidate({ ...candidate, stage: newStage as Candidate["stage"] });

      // Mock API call
      // await axios.patch(`/candidates/${candidate.id}`, { stage: newStage });

      const newTimelineEvent: TimelineEvent = {
        stage: newStage,
        date: new Date(),
        note: `Moved to ${
          stages.find((s) => s.id === newStage)?.name || newStage
        }`,
      };
      setTimeline((prev) => [newTimelineEvent, ...prev]);
    } catch (error) {
      console.error("Error updating candidate stage:", error);
      setCandidate(candidate); // Revert on failure
    }
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const noteWithTimestamp = `[${new Date().toLocaleString()}]\n${newNote}`;
    const updatedNotes = notes
      ? `${noteWithTimestamp}\n\n${notes}` // Prepend new notes
      : noteWithTimestamp;
    setNotes(updatedNotes);
    setNewNote("");
    localStorage.setItem(`candidate-notes-${id}`, updatedNotes);
  };

  // --- Helpers ---
  const getStageInfo = (stageId: string) => {
    return (
      stages.find((s) => s.id === stageId) || {
        name: stageId,
        color: "bg-gray-500",
        icon: User,
      }
    );
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("");
  };

  const getTagColor = (tag: string) => {
    const hash = tag.split("").reduce((acc, char) => char.charCodeAt(0) + acc, 0);
    const colors = [
      "bg-teal-900 text-teal-200",
      "bg-sky-900 text-sky-200",
      "bg-amber-900 text-amber-200",
      "bg-rose-900 text-rose-200",
    ];
    return colors[hash % colors.length];
  };

  // --- Click Outside Hook for Stage Menu ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        stageMenuRef.current &&
        !stageMenuRef.current.contains(event.target as Node)
      ) {
        setIsStageMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // --- Render Logic ---
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <LoadingSkeleton />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-300 flex items-center justify-center">
        <div className="text-center bg-gray-900 p-12 rounded-xl border border-gray-800">
          <h1 className="text-2xl font-bold text-white mb-4">
            Candidate Not Found
          </h1>
          <button
            onClick={() => navigate("/dashboard/candidates")}
            className="px-5 py-2.5 rounded-lg text-sm font-medium
                       bg-teal-600 text-white hover:bg-teal-500"
          >
            Back to Pipeline
          </button>
        </div>
      </div>
    );
  }

  const currentStageInfo = getStageInfo(candidate.stage);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-300">
      <motion.div
        className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* --- NEW Profile Header Card --- */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900 border border-gray-800 rounded-xl 
                     p-6 mb-8
                     flex flex-col md:flex-row justify-between md:items-center gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full bg-teal-600 
                         flex-shrink-0 flex items-center justify-center 
                         font-bold text-2xl text-white"
            >
              {getInitials(candidate.name)}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white">
                {candidate.name}
              </h1>
              <p className="text-gray-400 text-lg">{candidate.email}</p>
              {job && (
                <p className="text-gray-400 mt-1">
                  Applied for:{" "}
                  <span
                    onClick={() => navigate(`/dashboard/jobs/${job.id}`)}
                    className="font-medium text-teal-400 hover:text-teal-300 cursor-pointer"
                  >
                    {job.title}
                  </span>
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => navigate("/dashboard/candidates")}
            className="px-4 py-2.5 rounded-lg text-sm font-medium
                       text-gray-300 bg-gray-800 border border-gray-700
                       hover:bg-gray-700 hover:text-white
                       flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Pipeline
          </button>
        </motion.div>

        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- Main Column (Left) --- */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            variants={containerVariants}
          >
            {/* --- NEW Stage Changer Card --- */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                Current Status
              </h2>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">
                  Last updated:{" "}
                  {new Date(candidate.updatedAt).toLocaleDateString()}
                </span>
                {/* Custom Dropdown Button */}
                <div className="relative" ref={stageMenuRef}>
                  <button
                    onClick={() => setIsStageMenuOpen(!isStageMenuOpen)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                                ${currentStageInfo.color} 
                                bg-opacity-20 text-${currentStageInfo.color.replace('bg-', '')}
                                hover:bg-opacity-30 transition-all`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${currentStageInfo.color}`}
                    ></span>
                    {currentStageInfo.name}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        isStageMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isStageMenuOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute right-0 mt-2 w-56 
                                   bg-gray-800 border border-gray-700 
                                   rounded-lg shadow-2xl z-10 py-1"
                      >
                        {stages.map((stage) => (
                          <button
                            key={stage.id}
                            onClick={() => handleStageChange(stage.id)}
                            className={`w-full text-left px-4 py-2 text-sm 
                                        flex items-center gap-3
                                        ${
                                          candidate.stage === stage.id
                                            ? "text-teal-400"
                                            : "text-gray-300 hover:bg-gray-700"
                                        }`}
                          >
                            <stage.icon
                              size={16}
                              className={stage.color.replace("bg-", "text-")}
                            />
                            {stage.name}
                            {candidate.stage === stage.id && (
                              <Check size={16} className="ml-auto" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* --- NEW Details Card --- */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6">
                Application Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <Mail size={20} className="text-gray-500 mt-1" />
                  <div>
                    <h3 className="text-sm text-gray-400">Email</h3>
                    <p className="text-base font-medium text-white">
                      {candidate.email}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone size={20} className="text-gray-500 mt-1" />
                  <div>
                    <h3 className="text-sm text-gray-400">Phone</h3>
                    <p className="text-base font-medium text-white">
                      {candidate.phone || "Not provided"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CalendarDays size={20} className="text-gray-500 mt-1" />
                  <div>
                    <h3 className="text-sm text-gray-400">Applied</h3>
                    <p className="text-base font-medium text-white">
                      {new Date(candidate.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Briefcase size={20} className="text-gray-500 mt-1" />
                  <div>
                    <h3 className="text-sm text-gray-400">Experience</h3>
                    <p className="text-base font-medium text-white">
                      {candidate.experience || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* --- NEW Skills Card --- */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {/* --- FIX IS HERE --- */}
                {candidate.skills && candidate.skills.length > 0 ? (
                  candidate.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium ${getTagColor(
                        skill
                      )}`}
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No skills listed.</p>
                )}
              </div>
            </motion.div>
            {/* --- NEW Notes Card --- */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Notes</h2>
              <div className="space-y-4">
                <NotesWithMentions
                  value={newNote}
                  onChange={setNewNote}
                  placeholder="Add a note... (use @ to mention team members)"
                  rows={3}
                  className="bg-gray-800 text-white border-gray-700"
                />
                <button
                  onClick={handleAddNote}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium
                             bg-teal-600 text-white hover:bg-teal-500
                             flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Note
                </button>
                {notes && (
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-gray-400 mb-3">
                      Previous Notes
                    </h3>
                    <div className="max-h-64 overflow-y-auto space-y-4 pr-2">
                      {notes.split("\n\n").map((note, index) => (
                        <div
                          key={index}
                          className="bg-gray-800 p-4 rounded-lg"
                        >
                          <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans">
                            {note}
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* --- Sidebar (Right) --- */}
          <motion.div
            className="lg:col-span-1 space-y-8"
            variants={itemVariants}
          >
            {/* --- NEW Timeline Card --- */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-white mb-6">
                Candidate Timeline
              </h2>
              <div className="relative space-y-6">
                {/* Vertical timeline bar */}
                <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gray-700"></div>

                {timeline.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No timeline events yet.
                  </p>
                ) : (
                  timeline.map((event, index) => {
                    const stageInfo = getStageInfo(event.stage);
                    return (
                      <div
                        key={index}
                        className="relative flex gap-4 items-start"
                      >
                        <div
                          className={`flex-shrink-0 w-10 h-10 rounded-full 
                                     bg-gray-800 ${stageInfo.color.replace(
                                       "bg-",
                                       "text-"
                                     )}
                                     flex items-center justify-center 
                                     ring-4 ring-gray-900 z-10`}
                        >
                          <stageInfo.icon size={20} />
                        </div>
                        <div className="flex-grow pt-1.5">
                          <p className="text-sm font-medium text-white">
                            {stageInfo.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(event.date).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-300 mt-1">
                            {event.note}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default CandidateProfile;
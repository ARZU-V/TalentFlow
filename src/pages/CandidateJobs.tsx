import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import JobCard from "../components/common/JobCard";
import { Button } from "../components/ui/Button";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Search,
  ArrowLeft,
  SearchX,
  X,
  Send,
  Briefcase,
  DollarSign,
  MapPin,
  Check,
} from "lucide-react"; // <-- Import new icons

// --- API Response Interface ---
interface JobsResponse {
  data: Job[];
  total: number;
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

const detailPaneVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
  },
};

// --- NEW 3-Column Dark-Themed Skeleton ---
const LoadingSkeleton: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-6 h-full p-8 animate-pulse">
    {/* Column 1: Filters */}
    <aside className="md:col-span-1 lg:col-span-1 h-full space-y-6">
      <div className="h-9 w-24 bg-gray-800 rounded-lg"></div>
      <div className="h-11 w-full bg-gray-800 rounded-lg"></div>
      <div className="h-4 w-1/3 bg-gray-800 rounded-md mb-4"></div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-9 w-full bg-gray-800 rounded-lg"></div>
        ))}
      </div>
    </aside>

    {/* Column 2: Job List */}
    <main className="md:col-span-3 lg:col-span-1 h-full space-y-4">
      <div className="h-5 w-1/2 bg-gray-800 rounded-md"></div>
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-56 bg-gray-800 rounded-2xl"></div>
      ))}
    </main>

    {/* Column 3: Job Detail */}
    <aside className="hidden lg:block lg:col-span-1 h-full">
      <div className="bg-gray-800 rounded-2xl h-full p-6">
        <div className="h-12 w-1/2 bg-gray-700 rounded-lg mb-6"></div>
        <div className="h-5 w-1/3 bg-gray-700 rounded-md mb-2"></div>
        <div className="h-5 w-1/4 bg-gray-700 rounded-md mb-8"></div>
        <div className="space-y-3">
          <div className="h-4 w-full bg-gray-700 rounded-md"></div>
          <div className="h-4 w-full bg-gray-700 rounded-md"></div>
          <div className="h-4 w-3/4 bg-gray-700 rounded-md"></div>
        </div>
      </div>
    </aside>
  </div>
);

// --- Main Component ---
const CandidateJobs: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const jobTypes = ["All", "Full-time", "Remote", "Part-time", "Contract"];

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await axios.get<JobsResponse>("/jobs", {
          params: {
            status: "active",
            pageSize: 20, // Get a larger batch for scrolling
          },
        });
        
        const jobsData = response.data?.data || [];
        const sortedJobs = jobsData.sort(
          (a: Job, b: Job) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        
        setJobs(sortedJobs);
        // Set the first job as selected by default on load
        if (sortedJobs.length > 0) {
          setSelectedJob(sortedJobs[0]);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Memoized filtering
  const filteredJobs = useMemo(() => {
    return jobs
      .filter((job) => {
        if (selectedType === "All") return true;
        return job.jobType === selectedType;
      })
      .filter((job) => {
        if (search === "") return true;
        const lowerSearch = search.toLowerCase();
        return (
          job.title.toLowerCase().includes(lowerSearch) ||
          job.companyName.toLowerCase().includes(lowerSearch) ||
          job.tags.some(tag => tag.toLowerCase().includes(lowerSearch))
        );
      });
  }, [jobs, search, selectedType]);

  // Update selected job if it's filtered out
  useEffect(() => {
    if (selectedJob && !filteredJobs.find(j => j.id === selectedJob.id)) {
      setSelectedJob(filteredJobs.length > 0 ? filteredJobs[0] : null);
    }
  }, [filteredJobs, selectedJob]);


  if (loading) {
    return (
      <div className="h-screen bg-gray-950 overflow-hidden">
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-950 text-gray-300 flex flex-col">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-6 p-8 overflow-hidden">
        
        {/* --- Column 1: Filters (Sticky Sidebar) --- */}
        <aside className="md:col-span-1 lg:col-span-1 h-full flex flex-col gap-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-teal-400 hover:text-teal-300 hover:bg-gray-800 self-start"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Button>

          {/* Search */}
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={20} />
            </span>
            <input
              type="text"
              id="search-jobs"
              placeholder="Title, company, or tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-lg 
                         bg-gray-800 text-gray-300
                         border border-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-teal-500 
                         placeholder-gray-500"
            />
          </div>
          
          {/* Type Filter */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-medium text-gray-400 mb-2 px-2">
              Filter by Type
            </h3>
            {jobTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`w-full px-4 py-2.5 rounded-lg text-left text-sm font-semibold
                            transition-all duration-200 
                            flex items-center justify-between
                            ${
                              selectedType === type
                                ? "bg-teal-600 text-white shadow-lg"
                                : "text-gray-300 hover:bg-gray-800"
                            }`}
              >
                {type}
                {selectedType === type && <Check size={16} />}
              </button>
            ))}
          </div>
        </aside>

        {/* --- Column 2: Job List (Scrollable) --- */}
        <main className="md:col-span-3 lg:col-span-1 h-full flex flex-col gap-4">
          <h2 className="text-lg text-gray-400 font-medium px-2">
            Showing{" "}
            <span className="font-semibold text-white">
              {filteredJobs.length}
            </span>{" "}
            jobs
          </h2>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {filteredJobs.length === 0 ? (
              <div className="bg-gray-900 rounded-2xl shadow-lg border border-gray-800 h-full flex items-center justify-center">
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <SearchX size={40} className="text-gray-500" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    No Jobs Found
                  </h3>
                  <p className="text-gray-400">
                    Try adjusting your search criteria.
                  </p>
                </div>
              </div>
            ) : (
              <motion.div
                layout
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {filteredJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    variants={itemVariants}
                    layout
                    onClick={() => setSelectedJob(job)}
                    className={`w-full
                      ${selectedJob?.id === job.id 
                        ? "border-teal-500 border-2" 
                        : "border-gray-800 border-2"}
                      rounded-2xl transition-all
                    `}
                  >
                    {/* The JobCard is now just a view, the click is handled here */}
                    <JobCard job={job} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </main>
        
        {/* --- Column 3: Job Details (Sticky) --- */}
        <aside className="hidden lg:block lg:col-span-1 h-full">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl h-full flex flex-col overflow-hidden">
            <AnimatePresence mode="wait">
              {!selectedJob ? (
                <motion.div
                  key="empty"
                  variants={detailPaneVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col items-center justify-center h-full text-center p-10"
                >
                  <Briefcase size={60} className="text-gray-700 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Select a job
                  </h3>
                  <p className="text-gray-500">
                    Choose a job from the list to see the full details here.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={selectedJob.id}
                  variants={detailPaneVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col h-full"
                >
                  {/* Header */}
                  <div className="p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-bold text-white mb-2">
                      {selectedJob.title}
                    </h2>
                    <p className="text-lg font-medium text-teal-400">
                      {selectedJob.companyName}
                    </p>
                    <div className="flex items-center gap-6 mt-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <DollarSign size={16} /> {selectedJob.salary}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} /> {selectedJob.location}
                      </span>
                    </div>
                  </div>
                  
                  {/* Scrollable Body */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3">Description</h4>
                      <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                        {selectedJob.description}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3">Requirements</h4>
                      <ul className="space-y-2 list-disc list-inside">
                        {selectedJob.requirements.map((req, i) => (
                          <li key={i} className="text-gray-300 leading-relaxed">
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 rounded-full text-xs font-medium 
                                       bg-gray-800 text-teal-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Button */}
                  <div className="p-6 border-t border-gray-800 mt-auto">
                    <Button
                      variant="default"
                      size="lg"
                      className="w-full bg-teal-600 hover:bg-teal-500 text-white flex items-center gap-2"
                      onClick={() => navigate(`/jobs/${selectedJob.id}`)} // Or open an apply modal
                    >
                      Apply Now <Send size={16} />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default CandidateJobs;
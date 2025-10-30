import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../common/JobCard";
import { Button } from "../ui/Button";
import axios from "axios";
import { type Job } from "../../services/seed/jobsSeed";
import SimpleJobSkeleton from "../common/JobSkeleton";
import { motion, type Variants } from "framer-motion"; // <-- Import Variants

// --- Animation Variants (TypeScript Fixed) ---
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const JobExplore: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleJobs, setVisibleJobs] = useState(6);
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get("/jobs?status=active&pageSize=12");
        setJobs(response.data?.data || []);
      } catch (error) {
        console.error("JobExplore: Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const jobTypes = ["All", "Full-time", "Remote", "Part-time", "Contract"];

  const filteredJobs =
    selectedType === "All"
      ? jobs
      : jobs.filter((job) => job.jobType === selectedType);

  const displayedJobs = filteredJobs.slice(0, visibleJobs);

  const loadMore = () => {
    setVisibleJobs((prev) => Math.min(prev + 4, filteredJobs.length));
  };

  if (loading) {
    return <SimpleJobSkeleton />;
  }

  return (
    <section
      id="jobs"
      className="flex flex-col items-center gap-10 py-24 lg:py-32 bg-white dark:bg-gray-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
            Latest Opportunities
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Search for your next career move from our curated list of open
            roles.
          </p>
        </motion.div>

        {/* --- NEW Tab-style Filters --- */}
        <motion.div
          className="flex justify-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="flex space-x-2 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-xl">
            {jobTypes.map((type) => (
              <motion.button
                key={type}
                onClick={() => {
                  setSelectedType(type);
                  setVisibleJobs(6);
                }}
                variants={itemVariants}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  selectedType === type
                    ? "text-teal-700 dark:text-white"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {selectedType === type && (
                  <motion.div
                    layoutId="active-job-tab" // This animates the active state
                    className="absolute inset-0 bg-white dark:bg-gray-700 rounded-lg shadow-md z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{type}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Job Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {displayedJobs.map((job) => (
            <motion.div key={job.id} variants={itemVariants}>
              <JobCard job={job} />
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Button */}
        {visibleJobs < filteredJobs?.length && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={loadMore}
              className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white 
                         dark:border-teal-500 dark:text-teal-400 
                         dark:hover:bg-teal-500 dark:hover:text-white"
            >
              Load More Jobs
            </Button>
          </div>
        )}

        {/* Empty State */}
        {filteredJobs?.length === 0 && !loading && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No jobs match your filter
            </h3>
            <p>Please try a different category or check back later.</p>
          </div>
        )}

        {/* CTA Section */}
        <motion.div
          className="mt-24 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-xl border dark:border-gray-800 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="flex items-center justify-center p-8 bg-teal-600 dark:bg-teal-500 md:col-span-1">
              <svg
                className="w-20 h-20 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.144-6.124A1.76 1.76 0 017.166 11H13v-5.118a1.76 1.76 0 00-3.417-.592L7.439 11.64A1.76 1.76 0 015.79 13H11V5.882z"
                />
              </svg>
            </div>
            <div className="p-10 md:col-span-2">
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                Post Your Job
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Are you a recruiter? Get your job posting in front of
                thousands of qualified candidates today.
              </p>
              <Button
                variant="default"
                size="lg"
                onClick={() => navigate("/hr-login")}
                className="bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-500 dark:hover:bg-teal-600 
                           shadow-lg hover:shadow-teal-500/30 transition-all 
                           transform hover:-translate-y-1"
              >
                Start Hiring
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JobExplore;
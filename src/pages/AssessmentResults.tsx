import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import type { Assessment } from "../services/seed/assessmentsSeed";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ClipboardList } from "lucide-react";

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
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
    <div className="flex justify-between items-center mb-4">
      <div className="h-8 w-64 bg-gray-700 rounded-lg"></div>
      <div className="h-10 w-24 bg-gray-800 rounded-lg"></div>
    </div>
    <div className="h-5 w-80 bg-gray-800 rounded-md mb-8"></div>
    <div className="space-y-6">
      {[...Array(2)].map((_, i) => (
        <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="h-6 w-1/3 bg-gray-700 rounded-md mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 w-3/4 bg-gray-800 rounded-md"></div>
            <div className="h-12 w-full bg-gray-800 rounded-lg"></div>
            <div className="h-4 w-3/4 bg-gray-800 rounded-md"></div>
            <div className="h-12 w-full bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Main Component ---
const AssessmentResults: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      if (!jobId) return;
      try {
        setLoading(true);
        const [jobResponse, assessmentResponse] = await Promise.all([
          axios.get(`/jobs/${jobId}`),
          axios.get(`/assessments?jobId=${jobId}`),
        ]);

        setJob(jobResponse.data);
        const assessments = assessmentResponse.data.data;
        if (assessments.length > 0) {
          setAssessment(assessments[0]);
          // Load responses
          const savedResponses = localStorage.getItem(
            `assessment-responses-${assessments[0].id}`
          );
          if (savedResponses) {
            setResponses(JSON.parse(savedResponses));
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [jobId]);

  if (loading) {
    return <div className="min-h-screen bg-gray-950"><LoadingSkeleton /></div>;
  }

  if (!job || !assessment) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-300 flex items-center justify-center">
        <div className="text-center bg-gray-900 p-12 rounded-xl border border-gray-800">
          <h1 className="text-2xl font-bold text-white mb-4">
            Assessment Not Found
          </h1>
          <button
            onClick={() => navigate("/dashboard/assessments")}
            className="px-5 py-2.5 rounded-lg text-sm font-medium
                       bg-teal-600 text-white hover:bg-teal-500"
          >
            Back to Hub
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-extrabold text-white">
              Assessment Results
            </h1>
            <button
              onClick={() => navigate("/dashboard/assessments")}
              className="px-4 py-2.5 rounded-lg text-sm font-medium
                         text-gray-300 bg-gray-800 border border-gray-700
                         hover:bg-gray-700 hover:text-white
                         flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Back
            </button>
          </div>
          <p className="text-lg text-teal-400 font-medium">For: {job.title}</p>
          {assessment.description && (
            <p className="text-gray-400 mt-2">{assessment.description}</p>
          )}
        </motion.div>

        {/* --- Sections --- */}
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {assessment.sections.map((section, sectionIndex) => (
            <motion.div
              key={section.id}
              variants={itemVariants}
              className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg"
            >
              <div className="p-6 border-b border-gray-800">
                <h2 className="text-xl font-semibold text-white">
                  {sectionIndex + 1}. {section.title}
                </h2>
              </div>
              <div className="p-6 space-y-6">
                {section.questions.map((question, questionIndex) => (
                  <div key={question.id}>
                    <label className="block text-base font-medium text-gray-300 mb-2">
                      {questionIndex + 1}. {question.question}
                    </label>

                    {/* --- Answer Display --- */}
                    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                      {question.type === "single-choice" && (
                        <p className="text-sm text-gray-200">
                          {responses[question.id] || <span className="text-gray-500">No response</span>}
                        </p>
                      )}

                      {question.type === "multi-choice" && (
                        <div className="text-sm text-gray-200">
                          {responses[question.id] &&
                          Array.isArray(responses[question.id]) &&
                          responses[question.id].length > 0 ? (
                            <ul className="list-disc list-inside space-y-1">
                              {responses[question.id].map(
                                (option: string, index: number) => (
                                  <li key={index}>{option}</li>
                                )
                              )}
                            </ul>
                          ) : (
                            <span className="text-gray-500">No response</span>
                          )}
                        </div>
                      )}

                      {(question.type === "short-text" ||
                        question.type === "long-text") && (
                        <p className="text-sm text-gray-200 whitespace-pre-wrap">
                          {responses[question.id] || <span className="text-gray-500">No response</span>}
                        </p>
                      )}

                      {question.type === "numeric" && (
                        <p className="text-sm text-gray-200">
                          {responses[question.id] || <span className="text-gray-500">No response</span>}
                        </p>
                      )}

                      {question.type === "file-upload" && (
                        <p className="text-sm text-gray-200">
                          {responses[question.id] || (
                            <span className="text-gray-500">No file uploaded</span>
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AssessmentResults;
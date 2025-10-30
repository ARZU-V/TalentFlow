import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import type { Assessment, Question } from "../services/seed/assessmentsSeed";
import { toast } from "react-hot-toast";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, CheckCircle, Save } from "lucide-react";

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
const AssessmentPreview: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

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
          // Load saved responses
          const savedResponses = localStorage.getItem(
            `assessment-responses-${assessments[0].id}`
          );
          if (savedResponses) {
            setResponses(JSON.parse(savedResponses));
          }
          // Check if already submitted
          const isSubmitted = localStorage.getItem(
            `assessment-submitted-${assessments[0].id}`
          );
          if (isSubmitted) {
            setSubmitted(true);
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

  // --- Form Handlers ---
  const handleResponseChange = (questionId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
    if (errors[questionId]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[questionId];
        return newErrors;
      });
    }
  };

  const validateQuestion = (question: Question): string | null => {
    const value = responses[question.id];
    if (question.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return "This question is required";
    }
    // ... (other validations)
    return null;
  };

  const validateForm = () => {
    if (!assessment) return false;
    const newErrors: Record<string, string> = {};
    let isValid = true;
    for (const section of assessment.sections) {
      for (const question of section.questions) {
        if (shouldShowQuestion(question)) {
          const error = validateQuestion(question);
          if (error) {
            newErrors[question.id] = error;
            isValid = false;
          }
        }
      }
    }
    setErrors(newErrors);
    return isValid;
  };

  const shouldShowQuestion = (question: Question) => {
    if (!question.conditionalOn) return true;
    const conditionalValue = responses[question.conditionalOn.questionId];
    if (Array.isArray(question.conditionalOn.value)) {
      return question.conditionalOn.value.includes(conditionalValue);
    }
    return conditionalValue === question.conditionalOn.value;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      if (assessment) {
        localStorage.setItem(
          `assessment-responses-${assessment.id}`,
          JSON.stringify(responses)
        );
        localStorage.setItem(`assessment-submitted-${assessment.id}`, "true");
      }
      setSubmitted(true);
      // No need for timeout, just show the success state
    } else {
      toast.error("Please fill out all required fields.");
    }
  };

  const saveDraft = () => {
    if (assessment) {
      localStorage.setItem(
        `assessment-responses-${assessment.id}`,
        JSON.stringify(responses)
      );
      toast.success("Draft saved successfully!");
    }
  };

  // --- Render Logic ---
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
            onClick={() => navigate("/jobs")}
            className="px-5 py-2.5 rounded-lg text-sm font-medium
                       bg-teal-600 text-white hover:bg-teal-500"
          >
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-300 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-gray-900 p-12 rounded-xl border border-gray-800 max-w-lg"
        >
          <CheckCircle size={60} className="mx-auto text-emerald-500 mb-6" />
          <h1 className="text-3xl font-bold text-white mb-4">
            Submission Received!
          </h1>
          <p className="text-gray-400 mb-8">
            Thank you for completing the assessment for {job.title}. We will
            review your responses and be in touch soon.
          </p>
          <button
            onClick={() => navigate("/jobs")}
            className="px-5 py-2.5 rounded-lg text-sm font-medium
                       bg-teal-600 text-white hover:bg-teal-500"
          >
            Back to Job Listings
          </button>
        </motion.div>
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
              {assessment.title}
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

        {/* --- Form Sections --- */}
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
                {section.questions.map(
                  (question, questionIndex) =>
                    shouldShowQuestion(question) && (
                      <div key={question.id}>
                        <label className="block text-base font-medium text-gray-300 mb-3">
                          {questionIndex + 1}. {question.question}
                          {question.required && (
                            <span className="text-rose-400 ml-1">*</span>
                          )}
                        </label>

                        {/* --- Form Inputs --- */}
                        {question.type === "single-choice" && (
                          <div className="space-y-3">
                            {question.options?.map((option, index) => (
                              <label
                                key={index}
                                className="flex items-center p-3 rounded-lg bg-gray-800 border border-gray-700 has-[:checked]:bg-teal-900/50 has-[:checked]:border-teal-500 transition-all cursor-pointer"
                              >
                                <input
                                  type="radio"
                                  name={question.id}
                                  value={option}
                                  checked={responses[question.id] === option}
                                  onChange={(e) =>
                                    handleResponseChange(question.id, e.target.value)
                                  }
                                  className="w-4 h-4 text-teal-600 bg-gray-700 border-gray-600 focus:ring-teal-500"
                                />
                                <span className="text-sm text-gray-300 ml-3">
                                  {option}
                                </span>
                              </label>
                            ))}
                          </div>
                        )}

                        {question.type === "multi-choice" && (
                          <div className="space-y-3">
                            {question.options?.map((option, index) => (
                              <label
                                key={index}
                                className="flex items-center p-3 rounded-lg bg-gray-800 border border-gray-700 has-[:checked]:bg-teal-900/50 has-[:checked]:border-teal-500 transition-all cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={
                                    responses[question.id]?.includes(option) || false
                                  }
                                  onChange={(e) => {
                                    const currentValues =
                                      responses[question.id] || [];
                                    const newValues = e.target.checked
                                      ? [...currentValues, option]
                                      : currentValues.filter((v: any) => v !== option);
                                    handleResponseChange(question.id, newValues);
                                  }}
                                  className="w-4 h-4 text-teal-600 bg-gray-700 border-gray-600 rounded focus:ring-teal-500"
                                />
                                <span className="text-sm text-gray-300 ml-3">
                                  {option}
                                </span>
                              </label>
                            ))}
                          </div>
                        )}

                        {question.type === "short-text" && (
                          <input
                            type="text"
                            value={responses[question.id] || ""}
                            onChange={(e) =>
                              handleResponseChange(question.id, e.target.value)
                            }
                            className={`w-full px-3 py-2.5 rounded-lg bg-gray-800 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                              errors[question.id]
                                ? "border-rose-500"
                                : "border-gray-700"
                            }`}
                            placeholder="Your answer..."
                          />
                        )}

                        {question.type === "long-text" && (
                          <textarea
                            value={responses[question.id] || ""}
                            onChange={(e) =>
                              handleResponseChange(question.id, e.target.value)
                            }
                            rows={4}
                            className={`w-full px-3 py-2.5 rounded-lg bg-gray-800 border focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                              errors[question.id]
                                ? "border-rose-500"
                                : "border-gray-700"
                            }`}
                            placeholder="Your detailed answer..."
                          />
                        )}
                        
                        {/* ... (other types like numeric, file-upload) ... */}

                        {errors[question.id] && (
                          <p className="text-sm text-rose-400 mt-1.5">
                            {errors[question.id]}
                          </p>
                        )}
                      </div>
                    )
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Footer / Actions --- */}
        <motion.div
          variants={itemVariants}
          className="mt-8 pt-6 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              Please review your answers before submitting.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={saveDraft}
                className="px-5 py-2.5 rounded-lg text-sm font-medium
                           text-gray-300 bg-gray-700 hover:bg-gray-600
                           flex items-center gap-2"
              >
                <Save size={16} />
                Save Draft
              </button>
              <button
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-lg text-sm font-medium
                           bg-teal-600 text-white hover:bg-teal-500"
              >
                Submit Assessment
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AssessmentPreview;
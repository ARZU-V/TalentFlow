import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import type { Job } from "../services/seed/jobsSeed";
import type { Assessment, Question } from "../services/seed/assessmentsSeed";
import toast from "react-hot-toast";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowLeft,
  Save,
  Eye,
  Settings2,
  Plus,
  Trash2,
  Link,
  Unlink,
  X,
  Check,
  AlertTriangle,
  UploadCloud,
} from "lucide-react";

// --- Animation Variants ---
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
    <div className="flex justify-between items-center mb-4">
      <div className="h-8 w-64 bg-gray-700 rounded-lg"></div>
      <div className="flex gap-4">
        <div className="h-10 w-24 bg-gray-800 rounded-lg"></div>
        <div className="h-10 w-24 bg-gray-800 rounded-lg"></div>
      </div>
    </div>
    <div className="h-5 w-80 bg-gray-800 rounded-md mb-8"></div>
    <div className="h-12 w-full bg-gray-800 rounded-lg mb-8 lg:hidden"></div>{" "}
    {/* Mobile Tabs Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Column 1 Skeleton */}
      <div className="space-y-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-48">
          <div className="flex justify-between items-center mb-4">
            <div className="h-6 w-1/3 bg-gray-700 rounded-md"></div>
            <div className="h-8 w-24 bg-gray-800 rounded-md"></div>
          </div>
          <div className="space-y-3">
            <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
            <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
          </div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-96">
          <div className="flex justify-between items-center mb-4">
            <div className="h-6 w-1/3 bg-gray-700 rounded-md"></div>
            <div className="h-8 w-24 bg-gray-800 rounded-md"></div>
          </div>
          <div className="space-y-3">
            <div className="h-16 w-full bg-gray-800 rounded-lg"></div>
            <div className="h-16 w-full bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      </div>
      {/* Column 2 Skeleton */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-[70vh]">
        <div className="h-6 w-1/3 bg-gray-700 rounded-md mb-6"></div>
        <div className="space-y-4">
          <div className="h-4 w-3/4 bg-gray-800 rounded-md"></div>
          <div className="h-12 w-full bg-gray-800 rounded-lg"></div>
          <div className="h-4 w-3/4 bg-gray-800 rounded-md"></div>
          <div className="h-12 w-full bg-gray-800 rounded-lg"></div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main Component ---
const AssessmentBuilder: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"builder" | "preview">("builder");
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, any>>({});

  useEffect(() => {
    fetchData();
  }, [jobId]);

  const fetchData = async () => {
    if (!jobId) {
      navigate("/dashboard/assessments");
      return;
    }
    try {
      setLoading(true);
      const [jobResponse, assessmentResponse] = await Promise.all([
        axios.get(`/jobs/${jobId}`),
        axios.get(`/assessments?jobId=${jobId}`), // Use query param
      ]);

      setJob(jobResponse.data);
      const assessments = assessmentResponse.data.data;

      // --- BUG FIX IS HERE ---
      // Check if assessments array is not empty before accessing [0]
      if (assessments && assessments.length > 0) {
        setAssessment(assessments[0]);
        // Auto-select first section
        if (assessments[0].sections.length > 0) {
          setSelectedSection(assessments[0].sections[0].id);
        }
      } else {
        // Create new assessment if none found
        const newAssessment: Assessment = {
          id: `assessment-${jobId}`,
          jobId: jobId!,
          title: `Skills Assessment for ${jobResponse.data.title}`,
          description: `Test for candidates applying to ${jobResponse.data.title}`,
          sections: [],
          createdAt: new Date(),
        };
        setAssessment(newAssessment);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Could not load assessment data.");
    } finally {
      setLoading(false);
    }
  };

  // --- State update logic ---
  const addSection = () => {
    if (!assessment) return;
    const newSection = {
      id: `section-${Date.now()}`,
      title: `New Section ${assessment.sections.length + 1}`,
      questions: [],
    };
    setAssessment({
      ...assessment,
      sections: [...assessment.sections, newSection],
    });
    setSelectedSection(newSection.id);
  };

  const updateSection = (
    sectionId: string,
    updates: Partial<{ title: string }>
  ) => {
    if (!assessment) return;
    setAssessment({
      ...assessment,
      sections: assessment.sections.map((section) =>
        section.id === sectionId ? { ...section, ...updates } : section
      ),
    });
  };

  const addQuestion = (sectionId: string, type: Question["type"]) => {
    if (!assessment) return;
    const section = assessment.sections.find((s) => s.id === sectionId);
    if (!section) return;
    const newQuestion: Question = {
      id: `q-${sectionId}-${Date.now()}`,
      type,
      question: "",
      required: false,
      options:
        type === "single-choice" || type === "multi-choice"
          ? ["Option 1", "Option 2"]
          : undefined,
      validation:
        type === "short-text" || type === "long-text"
          ? { minLength: 0, maxLength: 1000 }
          : type === "numeric"
          ? { min: 0, max: 100 }
          : undefined,
    };
    setAssessment({
      ...assessment,
      sections: assessment.sections.map((s) =>
        s.id === sectionId
          ? { ...s, questions: [...s.questions, newQuestion] }
          : s
      ),
    });
    setSelectedQuestion(newQuestion.id);
  };

  const updateQuestion = (
    sectionId: string,
    questionId: string,
    updates: Partial<Question>
  ) => {
    if (!assessment) return;
    setAssessment({
      ...assessment,
      sections: assessment.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((q) =>
                q.id === questionId ? { ...q, ...updates } : q
              ),
            }
          : section
      ),
    });
  };

  const deleteQuestion = (sectionId: string, questionId: string) => {
    if (!assessment) return;
    setAssessment({
      ...assessment,
      sections: assessment.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter((q) => q.id !== questionId),
            }
          : section
      ),
    });
    setSelectedQuestion(null);
  };

  const deleteSection = (sectionId: string) => {
    if (!assessment) return;
    setAssessment({
      ...assessment,
      sections: assessment.sections.filter((s) => s.id !== sectionId),
    });
    setSelectedSection(null);
  };

  const saveAssessment = async () => {
    if (!assessment) return;
    try {
      await axios.post("/assessments", assessment);
      toast.success("Assessment published successfully!");
      navigate("/dashboard/assessments");
    } catch (error) {
      console.error("Error saving assessment:", error);
      toast.error("Failed to publish assessment.");
    }
  };

  const handleResponseChange = (questionId: string, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const validateForm = () => {
    if (!assessment) return false;
    
    // Check if assessment has at least one section
    if (assessment.sections.length === 0) {
      toast.error("Please add at least one section to the assessment.");
      return false;
    }

    // Check if each section has at least one question
    for (const section of assessment.sections) {
      if (section.questions.length === 0) {
        toast.error(`Section "${section.title}" has no questions.`);
        return false;
      }

      // Check if all questions have content
      for (const question of section.questions) {
        if (!question.question.trim()) {
          toast.error("All questions must have content.");
          return false;
        }

        // Check if choice-based questions have options
        if ((question.type === "single-choice" || question.type === "multi-choice") && 
            (!question.options || question.options.length === 0)) {
          toast.error("Choice-based questions must have options.");
          return false;
        }
      }
    }

    return true;
  };

  const shouldShowQuestion = (question: Question) => {
    if (!question.conditionalOn) return true;
    
    const { questionId, operator, value } = question.conditionalOn;
    const responseValue = responses[questionId];
    
    if (responseValue === undefined || responseValue === null) return false;

    switch (operator) {
      case "equals":
        return responseValue === value;
      case "not-equals":
        return responseValue !== value;
      case "contains":
        return Array.isArray(responseValue) 
          ? responseValue.includes(value)
          : String(responseValue).includes(String(value));
      case "greater-than":
        return Number(responseValue) > Number(value);
      case "less-than":
        return Number(responseValue) < Number(value);
      default:
        return true;
    }
  };

  const addConditionalLogic = (
    questionId: string,
    conditionalOn: Question["conditionalOn"]
  ) => {
    if (!assessment || !selectedSection) return;
    updateQuestion(selectedSection, questionId, { conditionalOn });
  };

  const removeConditionalLogic = (questionId: string) => {
    if (!assessment || !selectedSection) return;
    updateQuestion(selectedSection, questionId, { conditionalOn: undefined });
  };

  // Handle save with validation
  const handleSaveAssessment = () => {
    if (validateForm()) {
      saveAssessment();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <LoadingSkeleton />
      </div>
    );
  }

  if (!job || !assessment) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-300 flex items-center justify-center">
        <div className="text-center bg-gray-900 p-12 rounded-xl border border-gray-800">
          <AlertTriangle size={48} className="mx-auto text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold text-white mb-4">
            Assessment Data Error
          </h1>
          <p className="text-gray-400 mb-8">
            Could not load or create an assessment for this job.
          </p>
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
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white mb-1">
                Assessment Architect
              </h1>
              <p className="text-lg text-teal-400 font-medium">
                For: {job.title}
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => navigate("/dashboard/assessments")}
                className="px-4 py-2.5 rounded-lg text-sm font-medium
                           text-gray-300 bg-gray-800 border border-gray-700
                           hover:bg-gray-700 hover:text-white
                           flex items-center gap-2"
              >
                <ArrowLeft size={16} />
                Back to Hub
              </button>
              <button
                onClick={handleSaveAssessment}
                className="px-4 py-2.5 rounded-lg text-sm font-medium
                           bg-teal-600 text-white hover:bg-teal-500
                           flex items-center gap-2"
              >
                <Save size={16} />
                Publish Assessment
              </button>
            </div>
          </div>
        </motion.div>

        {/* --- Tabs (Mobile Only) --- */}
        <div className="mb-6 lg:hidden">
          <div className="border-b border-gray-700">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("builder")}
                className={`py-3 px-1 border-b-2 font-semibold ${
                  activeTab === "builder"
                    ? "border-teal-500 text-teal-400"
                    : "border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-500"
                }`}
              >
                <Settings2 size={18} className="inline-block mr-2" />
                Architect
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`py-3 px-1 border-b-2 font-semibold ${
                  activeTab === "preview"
                    ? "border-teal-500 text-teal-400"
                    : "border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-500"
                }`}
              >
                <Eye size={18} className="inline-block mr-2" />
                Preview
              </button>
            </nav>
          </div>
        </div>

        {/* --- Panels (2-Column Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* --- Builder Panel (Left) --- */}
          <div
            className={`space-y-6 ${
              activeTab !== "builder" ? "hidden lg:block" : ""
            }`}
          >
            <AnimatePresence>
              <motion.div
                key="builder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Sections */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-white">
                      Test Sections
                    </h2>
                    <button
                      onClick={addSection}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium
                                 bg-teal-600 text-white hover:bg-teal-500
                                 flex items-center gap-1.5"
                    >
                      <Plus size={14} />
                      Add Section
                    </button>
                  </div>
                  <div className="space-y-3">
                    {assessment.sections.map((section) => (
                      <div
                        key={section.id}
                        className={`p-4 border rounded-lg transition-all cursor-pointer ${
                          selectedSection === section.id
                            ? "border-teal-500 bg-gray-800/50"
                            : "border-gray-700 hover:border-gray-600"
                        }`}
                        onClick={() => setSelectedSection(section.id)}
                      >
                        <div className="flex justify-between items-center">
                          <input
                            type="text"
                            value={section.title}
                            onChange={(e) =>
                              updateSection(section.id, {
                                title: e.target.value,
                              })
                            }
                            className="w-full font-semibold text-white bg-transparent border-none 
                                       outline-none ring-0 p-1 -m-1 focus:ring-1 focus:ring-teal-500 rounded"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteSection(section.id);
                            }}
                            className="p-1.5 rounded-md text-gray-500 hover:text-rose-500 hover:bg-rose-900/50"
                            title="Delete Section"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">
                          {section.questions.length} questions
                        </p>
                      </div>
                    ))}
                    {assessment.sections.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <p>No sections yet. Click "Add Section" to get started.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Question Builder */}
                {selectedSection && (
                  <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-white">
                        Questions
                      </h3>
                      <select
                        onChange={(e) =>
                          addQuestion(
                            selectedSection,
                            e.target.value as Question["type"]
                          )
                        }
                        className="px-3 py-1.5 border border-gray-600 rounded-lg text-xs 
                                   bg-gray-700 text-gray-300"
                        value=""
                      >
                        <option value="" disabled>
                          + Add Question
                        </option>
                        <option value="single-choice">Single Choice</option>
                        <option value="multi-choice">Multi Choice</option>
                        <option value="short-text">Short Text</option>
                        <option value="long-text">Long Text</option>
                        <option value="numeric">Numeric</option>
                        <option value="file-upload">File Upload</option>
                      </select>
                    </div>
                    <div className="space-y-4">
                      {assessment.sections
                        .find((s) => s.id === selectedSection)
                        ?.questions.map((question) => (
                          <div
                            key={question.id}
                            className={`p-4 border rounded-lg transition-all ${
                              selectedQuestion === question.id
                                ? "border-teal-500 bg-gray-800/50"
                                : "border-gray-700"
                            }`}
                            onClick={() => setSelectedQuestion(question.id)}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <input
                                  type="text"
                                  value={question.question}
                                  onChange={(e) =>
                                    updateQuestion(
                                      selectedSection,
                                      question.id,
                                      {
                                        question: e.target.value,
                                      }
                                    )
                                  }
                                  placeholder="Type your question..."
                                  className="w-full font-medium text-white bg-transparent border-none 
                                             outline-none ring-0 p-1 -m-1 mb-2 focus:ring-1 focus:ring-teal-500 rounded"
                                  onClick={(e) => e.stopPropagation()}
                                />
                                <span className="text-xs text-gray-500 font-medium uppercase">
                                  {question.type.replace("-", " ")}
                                </span>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteQuestion(selectedSection, question.id);
                                }}
                                className="p-1.5 rounded-md text-gray-500 hover:text-rose-500 hover:bg-rose-900/50"
                                title="Delete Question"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>

                            {/* Question Details (Options, Validation, etc.) */}
                            {selectedQuestion === question.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mt-4 space-y-4 overflow-hidden"
                              >
                                {question.options && (
                                  <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">
                                      Options
                                    </label>
                                    {question.options.map((option, index) => (
                                      <div
                                        key={index}
                                        className="flex items-center gap-2"
                                      >
                                        <input
                                          type="text"
                                          value={option}
                                          onChange={(e) => {
                                            const newOptions = [
                                              ...question.options!,
                                            ];
                                            newOptions[index] = e.target.value;
                                            updateQuestion(
                                              selectedSection,
                                              question.id,
                                              { options: newOptions }
                                            );
                                          }}
                                          className="flex-1 px-3 py-2 rounded-lg text-sm bg-gray-700 border border-gray-600"
                                          onClick={(e) => e.stopPropagation()}
                                        />
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            const newOptions =
                                              question.options!.filter(
                                                (_, i) => i !== index
                                              );
                                            updateQuestion(
                                              selectedSection,
                                              question.id,
                                              { options: newOptions }
                                            );
                                          }}
                                          className="p-1.5 rounded text-gray-500 hover:text-rose-500"
                                        >
                                          <X size={16} />
                                        </button>
                                      </div>
                                    ))}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        const newOptions = [
                                          ...question.options!,
                                          "New Option",
                                        ];
                                        updateQuestion(
                                          selectedSection,
                                          question.id,
                                          { options: newOptions }
                                        );
                                      }}
                                      className="text-sm text-teal-400 hover:text-teal-300 font-medium"
                                    >
                                      + Add Option
                                    </button>
                                  </div>
                                )}

                                {(question.type === "short-text" ||
                                  question.type === "long-text" ||
                                  question.type === "numeric") && (
                                  <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
                                    <h4 className="text-sm font-medium text-gray-300 mb-2">
                                      Validation Rules
                                    </h4>
                                    <div className="grid grid-cols-2 gap-3">
                                      {(question.type === "short-text" || question.type === "long-text") && (
                                        <>
                                          <div>
                                            <label className="text-xs text-gray-400">
                                              Min Length
                                            </label>
                                            <input
                                              type="number"
                                              value={question.validation?.minLength || 0}
                                              onChange={(e) =>
                                                updateQuestion(
                                                  selectedSection,
                                                  question.id,
                                                  {
                                                    validation: {
                                                      ...question.validation,
                                                      minLength: Number(e.target.value),
                                                    },
                                                  }
                                                )
                                              }
                                              className="w-full px-2 py-1 rounded bg-gray-700 border border-gray-600 text-sm"
                                              onClick={(e) => e.stopPropagation()}
                                            />
                                          </div>
                                          <div>
                                            <label className="text-xs text-gray-400">
                                              Max Length
                                            </label>
                                            <input
                                              type="number"
                                              value={question.validation?.maxLength || 1000}
                                              onChange={(e) =>
                                                updateQuestion(
                                                  selectedSection,
                                                  question.id,
                                                  {
                                                    validation: {
                                                      ...question.validation,
                                                      maxLength: Number(e.target.value),
                                                    },
                                                  }
                                                )
                                              }
                                              className="w-full px-2 py-1 rounded bg-gray-700 border border-gray-600 text-sm"
                                              onClick={(e) => e.stopPropagation()}
                                            />
                                          </div>
                                        </>
                                      )}
                                      {question.type === "numeric" && (
                                        <>
                                          <div>
                                            <label className="text-xs text-gray-400">
                                              Min Value
                                            </label>
                                            <input
                                              type="number"
                                              value={question.validation?.min || 0}
                                              onChange={(e) =>
                                                updateQuestion(
                                                  selectedSection,
                                                  question.id,
                                                  {
                                                    validation: {
                                                      ...question.validation,
                                                      min: Number(e.target.value),
                                                    },
                                                  }
                                                )
                                              }
                                              className="w-full px-2 py-1 rounded bg-gray-700 border border-gray-600 text-sm"
                                              onClick={(e) => e.stopPropagation()}
                                            />
                                          </div>
                                          <div>
                                            <label className="text-xs text-gray-400">
                                              Max Value
                                            </label>
                                            <input
                                              type="number"
                                              value={question.validation?.max || 100}
                                              onChange={(e) =>
                                                updateQuestion(
                                                  selectedSection,
                                                  question.id,
                                                  {
                                                    validation: {
                                                      ...question.validation,
                                                      max: Number(e.target.value),
                                                    },
                                                  }
                                                )
                                              }
                                              className="w-full px-2 py-1 rounded bg-gray-700 border border-gray-600 text-sm"
                                              onClick={(e) => e.stopPropagation()}
                                            />
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                )}

                                <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="text-sm font-medium text-gray-300">
                                      Conditional Logic
                                    </h4>
                                    {question.conditionalOn ? (
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeConditionalLogic(question.id);
                                        }}
                                        className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                                      >
                                        <Unlink size={14} /> Remove
                                      </button>
                                    ) : (
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          // Simplified conditional logic setup
                                          const sections = assessment.sections;
                                          const allQuestions = sections.flatMap(s => s.questions);
                                          const availableQuestions = allQuestions.filter(q => q.id !== question.id);
                                          
                                          if (availableQuestions.length > 0) {
                                            const firstQuestion = availableQuestions[0];
                                            addConditionalLogic(question.id, {
                                              questionId: firstQuestion.id,
                                              operator: "equals",
                                              value: firstQuestion.options?.[0] || "true"
                                            });
                                          } else {
                                            toast.error("No other questions available for conditional logic");
                                          }
                                        }}
                                        className="flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300"
                                      >
                                        <Link size={14} /> Add
                                      </button>
                                    )}
                                  </div>
                                  {question.conditionalOn && (
                                    <div className="space-y-2">
                                      <div className="text-xs text-gray-400">
                                        This question will only show when the condition is met.
                                      </div>
                                    </div>
                                  )}
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                                  <label
                                    htmlFor={`required-${question.id}`}
                                    className="text-sm font-medium text-white"
                                  >
                                    Required
                                  </label>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateQuestion(
                                        selectedSection,
                                        question.id,
                                        { required: !question.required }
                                      );
                                    }}
                                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
                                                transition-colors duration-200 ease-in-out ${
                                                  question.required
                                                    ? "bg-teal-600"
                                                    : "bg-gray-600"
                                                }`}
                                  >
                                    <span
                                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 
                                                  transition duration-200 ease-in-out ${
                                                    question.required
                                                      ? "translate-x-5"
                                                      : "translate-x-0"
                                                  }`}
                                    />
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ))}
                      {assessment.sections.find(s => s.id === selectedSection)?.questions.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <p>No questions in this section. Add a question to get started.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- Preview Panel (Right) --- */}
          <div
            className={`space-y-6 ${
              activeTab !== "preview" ? "hidden lg:block" : ""
            }`}
          >
            <AnimatePresence>
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-6 lg:sticky lg:top-28"
              >
                <h2 className="text-xl font-semibold text-white mb-6">
                  Live Preview
                </h2>
                <div className="space-y-8 max-h-[60vh] overflow-y-auto pr-2">
                  {assessment.sections.map((section) => (
                    <div key={section.id} className="space-y-6">
                      <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">
                        {section.title}
                      </h3>
                      {section.questions.length === 0 && (
                        <p className="text-sm text-gray-500">
                          No questions in this section yet.
                        </p>
                      )}
                      {section.questions.map(
                        (question) =>
                          shouldShowQuestion(question) && (
                            <div key={question.id}>
                              <label className="block text-base font-medium text-gray-300 mb-3">
                                {question.question || "Untitled Question"}
                                {question.required && (
                                  <span className="text-rose-400 ml-1">*</span>
                                )}
                              </label>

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
                                        checked={
                                          responses[question.id] === option
                                        }
                                        onChange={(e) =>
                                          handleResponseChange(
                                            question.id,
                                            e.target.value
                                          )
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
                                          responses[question.id]?.includes(
                                            option
                                          ) || false
                                        }
                                        onChange={(e) => {
                                          const currentValues =
                                            responses[question.id] || [];
                                          const newValues = e.target.checked
                                            ? [...currentValues, option]
                                            : currentValues.filter(
                                                (v: any) => v !== option
                                              );
                                          handleResponseChange(
                                            question.id,
                                            newValues
                                          );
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
                                    handleResponseChange(
                                      question.id,
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-3 py-2.5 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                  placeholder="Your answer..."
                                />
                              )}

                              {question.type === "long-text" && (
                                <textarea
                                  value={responses[question.id] || ""}
                                  onChange={(e) =>
                                    handleResponseChange(
                                      question.id,
                                      e.target.value
                                    )
                                  }
                                  rows={4}
                                  className="w-full px-3 py-2.5 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                  placeholder="Your detailed answer..."
                                />
                              )}

                              {question.type === "numeric" && (
                                <input
                                  type="number"
                                  value={responses[question.id] || ""}
                                  onChange={(e) =>
                                    handleResponseChange(
                                      question.id,
                                      e.target.value
                                    )
                                  }
                                  min={question.validation?.min}
                                  max={question.validation?.max}
                                  className="w-full px-3 py-2.5 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                  placeholder="Enter a number..."
                                />
                              )}

                              {question.type === "file-upload" && (
                                <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center">
                                  <UploadCloud
                                    size={36}
                                    className="mx-auto text-gray-600"
                                  />
                                  <p className="mt-2 text-sm text-gray-500">
                                    File Upload (Preview)
                                  </p>
                                </div>
                              )}
                            </div>
                          )
                      )}
                    </div>
                  ))}
                  {assessment.sections.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p>No sections to preview. Add sections and questions in the builder.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentBuilder;
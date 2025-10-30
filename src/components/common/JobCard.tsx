import React from "react";
import type { Job } from "../../services/seed/jobsSeed";
// We don't need the <Card> component if we style the div directly
import { useNavigate } from "react-router-dom";

// --- NEW Icon Components ---
// Using specific icons is more professional than a letter
const BriefcaseIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V8m8 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v2m8 0v8a2 2 0 01-2 2H10a2 2 0 01-2-2v-8"
    />
  </svg>
);

const HomeIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6-4a1 1 0 001-1v-1a1 1 0 10-2 0v1a1 1 0 001 1z"
    />
  </svg>
);

const ClockIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const FileTextIcon: React.FC = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const MapPinIcon: React.FC = () => (
  <svg
    className="w-4 h-4 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const navigate = useNavigate();

  // --- NEW Get Job Icon ---
  const getJobIcon = (type: string) => {
    switch (type) {
      case "Full-time":
        return <BriefcaseIcon />;
      case "Remote":
        return <HomeIcon />;
      case "Part-time":
        return <ClockIcon />;
      case "Contract":
        return <FileTextIcon />;
      default:
        return <BriefcaseIcon />;
    }
  };

  // --- NEW Themed Tag Colors ---
  const getTagColor = (tag: string) => {
    // Using a simple hash to get somewhat consistent colors
    const hash = tag.split("").reduce((acc, char) => char.charCodeAt(0) + acc, 0);
    const colors = [
      "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
      "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
      "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
    ];
    return colors[hash % colors.length];
  };

  const handleJobCardClick = () => {
    navigate(`/jobs/${job.id}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffInDays < 0) return "Future"; // Handle edge case
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 day ago";
    return `${diffInDays} days ago`;
  };

  return (
    <div
      onClick={handleJobCardClick}
      className="p-6 rounded-2xl bg-white dark:bg-gray-800
                 border border-gray-200 dark:border-gray-700
                 transition-all duration-300 cursor-pointer group
                 hover:shadow-xl hover:border-teal-500 dark:hover:border-teal-400 
                 hover:-translate-y-1"
    >
      {/* --- TOP ROW --- */}
      <div className="flex items-center gap-4">
        {/* New Icon Avatar */}
        <div
          className="w-12 h-12 rounded-xl 
                     bg-teal-100 dark:bg-teal-900 
                     text-teal-600 dark:text-teal-400 
                     flex items-center justify-center flex-shrink-0"
        >
          {getJobIcon(job.jobType)}
        </div>

        {/* Title & Location */}
        <div className="flex-grow min-w-0">
          <h3
            className="font-semibold text-gray-900 dark:text-white 
                       md:text-lg text-base line-clamp-2
                       group-hover:text-teal-600 dark:group-hover:text-teal-400 
                       transition-colors"
          >
            {job.title}
          </h3>
          <p
            className="text-gray-500 dark:text-gray-400 
                       text-sm flex items-center gap-1.5 mt-1"
          >
            <MapPinIcon />
            {job.location}
          </p>
        </div>
      </div>

      {/* --- BOTTOM ROW --- */}
      <div className="flex items-end justify-between mt-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium 
                      ${getTagColor(job.jobType)}`}
          >
            {job.jobType}
          </span>
          {job.tags.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-full text-xs font-medium 
                        ${getTagColor(tag)}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Salary & Date */}
        <div className="text-right flex-shrink-0 ml-4">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {job.salary}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatDate(job.createdAt.toString())}
          </p>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
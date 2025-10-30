import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, type Variants } from "framer-motion";
import {
  Briefcase,
  Users,
  ClipboardCheck,
  MessageCircle,
  ArrowRight,
  Plus,
  UserPlus,
  FileCheck,
  UserCheck,
} from "lucide-react"; // <-- Import icons

// --- Interface ---
interface DashboardStatistics {
  totalJobs: number;
  activeJobs: number;
  totalCandidates: number;
  newCandidates: number;
  totalAssessments: number;
  completedAssessments: number;
  interviewsScheduled: number;
  offersPending: number;
  hiredCandidates: number;
}

// --- Mock Data for Activity Feed (More realistic) ---
const activityFeed = [
  {
    icon: UserPlus,
    color: "text-teal-400",
    text: (
      <>
        <strong>Arjit Verma</strong> applied for "Senior Frontend Engineer".
      </>
    ),
    time: "2m ago",
  },
  {
    icon: FileCheck,
    color: "text-sky-400",
    text: (
      <>
        <strong>Jane Doe</strong> completed the "React Fundamentals" assessment.
      </>
    ),
    time: "1h ago",
  },
  {
    icon: UserCheck,
    color: "text-emerald-400",
    text: (
      <>
        You hired <strong>Mike Ross</strong> for "Backend Developer".
      </>
    ),
    time: "3h ago",
  },
  {
    icon: Briefcase,
    color: "text-rose-400",
    text: (
      <>
        The "UI/UX Designer" job posting was archived.
      </>
    ),
    time: "1d ago",
  },
];

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

// --- NEW StatCard Component ---
interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  colorClass: "teal" | "sky" | "amber" | "rose";
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  colorClass,
}) => {
  const colorMap = {
    teal: "text-teal-400",
    sky: "text-sky-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-gray-900 border border-gray-700/80 rounded-xl p-6 shadow-lg"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          {title}
        </h3>
        <div className={colorMap[colorClass]}>{icon}</div>
      </div>
      <div>
        <p className="text-4xl font-extrabold text-white mb-1">{value}</p>
        <p className="text-sm text-gray-400">{subtitle}</p>
      </div>
    </motion.div>
  );
};

// --- NEW Loading Skeleton ---
const LoadingSkeleton: React.FC = () => (
  <div className="min-h-screen bg-gray-950 text-gray-300 p-4 md:p-8">
    <div className="max-w-screen-xl mx-auto">
      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="h-9 w-60 bg-gray-700 rounded-lg animate-pulse mb-3"></div>
        <div className="h-5 w-80 bg-gray-800 rounded-lg animate-pulse"></div>
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column Skeleton */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg animate-pulse"
              >
                <div className="h-4 w-1/3 bg-gray-700 rounded-md mb-6"></div>
                <div className="h-10 w-1/2 bg-gray-700 rounded-lg mb-2"></div>
                <div className="h-4 w-2/3 bg-gray-800 rounded-md"></div>
              </div>
            ))}
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg animate-pulse">
            <div className="h-6 w-1/4 bg-gray-700 rounded-md mb-6"></div>
            <div className="h-12 w-full bg-gray-700 rounded-lg mb-4"></div>
            <div className="h-10 w-full bg-gray-800 rounded-lg mb-3"></div>
            <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
          </div>
        </div>

        {/* Sidebar Skeleton */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg animate-pulse">
            <div className="h-6 w-1/3 bg-gray-700 rounded-md mb-6"></div>
            <div className="space-y-4">
              <div className="h-5 w-full bg-gray-800 rounded-md"></div>
              <div className="h-5 w-3/4 bg-gray-800 rounded-md"></div>
              <div className="h-5 w-1/2 bg-gray-800 rounded-md"></div>
              <div className="h-5 w-1/3 bg-gray-800 rounded-md"></div>
            </div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg animate-pulse">
            <div className="h-6 w-1/2 bg-gray-700 rounded-md mb-6"></div>
            <div className="space-y-5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-gray-800 rounded-full flex-shrink-0"></div>
                  <div className="flex-grow">
                    <div className="h-4 w-full bg-gray-700 rounded-md mb-2"></div>
                    <div className="h-3 w-1/4 bg-gray-800 rounded-md"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main Dashboard Component ---
const HrDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        // Mock fetch delay
        await new Promise(res => setTimeout(res, 1000));
        // Mock data
        const mockData: DashboardStatistics = {
          totalJobs: 24,
          activeJobs: 18,
          totalCandidates: 1250,
          newCandidates: 72,
          totalAssessments: 320,
          completedAssessments: 280,
          interviewsScheduled: 85,
          offersPending: 12,
          hiredCandidates: 42,
        };
        // const response = await axios.get("/dashboard/statistics");
        setStatistics(mockData);
      } catch (error) {
        console.error("Error fetching dashboard statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  if (loading || !statistics) {
    return <LoadingSkeleton />;
  }

  // --- NEW Hiring Funnel Calculations ---
  const funnel = [
    { name: 'Candidates', count: statistics.totalCandidates, color: 'bg-teal-500' },
    { name: 'Assessments', count: statistics.totalAssessments, color: 'bg-sky-500' },
    { name: 'Interviews', count: statistics.interviewsScheduled, color: 'bg-amber-500' },
    { name: 'Offers', count: statistics.offersPending, color: 'bg-rose-500' },
    { name: 'Hired', count: statistics.hiredCandidates, color: 'bg-emerald-500' },
  ];
  const maxFunnelCount = statistics.totalCandidates;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-300 p-4 md:p-8">
      <motion.div
        className="max-w-screen-xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* --- Header --- */}
        <motion.div className="mb-8" variants={itemVariants}>
          <h1 className="text-3xl font-extrabold text-white mb-2">
            Dashboard Overview
          </h1>
          <p className="text-lg text-gray-400">
            Welcome back, Arjit. Here's your recruiting summary.
          </p>
        </motion.div>

        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* --- Main Column (Left) --- */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StatCard
                title="Active Jobs"
                value={statistics.activeJobs}
                subtitle={`${statistics.totalJobs} total jobs posted`}
                icon={<Briefcase size={24} />}
                colorClass="teal"
              />
              <StatCard
                title="New Candidates"
                value={statistics.newCandidates}
                subtitle={`${statistics.totalCandidates} total candidates`}
                icon={<Users size={24} />}
                colorClass="sky"
              />
              <StatCard
                title="Assessments"
                value={statistics.completedAssessments}
                subtitle={`${statistics.totalAssessments} total sent`}
                icon={<ClipboardCheck size={24} />}
                colorClass="amber"
              />
              <StatCard
                title="Interviews"
                value={statistics.interviewsScheduled}
                subtitle={`${statistics.offersPending} offers pending`}
                icon={<MessageCircle size={24} />}
                colorClass="rose"
              />
            </div>

            {/* Quick Actions Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-700/80 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                Get Started
              </h2>
              <div className="flex flex-col md:flex-row gap-4">
                <button 
                  className="flex-1 bg-teal-600 text-white font-semibold 
                             py-3 px-5 rounded-lg
                             flex items-center justify-center gap-2
                             hover:bg-teal-500 transition-all transform hover:-translate-y-0.5"
                  onClick={() => navigate("/dashboard/jobs")}
                >
                  <Plus size={20} />
                  Create New Job
                </button>
                <div className="flex-1 space-y-3">
                  <a
                    onClick={() => navigate("/dashboard/candidates")}
                    className="flex justify-between items-center p-3 
                               bg-gray-800 hover:bg-gray-700 
                               rounded-lg transition-colors cursor-pointer"
                  >
                    <span>View All Candidates</span>
                    <ArrowRight size={18} className="text-gray-500" />
                  </a>
                  <a
                    onClick={() => navigate("/dashboard/assessments")}
                    className="flex justify-between items-center p-3 
                               bg-gray-800 hover:bg-gray-700 
                               rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Manage Assessments</span>
                    <ArrowRight size={18} className="text-gray-500" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- Sidebar (Right) --- */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* NEW Hiring Funnel Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-700/80 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6">
                Hiring Funnel
              </h2>
              <div className="space-y-4">
                {funnel.map((stage) => (
                  <div key={stage.name}>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span className="text-gray-300">{stage.name}</span>
                      <span className="text-white">{stage.count}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div
                        className={`${stage.color} h-2.5 rounded-full`}
                        style={{ width: `${(stage.count / maxFunnelCount) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* NEW Activity Feed Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-900 border border-gray-700/80 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6">
                Activity Feed
              </h2>
              <div className="relative space-y-6">
                {/* Vertical timeline bar */}
                <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gray-700"></div>
                
                {activityFeed.map((item, index) => (
                  <div key={index} className="relative flex gap-4 items-start">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full 
                                     bg-gray-800 ${item.color} 
                                     flex items-center justify-center 
                                     ring-4 ring-gray-900 z-10`}
                    >
                      <item.icon size={20} />
                    </div>
                    <div className="flex-grow pt-1.5">
                      <p className="text-sm text-gray-300">{item.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HrDashboard;
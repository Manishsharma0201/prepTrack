import { useSelector } from "react-redux";
import LearningChart from "../components/dashboard/LearningChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import { Code2, BookOpen, BriefcaseBusiness, Target } from "lucide-react";

import { selectDSAStats } from "../features/dsa/dsaSelectors";
import { selectLearningStats } from "../features/learning/learningSelectors";
import { selectApplicationStats } from "../features/applications/applicationSelectors";
import { selectGoalStats } from "../features/goals/goalSelectors";

import { getTodayDate } from "../utils/dateUtils";

import StatCard from "../components/dashboard/StatCard";
import DSAChart from "../components/dashboard/DSAChart";
import ApplicationChart from "../components/dashboard/ApplicationChart";
import UpcomingGoals from "../components/dashboard/UpcomingGoals";

function Dashboard() {
  const dsa = useSelector(selectDSAStats);
  const learning = useSelector(selectLearningStats);
  const applications = useSelector(selectApplicationStats);

  const today = getTodayDate();

  const goals = useSelector((state) => selectGoalStats(state, today));

  const user = useSelector((state) => state.profile.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          {user.name
            ? `Welcome back, ${user.name.split(" ")[0]}!`
            : "Dashboard"}
        </h1>

        <p className="text-gray-500">
          {user.targetRole
            ? `Preparing for your ${user.targetRole} career`
            : "Overview of your placement preparation"}
        </p>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="DSA Questions Solved"
          value={`${dsa.solved}/${dsa.total}`}
          description={`${dsa.completionRate}% completion rate`}
          icon={Code2}
        />

        <StatCard
          title="Learning Progress"
          value={`${learning.averageProgress}%`}
          description={`${learning.completed} of ${learning.total} resources completed`}
          icon={BookOpen}
        />

        <StatCard
          title="Job Applications"
          value={applications.total}
          description={`${applications.active} active · ${applications.selected} selected`}
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Goals Completed"
          value={`${goals.completed}/${goals.total}`}
          description={`${goals.pending} pending · ${goals.overdue} overdue`}
          icon={Target}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DSAChart />
        <ApplicationChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LearningChart />
        <UpcomingGoals />
      </div>

      <RecentActivity />
    </div>
  );
}

export default Dashboard;

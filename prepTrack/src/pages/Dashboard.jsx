import { useSelector } from "react-redux";
import {
  Code2,
  BookOpen,
  BriefcaseBusiness,
  Target,
} from "lucide-react";

import { selectDSAStats } from "../features/dsa/dsaSelectors";
import { selectLearningStats } from "../features/learning/learningSelectors";
import { selectApplicationStats } from "../features/applications/applicationSelectors";
import { selectGoalStats } from "../features/goals/goalSelectors";

import { getTodayDate } from "../utils/dateUtils";

import PageTitle from "../components/common/PageTitle";
import StatCard from "../components/dashboard/StatCard";
import DSAChart from "../components/dashboard/DSAChart";
import ApplicationChart from "../components/dashboard/ApplicationChart";
import LearningChart from "../components/dashboard/LearningChart";
import UpcomingGoals from "../components/dashboard/UpcomingGoals";
import RecentActivity from "../components/dashboard/RecentActivity";

function Dashboard() {
  const user = useSelector((state) => state.profile.user);

  const dsa = useSelector(selectDSAStats);
  const learning = useSelector(selectLearningStats);
  const applications = useSelector(selectApplicationStats);

  const today = getTodayDate();
  const goals = useSelector((state) =>
    selectGoalStats(state, today)
  );

  return (
    <div className="space-y-6">
      <PageTitle
        title={
          user.name
            ? `Welcome back, ${user.name.split(" ")[0]}!`
            : "Dashboard"
        }
        description={
          user.targetRole
            ? `Track your preparation for your ${user.targetRole} career.`
            : "Monitor your progress and stay consistent with your preparation."
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="DSA Problems Solved"
          value={`${dsa.solved}/${dsa.total}`}
          description={`${dsa.completionRate}% completion rate`}
          icon={Code2}
          variant="indigo"
        />

        <StatCard
          title="Learning Progress"
          value={`${learning.averageProgress}%`}
          description={`${learning.completed} of ${learning.total} completed`}
          icon={BookOpen}
          variant="blue"
        />

        <StatCard
          title="Job Applications"
          value={applications.total}
          description={`${applications.active} active · ${applications.selected} selected`}
          icon={BriefcaseBusiness}
          variant="amber"
        />

        <StatCard
          title="Goals Completed"
          value={`${goals.completed}/${goals.total}`}
          description={`${goals.pending} pending · ${goals.overdue} overdue`}
          icon={Target}
          variant="green"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <DSAChart />
        <ApplicationChart />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <LearningChart />
        <UpcomingGoals />
      </div>

      <RecentActivity />
    </div>
  );
}

export default Dashboard;
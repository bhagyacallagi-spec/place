import { OverallReadiness } from '../components/OverallReadiness'
import { SkillBreakdown } from '../components/SkillBreakdown'
import { ContinuePractice } from '../components/ContinuePractice'
import { WeeklyGoals } from '../components/WeeklyGoals'
import { UpcomingAssessments } from '../components/UpcomingAssessments'

export function Dashboard() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <OverallReadiness />
          <SkillBreakdown />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <ContinuePractice />
          <WeeklyGoals />
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

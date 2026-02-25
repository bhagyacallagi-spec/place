import { Card, CardContent, CardHeader, CardTitle } from './Card'
import { Calendar, Clock } from 'lucide-react'

export function UpcomingAssessments() {
  const assessments = [
    {
      title: 'DSA Mock Test',
      date: 'Tomorrow',
      time: '10:00 AM',
    },
    {
      title: 'System Design Review',
      date: 'Wed',
      time: '2:00 PM',
    },
    {
      title: 'HR Interview Prep',
      date: 'Friday',
      time: '11:00 AM',
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {assessments.map((assessment, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">
                  {assessment.title}
                </h4>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span>{assessment.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {assessment.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from './Card'
import { Play } from 'lucide-react'

export function ContinuePractice() {
  const completed = 3
  const total = 10
  const progress = (completed / total) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <Play className="w-6 h-6 text-primary ml-1" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Dynamic Programming</h4>
            <p className="text-sm text-gray-500">Continue where you left off</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium text-gray-900">{completed}/{total} completed</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button className="w-full bg-primary hover:bg-primary-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
          Continue
        </button>
      </CardContent>
    </Card>
  )
}

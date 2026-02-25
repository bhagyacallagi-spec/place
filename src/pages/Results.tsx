import { useLocation, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { getAnalysisById } from '../services/storageService'
import type { AnalysisResult, ExtractedSkills } from '../types/analysis'
import {
  Target,
  CheckCircle,
  Calendar,
  HelpCircle,
  ArrowLeft,
  Code,
  Globe,
  Database,
  Cloud,
  Beaker,
  Cpu,
  CheckSquare,
} from 'lucide-react'

export function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const result: AnalysisResult | undefined = location.state?.result

  // If no result in state, check if we have an ID in query params
  const params = new URLSearchParams(location.search)
  const historyId = params.get('id')
  const historyResult = historyId ? getAnalysisById(historyId) : null

  const analysis = result || historyResult

  if (!analysis) {
    return (
      <div className="p-6 lg:p-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Analysis Found</h1>
          <p className="text-gray-600 mb-6">Please analyze a job description first.</p>
          <button
            onClick={() => navigate('/analyzer')}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-600"
          >
            Go to Analyzer
          </button>
        </div>
      </div>
    )
  }

  const { extractedSkills, readinessScore, checklist, plan, questions, company, role, createdAt } = analysis

  const getCategoryIcon = (category: keyof ExtractedSkills) => {
    switch (category) {
      case 'coreCS':
        return <Cpu className="w-4 h-4" />
      case 'languages':
        return <Code className="w-4 h-4" />
      case 'web':
        return <Globe className="w-4 h-4" />
      case 'data':
        return <Database className="w-4 h-4" />
      case 'cloudDevOps':
        return <Cloud className="w-4 h-4" />
      case 'testing':
        return <Beaker className="w-4 h-4" />
      default:
        return <Code className="w-4 h-4" />
    }
  }

  const getCategoryLabel = (category: keyof ExtractedSkills) => {
    const labels: Record<string, string> = {
      coreCS: 'Core CS',
      languages: 'Languages',
      web: 'Web',
      data: 'Data',
      cloudDevOps: 'Cloud/DevOps',
      testing: 'Testing',
    }
    return labels[category] || category
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
            <p className="text-gray-600 mt-1">
              {company} • {role}
            </p>
            <p className="text-sm text-gray-500">
              Analyzed on {new Date(createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-primary-50 px-6 py-3 rounded-xl">
            <Target className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-gray-600">Readiness Score</p>
              <p className="text-2xl font-bold text-primary">{readinessScore}/100</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Extracted Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5 text-primary" />
              Key Skills Extracted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(extractedSkills) as Array<keyof ExtractedSkills>).map((category) => {
                const skills = extractedSkills[category]
                if (skills.length === 0) return null
                return (
                  <div key={category} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                      {getCategoryIcon(category)}
                      {getCategoryLabel(category)}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-white border border-gray-200 rounded-md text-sm text-gray-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Round-wise Checklist */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-primary" />
              Round-wise Preparation Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {checklist.map((round) => (
                <div key={round.round} className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Round {round.round}: {round.title}
                  </h3>
                  <ul className="space-y-2">
                    {round.items.map((item) => (
                      <li key={item.id} className="flex items-start gap-2 text-gray-600">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-gray-400 flex-shrink-0" />
                        <span className="text-sm">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Plan */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              7-Day Preparation Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {plan.map((day) => (
                <div key={day.day} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">
                      {day.day}
                    </span>
                    <span className="font-medium text-gray-900">{day.title}</span>
                  </div>
                  <ul className="space-y-1">
                    {day.tasks.map((task, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Interview Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Likely Interview Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {questions.map((question, idx) => (
                <li key={idx} className="flex gap-3 text-gray-700">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                    {idx + 1}
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Results

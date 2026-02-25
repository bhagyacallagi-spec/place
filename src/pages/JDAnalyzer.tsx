import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card'
import { extractSkills } from '../utils/skillExtractor'
import { generateChecklist, generatePlan, generateQuestions } from '../utils/analysisEngine'
import { calculateReadinessScore } from '../utils/readinessCalculator'
import { generateCompanyIntel, generateRoundMapping } from '../utils/companyIntel'
import { saveAnalysis } from '../services/storageService'
import type { AnalysisResult, SkillConfidenceMap } from '../types/analysis'
import { Briefcase, Building2, FileText, Sparkles } from 'lucide-react'

export function JDAnalyzer() {
  const navigate = useNavigate()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [jdText, setJdText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    if (!jdText.trim()) return

    setIsAnalyzing(true)

    // Simulate brief processing
    setTimeout(() => {
      const extractedSkills = extractSkills(jdText)
      const baseReadinessScore = calculateReadinessScore(extractedSkills, company, role, jdText)
      const checklist = generateChecklist(extractedSkills)
      const plan = generatePlan(extractedSkills)
      const questions = generateQuestions(extractedSkills)

      // Initialize skill confidence map with all skills set to 'practice'
      const skillConfidenceMap: SkillConfidenceMap = {}
      Object.values(extractedSkills).flat().forEach((skill) => {
        skillConfidenceMap[skill] = 'practice'
      })

      // Generate company intel and round mapping
      const companyIntel = generateCompanyIntel(company || 'Unknown Company')
      const roundMapping = generateRoundMapping(companyIntel, extractedSkills)

      const result: AnalysisResult = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        company: company || 'Unknown Company',
        role: role || 'Unknown Role',
        jdText,
        extractedSkills,
        readinessScore: baseReadinessScore,
        skillConfidenceMap,
        companyIntel,
        roundMapping,
        checklist,
        plan,
        questions,
      }

      saveAnalysis(result)
      navigate('/results', { state: { result } })
      setIsAnalyzing(false)
    }, 500)
  }

  const sampleJD = `We are looking for a Software Engineer with strong skills in Java, React, and SQL. 
The ideal candidate should have experience with REST APIs, Docker, and AWS. 
Knowledge of DSA, OOP principles, and testing frameworks like JUnit is required.
Experience with Kubernetes and CI/CD pipelines is a plus.`

  const loadSample = () => {
    setCompany('TechCorp Inc.')
    setRole('Software Engineer')
    setJdText(sampleJD)
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">JD Analyzer</h1>
        <p className="text-gray-600">
          Paste a job description to get personalized preparation recommendations
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Analyze Job Description
            </CardTitle>
            <button
              onClick={loadSample}
              className="text-sm text-primary hover:text-primary-700 font-medium"
            >
              Load Sample JD
            </button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company & Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Building2 className="w-4 h-4 inline mr-1" />
                Company Name
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Google"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Briefcase className="w-4 h-4 inline mr-1" />
                Job Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Software Engineer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* JD Text */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FileText className="w-4 h-4 inline mr-1" />
              Job Description
            </label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the full job description here..."
              rows={10}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              {jdText.length} characters
              {jdText.length > 800 && (
                <span className="text-green-600 ml-1">✓ Detailed JD (+10 readiness points)</span>
              )}
            </p>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!jdText.trim() || isAnalyzing}
            className="w-full bg-primary hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze JD
              </>
            )}
          </button>
        </CardContent>
      </Card>
    </div>
  )
}

export default JDAnalyzer

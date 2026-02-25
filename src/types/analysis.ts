export interface ExtractedSkills {
  coreCS: string[]
  languages: string[]
  web: string[]
  data: string[]
  cloudDevOps: string[]
  testing: string[]
}

export interface ChecklistItem {
  id: string
  text: string
  completed: boolean
}

export interface RoundChecklist {
  round: number
  title: string
  items: ChecklistItem[]
}

export interface DayPlan {
  day: number
  title: string
  tasks: string[]
}

export type SkillConfidence = 'know' | 'practice'

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence
}

export interface AnalysisResult {
  id: string
  createdAt: string
  company: string
  role: string
  jdText: string
  extractedSkills: ExtractedSkills
  readinessScore: number
  skillConfidenceMap: SkillConfidenceMap
  checklist: RoundChecklist[]
  plan: DayPlan[]
  questions: string[]
}

export interface HistoryEntry {
  id: string
  createdAt: string
  company: string
  role: string
  readinessScore: number
}

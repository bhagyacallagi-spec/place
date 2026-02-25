import type { AnalysisResult, HistoryEntry } from '../types/analysis'

const STORAGE_KEY = 'placement_readiness_history'

export function saveAnalysis(result: AnalysisResult): void {
  const history = getHistory()
  history.unshift(result)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
}

export function getHistory(): AnalysisResult[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  try {
    return JSON.parse(stored) as AnalysisResult[]
  } catch {
    return []
  }
}

export function getHistoryEntries(): HistoryEntry[] {
  const history = getHistory()
  return history.map((item) => ({
    id: item.id,
    createdAt: item.createdAt,
    company: item.company,
    role: item.role,
    readinessScore: item.readinessScore,
  }))
}

export function getAnalysisById(id: string): AnalysisResult | null {
  const history = getHistory()
  return history.find((item) => item.id === id) || null
}

export function deleteAnalysis(id: string): void {
  const history = getHistory()
  const filtered = history.filter((item) => item.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY)
}

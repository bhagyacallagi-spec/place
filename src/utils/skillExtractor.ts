import type { ExtractedSkills } from '../types/analysis'

const SKILL_CATEGORIES = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  cloudDevOps: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest'],
}

const GENERAL_FRESHER_STACK: ExtractedSkills = {
  coreCS: ['DSA', 'OOP', 'DBMS'],
  languages: ['Java', 'Python'],
  web: ['REST'],
  data: ['SQL'],
  cloudDevOps: ['Linux'],
  testing: [],
}

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase()
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloudDevOps: [],
    testing: [],
  }

  // Extract Core CS
  SKILL_CATEGORIES.coreCS.forEach((skill) => {
    if (text.includes(skill.toLowerCase())) {
      extracted.coreCS.push(skill)
    }
  })

  // Extract Languages (handle C/C++/C# specially)
  const langMap: Record<string, string[]> = {
    java: ['java'],
    python: ['python'],
    javascript: ['javascript', 'js'],
    typescript: ['typescript', 'ts'],
    c: [' c ', ' c,', ' c.', 'c programming', 'c language'],
    'c++': ['c++', 'cpp'],
    'c#': ['c#', 'csharp', 'c sharp'],
    go: ['go ', 'go,', 'go.', 'golang'],
  }

  Object.entries(langMap).forEach(([lang, patterns]) => {
    if (patterns.some((p) => text.includes(p))) {
      const displayName = lang === 'c' ? 'C' : lang === 'c++' ? 'C++' : lang === 'c#' ? 'C#' : lang.charAt(0).toUpperCase() + lang.slice(1)
      if (!extracted.languages.includes(displayName)) {
        extracted.languages.push(displayName)
      }
    }
  })

  // Extract Web
  const webMap: Record<string, string[]> = {
    React: ['react', 'reactjs', 'react.js'],
    'Next.js': ['next.js', 'nextjs', 'next js'],
    'Node.js': ['node.js', 'nodejs', 'node js'],
    Express: ['express', 'express.js', 'expressjs'],
    REST: ['rest', 'restful', 'rest api', 'restful api'],
    GraphQL: ['graphql', 'graph ql'],
  }

  Object.entries(webMap).forEach(([skill, patterns]) => {
    if (patterns.some((p) => text.includes(p))) {
      extracted.web.push(skill)
    }
  })

  // Extract Data
  const dataMap: Record<string, string[]> = {
    SQL: ['sql', 'structured query language'],
    MongoDB: ['mongodb', 'mongo db', 'mongo'],
    PostgreSQL: ['postgresql', 'postgres', 'postgre sql'],
    MySQL: ['mysql', 'my sql'],
    Redis: ['redis', 'redis cache'],
  }

  Object.entries(dataMap).forEach(([skill, patterns]) => {
    if (patterns.some((p) => text.includes(p))) {
      extracted.data.push(skill)
    }
  })

  // Extract Cloud/DevOps
  const cloudMap: Record<string, string[]> = {
    AWS: ['aws', 'amazon web services', 'amazon aws'],
    Azure: ['azure', 'microsoft azure'],
    GCP: ['gcp', 'google cloud', 'google cloud platform'],
    Docker: ['docker', 'containerization'],
    Kubernetes: ['kubernetes', 'k8s'],
    'CI/CD': ['ci/cd', 'cicd', 'ci-cd', 'continuous integration', 'continuous deployment'],
    Linux: ['linux', 'unix'],
  }

  Object.entries(cloudMap).forEach(([skill, patterns]) => {
    if (patterns.some((p) => text.includes(p))) {
      extracted.cloudDevOps.push(skill)
    }
  })

  // Extract Testing
  const testingMap: Record<string, string[]> = {
    Selenium: ['selenium'],
    Cypress: ['cypress'],
    Playwright: ['playwright'],
    JUnit: ['junit', 'j unit'],
    PyTest: ['pytest', 'py test'],
  }

  Object.entries(testingMap).forEach(([skill, patterns]) => {
    if (patterns.some((p) => text.includes(p))) {
      extracted.testing.push(skill)
    }
  })

  // If no skills detected, return general fresher stack
  const hasAnySkills = Object.values(extracted).some((arr) => arr.length > 0)
  if (!hasAnySkills) {
    return GENERAL_FRESHER_STACK
  }

  return extracted
}

export function getDetectedCategories(skills: ExtractedSkills): string[] {
  const categories: string[] = []
  if (skills.coreCS.length > 0) categories.push('coreCS')
  if (skills.languages.length > 0) categories.push('languages')
  if (skills.web.length > 0) categories.push('web')
  if (skills.data.length > 0) categories.push('data')
  if (skills.cloudDevOps.length > 0) categories.push('cloudDevOps')
  if (skills.testing.length > 0) categories.push('testing')
  return categories
}

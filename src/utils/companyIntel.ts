import type { CompanyIntel, CompanySize, ExtractedSkills, RoundMapping } from '../types/analysis'

// Known enterprise companies
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook', 'netflix',
  'infosys', 'tcs', 'tata consultancy', 'wipro', 'accenture', 'ibm', 'oracle',
  'cisco', 'intel', 'qualcomm', 'nvidia', 'adobe', 'salesforce', 'sap',
  'deloitte', 'ey', 'kpmg', 'pwc', 'capgemini', 'cognizant', 'hcl',
  'tech mahindra', 'lti', 'mindtree', 'persistent', 'zoho', 'freshworks'
]

// Known mid-size companies
const MIDSIZE_COMPANIES = [
  'flipkart', 'swiggy', 'zomato', 'ola', 'uber india', 'paytm', 'phonepe',
  'razorpay', 'zerodha', ' CRED', 'groww', 'unacademy', 'byju', 'vedantu',
  'meesho', 'nykaa', 'policybazaar', 'makemytrip', 'bookmyshow', 'ola cabs'
]

// Industry keywords for inference
const INDUSTRY_KEYWORDS: Record<string, string[]> = {
  'Finance & Banking': ['bank', 'finance', 'fintech', 'payment', 'trading', 'investment', 'insurance', 'loan', 'credit'],
  'E-commerce & Retail': ['e-commerce', 'ecommerce', 'retail', 'shopping', 'marketplace', 'delivery', 'logistics'],
  'Healthcare': ['health', 'medical', 'hospital', 'pharma', 'biotech', 'diagnostic'],
  'EdTech': ['education', 'learning', 'course', 'training', 'academy', 'university', 'school'],
  'SaaS & Enterprise': ['saas', 'enterprise', 'crm', 'erp', 'cloud', 'software'],
  'Gaming & Entertainment': ['game', 'gaming', 'entertainment', 'media', 'streaming', 'content'],
}

export function generateCompanyIntel(companyName: string): CompanyIntel {
  const normalizedName = companyName.toLowerCase().trim()
  
  // Determine company size
  let size: CompanySize = 'startup'
  let sizeLabel = 'Startup (<200)'
  
  if (ENTERPRISE_COMPANIES.some(name => normalizedName.includes(name))) {
    size = 'enterprise'
    sizeLabel = 'Enterprise (2000+)'
  } else if (MIDSIZE_COMPANIES.some(name => normalizedName.includes(name))) {
    size = 'midsize'
    sizeLabel = 'Mid-size (200–2000)'
  }
  
  // Infer industry
  let industry = 'Technology Services'
  for (const [industryName, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    if (keywords.some(kw => normalizedName.includes(kw))) {
      industry = industryName
      break
    }
  }
  
  // Determine hiring focus based on size
  const hiringFocus = getHiringFocus(size)
  
  return {
    name: companyName,
    industry,
    size,
    sizeLabel,
    hiringFocus
  }
}

function getHiringFocus(size: CompanySize): string[] {
  switch (size) {
    case 'enterprise':
      return [
        'Structured DSA problem solving',
        'Core CS fundamentals (OS, DBMS, Networks)',
        'System design at scale',
        'Behavioral & leadership principles',
        'Standardized interview processes'
      ]
    case 'midsize':
      return [
        'Balanced DSA + practical coding',
        'Product sense & business understanding',
        'Cross-functional collaboration',
        'Growth mindset & adaptability',
        'End-to-end feature ownership'
      ]
    case 'startup':
    default:
      return [
        'Practical problem solving',
        'Deep stack knowledge',
        'Rapid prototyping ability',
        'Ownership & initiative',
        'Culture fit & team dynamics'
      ]
  }
}

export function generateRoundMapping(
  companyIntel: CompanyIntel,
  extractedSkills: ExtractedSkills
): RoundMapping[] {
  const { size } = companyIntel
  const allSkills = Object.values(extractedSkills).flat()
  const hasDSA = allSkills.some(s => 
    ['data structures', 'algorithms', 'problem solving', 'competitive programming'].includes(s.toLowerCase())
  )
  const hasWeb = allSkills.some(s =>
    ['react', 'angular', 'vue', 'node', 'express', 'javascript', 'typescript', 'frontend', 'backend'].includes(s.toLowerCase())
  )
  const hasSystemDesign = allSkills.some(s =>
    ['system design', 'microservices', 'distributed systems', 'scalability'].includes(s.toLowerCase())
  )
  
  if (size === 'enterprise') {
    return generateEnterpriseRounds(hasDSA, hasSystemDesign)
  } else if (size === 'midsize') {
    return generateMidSizeRounds(hasDSA, hasWeb)
  } else {
    return generateStartupRounds(hasWeb, hasSystemDesign)
  }
}

function generateEnterpriseRounds(hasDSA: boolean, hasSystemDesign: boolean): RoundMapping[] {
  const rounds: RoundMapping[] = [
    {
      round: 1,
      title: 'Online Assessment',
      description: 'Aptitude + Coding problems on HackerRank/CodeSignal platform',
      whyItMatters: 'Filters candidates based on fundamental problem-solving ability before investing interviewer time',
      focusAreas: hasDSA 
        ? ['DSA problems (Easy-Medium)', 'Aptitude & logical reasoning', 'Time management']
        : ['Basic coding logic', 'Aptitude & reasoning', 'Attention to detail']
    },
    {
      round: 2,
      title: 'Technical Round 1',
      description: 'DSA deep dive + Core CS fundamentals',
      whyItMatters: 'Enterprises need engineers who can write efficient, scalable code and understand underlying systems',
      focusAreas: hasDSA
        ? ['Data Structures (Arrays, Trees, Graphs)', 'Algorithms (DP, Greedy, Recursion)', 'Complexity analysis']
        : ['Problem-solving approach', 'Code quality & readability', 'Basic optimization']
    },
    {
      round: 3,
      title: 'Technical Round 2',
      description: 'System Design + Projects discussion',
      whyItMatters: 'Enterprise systems operate at massive scale; understanding distributed design is crucial',
      focusAreas: hasSystemDesign
        ? ['High-level system design', 'Database design & scaling', 'Microservices architecture']
        : ['Project architecture explanation', 'Design trade-offs discussion', 'Scalability awareness']
    },
    {
      round: 4,
      title: 'Behavioral + HR',
      description: 'Leadership principles, culture fit, compensation discussion',
      whyItMatters: 'Enterprise success depends on collaboration, leadership, and alignment with company values',
      focusAreas: ['STAR method responses', 'Leadership examples', 'Why this company?', 'Career goals alignment']
    }
  ]
  return rounds
}

function generateMidSizeRounds(hasDSA: boolean, hasWeb: boolean): RoundMapping[] {
  const rounds: RoundMapping[] = [
    {
      round: 1,
      title: 'Coding + Aptitude',
      description: 'Mixed assessment with practical coding problems',
      whyItMatters: 'Mid-size companies need versatile engineers who can code and think logically',
      focusAreas: hasDSA
        ? ['Medium difficulty DSA', 'Problem decomposition', 'Code efficiency']
        : ['Practical coding scenarios', 'Logic & reasoning', 'Language proficiency']
    },
    {
      round: 2,
      title: 'Technical Deep Dive',
      description: 'Stack-specific questions + Project walkthrough',
      whyItMatters: 'Mid-size teams need depth in relevant technologies to move fast with quality',
      focusAreas: hasWeb
        ? ['Frontend frameworks', 'Backend APIs & databases', 'Full-stack understanding']
        : ['Core language expertise', 'Framework knowledge', 'Real-world problem solving']
    },
    {
      round: 3,
      title: 'System Design + Culture',
      description: 'Design discussion + Team fit evaluation',
      whyItMatters: 'Mid-size growth requires people who can design systems and thrive in evolving environments',
      focusAreas: ['System/component design', 'Product thinking', 'Collaboration examples', 'Growth mindset']
    }
  ]
  return rounds
}

function generateStartupRounds(hasWeb: boolean, hasSystemDesign: boolean): RoundMapping[] {
  const rounds: RoundMapping[] = [
    {
      round: 1,
      title: 'Practical Coding',
      description: 'Live coding session with real-world scenarios',
      whyItMatters: 'Startups need engineers who can ship working code quickly and iterate',
      focusAreas: hasWeb
        ? ['Build a small feature', 'Debug existing code', 'API integration']
        : ['Core language fluency', 'Problem-solving speed', 'Code clarity']
    },
    {
      round: 2,
      title: 'Architecture Discussion',
      description: 'Talk through system/component design + Past projects',
      whyItMatters: 'Startup engineers often own entire features; architectural thinking prevents tech debt',
      focusAreas: hasSystemDesign
        ? ['Component architecture', 'Trade-off analysis', 'Tech stack decisions']
        : ['Project structure', 'Design decisions made', 'Learning from failures']
    },
    {
      round: 3,
      title: 'Culture & Fit',
      description: 'Values alignment + Founder/CTO conversation',
      whyItMatters: 'Early-stage startups depend on cultural alignment and shared mission commitment',
      focusAreas: ['Entrepreneurial mindset', 'Ownership examples', 'Learning agility', 'Why startup?']
    }
  ]
  return rounds
}

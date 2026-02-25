import type { ExtractedSkills, RoundChecklist, DayPlan } from '../types/analysis'

export function generateChecklist(skills: ExtractedSkills): RoundChecklist[] {
  const hasWeb = skills.web.length > 0
  const hasData = skills.data.length > 0
  const hasCloud = skills.cloudDevOps.length > 0
  const languages = skills.languages

  const round1: RoundChecklist = {
    round: 1,
    title: 'Aptitude / Basics',
    items: [
      { id: 'r1-1', text: 'Practice quantitative aptitude (percentages, ratios, time-speed)', completed: false },
      { id: 'r1-2', text: 'Solve logical reasoning puzzles (patterns, series, coding-decoding)', completed: false },
      { id: 'r1-3', text: 'Review verbal ability (grammar, comprehension, sentence correction)', completed: false },
      { id: 'r1-4', text: 'Take 2-3 full-length mock aptitude tests', completed: false },
      { id: 'r1-5', text: 'Brush up on basic mathematics (probability, permutations)', completed: false },
    ],
  }

  const round2Items = [
    { id: 'r2-1', text: 'Review array and string manipulation problems', completed: false },
    { id: 'r2-2', text: 'Practice linked list and tree traversal algorithms', completed: false },
    { id: 'r2-3', text: 'Solve graph problems (BFS, DFS, shortest path)', completed: false },
    { id: 'r2-4', text: 'Review dynamic programming patterns', completed: false },
    { id: 'r2-5', text: 'Study OOP concepts: inheritance, polymorphism, encapsulation', completed: false },
    { id: 'r2-6', text: 'Review DBMS: normalization, joins, indexing', completed: false },
    { id: 'r2-7', text: 'Practice OS concepts: processes, threads, memory management', completed: false },
  ]

  if (languages.includes('Java')) {
    round2Items.push({ id: 'r2-java', text: 'Java: Collections framework, JVM internals, multithreading', completed: false })
  }
  if (languages.includes('Python')) {
    round2Items.push({ id: 'r2-py', text: 'Python: List/dict comprehensions, decorators, generators', completed: false })
  }

  const round2: RoundChecklist = {
    round: 2,
    title: 'DSA + Core CS',
    items: round2Items,
  }

  const round3Items = [
    { id: 'r3-1', text: 'Prepare 2-3 project explanations with architecture diagrams', completed: false },
    { id: 'r3-2', text: 'Document your role and contributions in each project', completed: false },
    { id: 'r3-3', text: 'Prepare answers for "Tell me about yourself"', completed: false },
    { id: 'r3-4', text: 'Review resume thoroughly - every point must be explainable', completed: false },
  ]

  if (hasWeb) {
    round3Items.push(
      { id: 'r3-web1', text: 'Web: Explain REST API design principles and best practices', completed: false },
      { id: 'r3-web2', text: 'Web: Compare frontend frameworks and state management', completed: false }
    )
  }
  if (hasData) {
    round3Items.push(
      { id: 'r3-data1', text: 'Database: Design a schema for e-commerce/booking system', completed: false },
      { id: 'r3-data2', text: 'Database: Explain query optimization and indexing strategies', completed: false }
    )
  }
  if (hasCloud) {
    round3Items.push(
      { id: 'r3-cloud1', text: 'Cloud: Explain microservices architecture and deployment', completed: false },
      { id: 'r3-cloud2', text: 'Cloud: Describe CI/CD pipeline you would set up', completed: false }
    )
  }

  const round3: RoundChecklist = {
    round: 3,
    title: 'Tech Interview (Projects + Stack)',
    items: round3Items,
  }

  const round4: RoundChecklist = {
    round: 4,
    title: 'Managerial / HR',
    items: [
      { id: 'r4-1', text: 'Prepare "Why do you want to join this company?"', completed: false },
      { id: 'r4-2', text: 'Research company products, culture, and recent news', completed: false },
      { id: 'r4-3', text: 'Prepare salary expectations and negotiation points', completed: false },
      { id: 'r4-4', text: 'Practice "Where do you see yourself in 5 years?"', completed: false },
      { id: 'r4-5', text: 'Prepare questions to ask the interviewer', completed: false },
      { id: 'r4-6', text: 'Review strengths and weaknesses with examples', completed: false },
      { id: 'r4-7', text: 'Prepare for situational questions (conflict resolution, leadership)', completed: false },
    ],
  }

  return [round1, round2, round3, round4]
}

export function generatePlan(skills: ExtractedSkills): DayPlan[] {
  const hasWeb = skills.web.length > 0
  const hasData = skills.data.length > 0
  const hasCloud = skills.cloudDevOps.length > 0
  const hasTesting = skills.testing.length > 0

  const day1Tasks = [
    'Review OOP concepts with examples',
    'Study DBMS: normalization and ACID properties',
    'Practice 5 array/string problems',
  ]

  const day2Tasks = [
    'Review OS concepts: processes, threads, scheduling',
    'Study computer networks basics',
    'Practice 5 problems on linked lists',
  ]

  const day3Tasks = [
    'Practice tree and graph algorithms',
    'Solve 5 medium DSA problems',
    'Review sorting and searching algorithms',
  ]

  const day4Tasks = [
    'Focus on dynamic programming patterns',
    'Practice recursion and backtracking',
    'Solve 5 hard DSA problems',
  ]

  if (hasWeb) {
    day4Tasks.push('Review frontend concepts: DOM, events, async/await')
  }

  const day5Tasks = [
    'Polish your resume - ensure all points are verifiable',
    'Prepare project explanations with technical depth',
    'Create architecture diagrams for major projects',
  ]

  if (hasData) {
    day5Tasks.push('Design database schemas for common scenarios')
  }

  const day6Tasks = [
    'Practice mock interviews with a friend or mirror',
    'Prepare answers for common behavioral questions',
    'Research the company thoroughly',
  ]

  if (hasCloud) {
    day6Tasks.push('Review cloud architecture patterns and deployment strategies')
  }

  const day7Tasks = [
    'Review weak areas identified during practice',
    'Go through all formulas and key concepts',
    'Rest well - mental preparation is crucial',
  ]

  if (hasTesting) {
    day7Tasks.push('Review testing frameworks and TDD principles')
  }

  return [
    { day: 1, title: 'Basics + Core CS', tasks: day1Tasks },
    { day: 2, title: 'Core CS Continued', tasks: day2Tasks },
    { day: 3, title: 'DSA + Coding', tasks: day3Tasks },
    { day: 4, title: 'Advanced DSA', tasks: day4Tasks },
    { day: 5, title: 'Projects + Resume', tasks: day5Tasks },
    { day: 6, title: 'Mock Interviews', tasks: day6Tasks },
    { day: 7, title: 'Revision + Rest', tasks: day7Tasks },
  ]
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = []

  // Core CS questions
  if (skills.coreCS.includes('DSA')) {
    questions.push(
      'How would you optimize search in a sorted array? Compare binary vs linear search.',
      'Explain the time and space complexity of quicksort and mergesort.',
      'When would you use a hash table vs a balanced BST?'
    )
  }

  if (skills.coreCS.includes('OOP')) {
    questions.push(
      'Explain the difference between abstraction and encapsulation with examples.',
      'What is polymorphism? Demonstrate with code examples.',
      'Why is inheritance sometimes considered harmful?'
    )
  }

  if (skills.coreCS.includes('DBMS')) {
    questions.push(
      'Explain database normalization. What problems does 3NF solve?',
      'Compare INNER JOIN, LEFT JOIN, and FULL OUTER JOIN with examples.',
      'What is database indexing and when does it help vs hurt performance?'
    )
  }

  // Language-specific questions
  if (skills.languages.includes('Java')) {
    questions.push(
      'Explain the difference between String, StringBuilder, and StringBuffer.',
      'How does Java handle memory management and garbage collection?',
      'What is the difference between HashMap and ConcurrentHashMap?'
    )
  }

  if (skills.languages.includes('Python')) {
    questions.push(
      'Explain Python\'s GIL and its impact on multithreading.',
      'What are decorators and how do they work?',
      'Compare lists, tuples, and sets. When would you use each?'
    )
  }

  if (skills.languages.includes('JavaScript') || skills.languages.includes('TypeScript')) {
    questions.push(
      'Explain the event loop in JavaScript.',
      'What is the difference between == and ===?',
      'How does closure work in JavaScript?'
    )
  }

  // Web questions
  if (skills.web.includes('React')) {
    questions.push(
      'Explain state management options in React: useState, useReducer, Context, Redux.',
      'What is the virtual DOM and how does React use it?',
      'Explain useEffect and its dependency array.'
    )
  }

  if (skills.web.includes('Node.js')) {
    questions.push(
      'How does Node.js handle asynchronous operations?',
      'Explain the middleware pattern in Express.js.',
      'What is the event loop in Node.js?'
    )
  }

  if (skills.web.includes('REST')) {
    questions.push(
      'What are RESTful API design principles?',
      'Explain HTTP methods: GET, POST, PUT, DELETE, PATCH.',
      'What is idempotency and which HTTP methods should be idempotent?'
    )
  }

  // Data questions
  if (skills.data.includes('SQL')) {
    questions.push(
      'Write a query to find the second highest salary.',
      'Explain the difference between clustered and non-clustered indexes.',
      'What are ACID properties and why are they important?'
    )
  }

  if (skills.data.includes('MongoDB')) {
    questions.push(
      'When would you choose MongoDB over a relational database?',
      'Explain the aggregation pipeline in MongoDB.',
      'How does MongoDB handle sharding?'
    )
  }

  // Cloud/DevOps questions
  if (skills.cloudDevOps.includes('AWS') || skills.cloudDevOps.includes('Azure') || skills.cloudDevOps.includes('GCP')) {
    questions.push(
      'Explain the difference between IaaS, PaaS, and SaaS.',
      'What is auto-scaling and how does it work?',
      'Compare virtual machines vs containers.'
    )
  }

  if (skills.cloudDevOps.includes('Docker')) {
    questions.push(
      'What is the difference between an image and a container?',
      'Explain Docker networking modes.',
      'How would you optimize a Docker image size?'
    )
  }

  if (skills.cloudDevOps.includes('Kubernetes')) {
    questions.push(
      'Explain Kubernetes pods, deployments, and services.',
      'What is a ConfigMap and when would you use it?',
      'How does Kubernetes handle service discovery?'
    )
  }

  // Testing questions
  if (skills.testing.length > 0) {
    questions.push(
      'What is the difference between unit testing and integration testing?',
      'Explain TDD (Test Driven Development) and its benefits.',
      'What is mocking and why is it useful in testing?'
    )
  }

  // General questions if list is short
  if (questions.length < 10) {
    questions.push(
      'Explain your most challenging project and how you overcame obstacles.',
      'How do you stay updated with the latest technology trends?',
      'Describe a time when you had to learn a new technology quickly.',
      'How do you approach debugging a complex issue?',
      'What is your approach to code reviews?'
    )
  }

  return questions.slice(0, 10)
}

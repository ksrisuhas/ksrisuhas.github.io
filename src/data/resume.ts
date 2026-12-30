export const profile = {
  name: 'Kotha Sri Suhas',
  role: 'Software Engineer',
  leetcode: 'https://leetcode.com/u/GV2023000519/',
  solved: '512',
  location: 'Visakhapatnam, India',
  email: 'suhaskotha2005@gmail.com',
  github: 'https://github.com/ksrisuhas',
  linkedin: 'https://linkedin.com/in/suhas-kotha',
  resumeFile: '/Kotha_Sri_Suhas_Resume.pdf',
}

export const sections = ['Profile', 'Experience', 'Projects', 'Skills', 'Log', 'Contact']

export const projects = [
  {
    id: 'matchmind', tag: 'MM-AI', category: 'AI', subtitle: 'Multi-agent cricket analysis',
    name: 'MatchMind AI',
    repo: 'MatchMind-AI',
    source: 'main/orchestrator/agent_manager.py',
    tech: ['Python', 'CrewAI', 'Streamlit'],
    summary: 'Five specialist agents turn a cricket scorecard into a match report, covering tactics, team selection and player workload.',
    question: 'What if one agent stops responding?',
    decision: 'I give each agent up to 300 seconds to return a result. The orchestrator records failures and passes the available analysis to a separate report writer. If that final step times out, the individual analyses stay visible.',
    tradeoff: 'The timeout limits how long the orchestrator waits. A timed-out thread can still run in the background. A cancellable worker would give tighter control over resource use.',
    example: 'Simulate an agent timeout',
    scenarios: [
      ['All respond', 'The report writer receives analysis from all five specialists.'],
      ['Fitness times out', 'The other four analyses reach the report writer. The missing fitness assessment is flagged.'],
      ['Writer times out', 'The five specialist outputs remain available alongside a timeout notice.'],
    ],
  },
  {
    id: 'cxr', tag: 'CXR-XR', category: 'AI', subtitle: 'Offline retrieval for Unity developers',
    name: 'CXR Knowledge Assistant',
    repo: 'CXR_AI',
    source: 'master/Backend/main.py',
    tech: ['FastAPI', 'pgvector', 'Ollama', 'Unity'],
    summary: 'A search tool for Unity developers that finds previous fixes in team notes and documentation, then answers questions locally.',
    question: 'How do you rank a short fix against a long manual?',
    decision: 'I search structured troubleshooting entries and document chunks separately in PostgreSQL. Reciprocal rank fusion combines their positions in the two result lists. A local model then uses the retrieved passages to draft an answer.',
    tradeoff: 'Rank fusion avoids comparing raw distances across different kinds of text. It also discards the size of the gap between matches, so the retrieval step filters out weak matches first.',
    example: 'Explore an example search',
    scenarios: [
      ['Team notes', 'For “Why is my Unity material pink?”, a saved troubleshooting entry might suggest checking the assigned shader.'],
      ['Documentation', 'The same question might retrieve a passage on shader compatibility in the active render pipeline.'],
      ['Combined', 'The model can use both sources to suggest a shader check and explain why changing render pipelines can break a material.'],
    ],
  },
  {
    id: 'crisis', tag: 'CS-OPS', category: 'Full stack', subtitle: 'Real-time incident response',
    name: 'CrisisSync',
    repo: 'Crisis-Sync',
    source: 'main/backend/src/routes/incidentRoutes.js',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    summary: 'A real-time incident dashboard that lets hotel staff raise alerts, assign responders and follow an incident through resolution.',
    question: 'Who can change an active incident?',
    decision: 'I separated reporting from triage. The API checks the signed-in user’s role and validates incident updates. Connected dashboards receive the changes through Socket.io, and the audit log keeps a record for administrators.',
    tradeoff: 'A socket acknowledgement confirms receipt by a client. It cannot confirm that a person has acted, so assignment and incident status are separate decisions.',
    example: 'Explore permissions for a sample alert',
    scenarios: [
      ['Staff', 'Report a water leak in room 204 and add a note. Staff cannot reassign the response.'],
      ['Security', 'Assign a responder to room 204, update the status and record follow-up notes.'],
      ['Admin', 'Review the audit history, manage the incident and access the restricted deletion route.'],
    ],
  },
  {
    id: 'payment', tag: 'PAY-API', category: 'Backend', subtitle: 'Banking simulation in Java',
    name: 'Payment API', repo: 'payment-api', tech: ['Java', 'Spring Boot', 'MySQL', 'Hibernate'],
    summary: 'A REST API for creating accounts, validating fund transfers and reviewing transaction history in a simulated banking system.',
  },
  {
    id: 'air', tag: 'AQI-IN', category: 'Data', subtitle: 'Air quality across Indian cities',
    name: 'Air Pollution Dashboard', repo: 'air-pollution-powerbi-dashboard', tech: ['Power BI', 'Power Query', 'DAX'],
    summary: 'I mapped air quality across Indian cities and compared daily AQI trends with pollutant levels, including PM2.5, PM10 and nitrogen dioxide.',
  },
]

export type Project = (typeof projects)[number]

export const experience = [
  { org: 'CXR', role: 'AI Software Engineering Intern', dates: 'May – Jun 2026', type: 'Internship',
    text: 'I built a Unity Editor extension so XR developers could look up past fixes in their own words. FastAPI connects the editor to a local language model and a PostgreSQL database with pgvector for semantic search.',
    focus: 'C# · Unity · Python · FastAPI · PostgreSQL · pgvector' },
  { org: 'ACM · GITAM University', role: 'AI/ML Domain Lead', dates: 'Aug 2026 – Present', type: 'Leadership',
    text: 'I lead AI and machine learning activities for GITAM’s ACM chapter. I coordinate students across year groups, guide technical discussions and assign responsibilities for events.',
    focus: 'AI/ML · Peer learning · Event coordination' },
  { org: 'CHITTI Startup', role: 'Subject Matter Expert', dates: 'Aug 2025 – Jun 2026', type: 'Part-time',
    text: 'I wrote 12+ learning modules and 20+ technical tutorials on emerging technologies for students at GITAM. I also created revision guides to help students review concepts independently.',
    focus: 'Technical writing · Curriculum development' },
]

export const skills = [
  ['Languages', 'Java, Python, C, JavaScript, SQL, C#'],
  ['Computer science', 'Data structures and algorithms, OOP, database systems, operating systems, networks'],
  ['Backend', 'Spring Boot, FastAPI, Node.js, Express, REST APIs, Socket.io'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, pgvector'],
  ['Applied AI', 'Retrieval-augmented generation, semantic search, multi-agent systems, CrewAI, Ollama'],
  ['Interfaces & tools', 'React, Unity, Streamlit, Git, Pytest, Postman'],
]

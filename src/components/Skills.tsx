import { skills } from '../data/resume'

const entries = [
  ['2026', 'Leadership', 'AI/ML Domain Lead at ACM, GITAM University'],
  ['2026', 'Internship', 'AI software engineering at CXR'],
  ['2026', 'Training', 'Microsoft Elevate Power BI Internship'],
  ['2025', 'Hackathon', 'Smart India Hackathon · University shortlist'],
  ['2025', 'Certificate', 'Google AI Essentials · Coursera'],
  ['2024', 'Certificates', 'Programming in Java and Programming & DSA Using Python · NPTEL'],
]

export function Skills() {
  return <>
    <section id="skills">
      <div className="tag"><b>KSS-400</b> Skills</div>
      <h2>Engineering toolkit</h2>
      <dl className="toolkit panel">
        {skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}
      </dl>
    </section>
    <section id="log">
      <div className="tag"><b>KSS-500</b> Log</div>
      <h2>Milestones</h2>
      <ol className="log panel">
        {entries.map(([date,label,text]) => <li key={text}><time>{date}</time><strong>{label}</strong><span>{text}</span></li>)}
      </ol>
    </section>
  </>
}

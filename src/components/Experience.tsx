import { experience } from '../data/resume'

export function Experience() {
  return <section id="experience" className="wrap block split">
    <h2>Experience<span>.</span></h2>
    <div>
      {experience.map(item => <div key={item.org} className="job">
        <div className="row"><h3>{item.org}</h3><small>{item.dates}</small></div>
        <h4>{item.role}</h4>
        <p>{item.text}</p>
      </div>)}
      <div className="job">
        <div className="row"><h3>GITAM University</h3><small>2023 – 2027 expected</small></div>
        <h4>B.Tech · Computer Science and Engineering</h4>
        <p>9.69/10 CGPA · Top 10 in CSE by CGPA. My team made the university shortlist for Smart India Hackathon 2025.</p>
      </div>
    </div>
  </section>
}

import { experience } from '../data/resume'

export function Experience() {
  return <section id="experience">
    <div className="tag"><b>KSS-200</b> Experience</div>
    <h2>Work & leadership</h2>
    <div className="panel jobs">
      {experience.map(job => <article key={job.org}>
        <div className="jobmeta">
          <strong>{job.type}</strong>
          <span>{job.dates}</span>
        </div>
        <div>
          <h3>{job.role}</h3>
          <strong>{job.org}</strong>
          <p>{job.text}</p>
          <small>{job.focus}</small>
        </div>
      </article>)}
    </div>
  </section>
}

import { useState } from 'react'
import { profile, projects, type Project } from '../data/resume'
import { GithubIcon } from './icons'

const categories = ['All', ...new Set(projects.map(p => p.category))]

function Detail({project}: {project: Project}) {
  const [choice, setChoice] = useState(0)
  const url = profile.github+'/'+project.repo
  return <div className="detail" id={project.id}>
    <div>
      <p>{project.summary}</p>
      {project.question && <>
        <h3>{project.question}</h3>
        <p>{project.decision}</p>
        <p><strong>Trade-off. </strong>{project.tradeoff}</p>
      </>}
      <small>{project.tech.join(' · ')}</small>
      <div className="links">
        <a href={url} target="_blank" rel="noreferrer"><GithubIcon/>GitHub</a>
        {project.source && <a href={url+'/blob/'+project.source} target="_blank" rel="noreferrer">View implementation</a>}
      </div>
    </div>
    {project.scenarios && <div className="example">
      <h4>{project.example}</h4>
      <div className="choices">
        {project.scenarios.map(([label],index) => <button key={label} aria-pressed={choice===index} onClick={() => setChoice(index)}>{label}</button>)}
      </div>
      <p aria-live="polite">{project.scenarios[choice][1]}</p>
    </div>}
  </div>
}

export function Projects() {
  const [filter,setFilter] = useState('All')
  const [expanded,setExpanded] = useState('')
  const matching = (category:string) => projects.filter(p => category==='All' || category===p.category)
  return <section id="projects">
    <div className="tag"><b>KSS-300</b> Projects</div>
    <h2>Project index</h2>
    <div className="filters" role="group" aria-label="Filter projects">
      {categories.map(cat => <button key={cat} aria-pressed={filter===cat}
        onClick={() => {setFilter(cat);setExpanded('')}}>{cat} ({matching(cat).length})</button>)}
    </div>
    <div className="panel index">
      <div className="cols" aria-hidden="true"><span>Tag</span><span>Project</span><span>Discipline</span><span>Stack</span></div>
      {matching(filter).map(project => {
        const open = expanded === project.id
        return <article key={project.id}>
          <button className="cols" aria-expanded={open} aria-controls={open ? project.id : undefined}
            onClick={() => setExpanded(open ? '' : project.id)}>
            <b>{project.tag}</b>
            <span>{project.name}<small>{project.subtitle}</small></span>
            <span>{project.category}</span>
            <span>{project.tech.slice(0,2).join(' · ')}</span>
            <i aria-hidden="true">{open ? '−' : '+'}</i>
          </button>
          {open && <Detail project={project}/>}
        </article>
      })}
    </div>
    <a className="more" href={profile.github+'?tab=repositories'} target="_blank" rel="noreferrer">All repositories on GitHub</a>
  </section>
}

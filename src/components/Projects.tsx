import { useEffect, useRef, useState } from 'react'
import { profile, projects, type Project } from '../data/resume'
import { CloseIcon, GithubIcon } from './icons'

function ProjectDetail({ project, dismiss }: {project: Project, dismiss: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [choice, setChoice] = useState(0)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  const url = profile.github + '/' + project.repo
  return <dialog ref={dialog} aria-labelledby="project-title" onCancel={dismiss}
    onClick={e => { if (e.target === dialog.current) dismiss() }}>
    <div className="detail">
      <div className="row">
        <h2 id="project-title">{project.name}</h2>
        <button className="close" aria-label="Close project" onClick={dismiss}><CloseIcon/></button>
      </div>
      <h3>{project.question}</h3>
      <p>{project.decision}</p>
      <div className="example">
        <h4>{project.example}</h4>
        <div className="choices">
          {project.scenarios.map(([label], index) =>
            <button key={label} aria-pressed={choice === index} onClick={() => setChoice(index)}>{label}</button>)}
        </div>
        <p aria-live="polite">{project.scenarios[choice][1]}</p>
      </div>
      <h3>Engineering trade-off</h3>
      <p>{project.tradeoff}</p>
      <div className="actions">
        <a className="button primary" target="_blank" rel="noreferrer" href={url+'/blob/'+project.source}>View implementation</a>
        <a className="button" target="_blank" rel="noreferrer" href={url}><GithubIcon/>Repository</a>
      </div>
    </div>
  </dialog>
}

export function Projects() {
  const [selected, select] = useState<Project>()
  return <section className="wrap block" id="projects">
    <div className="row">
      <h2>Selected projects<span>.</span></h2>
      <a href={profile.github+'?tab=repositories'} target="_blank" rel="noreferrer" className="all"><GithubIcon/>All repositories</a>
    </div>
    <div className="grid">
      {projects.map(project => <article key={project.id}>
        <img loading="lazy" width="880" height="374" src={'/'+project.id+'.webp'} alt=""/>
        <div className="card">
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <ul>{project.tech.map(t => <li key={t}>{t}</li>)}</ul>
          <div className="row">
            <button className="read" onClick={() => select(project)} aria-label={'Explore '+project.name}>Explore project</button>
            <a target="_blank" rel="noreferrer" href={profile.github+'/'+project.repo} aria-label={project.name+' source on GitHub'}><GithubIcon/>Code</a>
          </div>
        </div>
      </article>)}
    </div>
    {selected && <ProjectDetail project={selected} dismiss={() => select(undefined)}/>}
  </section>
}

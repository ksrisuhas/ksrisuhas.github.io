import { useEffect, useState } from 'react'
import { profile } from '../data/resume'
import { GithubIcon, LinkedinIcon, MailIcon } from './icons'

function Computer({ replay }: { replay: () => void }) {
  return <div className="computer">
    <img src="/computer.webp" width="1140" height="958" fetchPriority="high" alt="Retro desktop computer with a blue keyboard"/>
    <a className="screen" href="#terminal" aria-label="Open contact terminal" title="Open contact terminal">
      <svg className="face" viewBox="0 0 132 80" aria-hidden="true" fill="currentColor">
        <g className="eyes">
          <path d="M27 10h14v26H27zM91 10h14v26H91z"/>
        </g>
        <path d="M37 47h8v8h8v7h26v-7h8v-8h8v11h-8v7h-8v5H53v-5h-8v-7h-8z"/>
        <path opacity=".6" d="M10 41h5v7h-5zM19 41h5v7h-5zM108 41h5v7h-5zM117 41h5v7h-5z"/>
      </svg>
      <span>&gt; contact.sh<i/></span>
    </a>
    <button className="restart" aria-label="Replay startup animation" title="Replay startup animation" onClick={replay}/>
  </div>
}

function Instruments({total}: {total:number}) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 6500)
    return () => clearTimeout(timer)
  }, [armed])
  return <div className="instruments panel" role="group" aria-label="Instrument panel">
    <i className="screws" aria-hidden="true"/>
    <a className="meter" href={profile.leetcode} target="_blank" rel="noreferrer" aria-label={total+' LeetCode problems solved'}>
      <div><span className="digits" key={total}>{String(total).split('').map((n,i) => <b key={i}>{n}</b>)}</span></div>LeetCode solved
    </a>
    <a className="meter" href="#profile" aria-label="View academic profile">
      <div><span className="lcd">9.69<small>/10</small></span></div>CGPA
    </a>
    <a className="meter" href="#projects" aria-label="Scroll to projects">
      <div><svg className="gauge" viewBox="0 0 76 46" fill="none" aria-hidden="true">
        <path d="M6 39a32 32 0 0 1 64 0" stroke="#9b9789" strokeWidth="4"/>
        <path d="M6 39a32 32 0 0 1 17-28" stroke="#319369" strokeWidth="4"/>
        <path d="M53 11a32 32 0 0 1 17 28" stroke="#2555ee" strokeWidth="4"/>
        <path d="M11 39a27 27 0 0 1 54 0" stroke="currentColor" strokeWidth="4" strokeDasharray="1.2 6.4"/>
        <path className="needle" d="M35 39 38 9 41 39Z" fill="currentColor"/><circle cx="38" cy="39" r="4" fill="currentColor"/>
      </svg></div>Scroll
    </a>
    <button className="meter hire" aria-label={armed ? 'Contact Suhas' : 'Lift contact cover'} aria-pressed={armed}
      onClick={() => { if (armed) window.location.hash = 'contact'; setArmed(!armed) }}>
      <div><span className="housing"><i/><b>Lift</b></span></div>{armed ? 'Contact' : 'Hire me'}
    </button>
  </div>
}

export function Hero({total,replay}: {total:number,replay:()=>void}) {
  return <section id="home" aria-label="Introduction">
    <div className="workspace">
      <div className="identity">
        <div className="meta"><strong>Open to work</strong><span>{profile.location}</span></div>
        <h1 aria-label={profile.name}>Kotha Sri <span>Suhas<span className="period">.</span></span></h1>
      </div>
      <Computer replay={replay}/>
      <div className="intro">
        <p>Software engineer focused on <em>backend systems</em> and <em>applied AI</em>. I’ve built a search assistant for Unity developers and a real-time incident tracker for hotel teams.</p>
        <div className="links">
          <a className="key" href="#projects">View projects</a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon/></a>
          <a href={'mailto:'+profile.email} aria-label="Email Suhas"><MailIcon/></a>
        </div>
      </div>
    </div>
    <Instruments total={total}/>
  </section>
}

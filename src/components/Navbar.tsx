import { useEffect, useState } from 'react'
import { profile, sections } from '../data/resume'
import { CloseIcon, DownloadIcon, MenuIcon } from './icons'

export function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('theme',dark ? 'dark' : 'light') } catch { /* optional storage */ }
  },[dark])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(distance, 1)))
      document.documentElement.style.setProperty('--progress', String(progress))
      const current = sections.findLast(name =>
        (document.getElementById(name.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 145)
      setActive(progress >= .999 ? 'Contact' : current ?? '')
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    update()
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])
  return <header onKeyDown={e => {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('toggle')?.focus()
    }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
  onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
    <a className="brand" href="#home" aria-label="Suhas, home"><b>KSS<span>.</span></b></a>
    <button id="toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation"
      aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <CloseIcon/> : <MenuIcon/>}</button>
    <nav id="navigation" className={open ? 'open' : ''} aria-label="Sections">
      {sections.map((name) => <a key={name} href={'#'+name.toLowerCase()}
        aria-current={active === name ? 'location' : undefined}>{name}</a>)}
    </nav>
    <button className="theme" role="switch" aria-checked={dark} aria-label="Night mode" title={dark ? 'Switch to day mode' : 'Switch to night mode'} onClick={() => setDark(!dark)}>
      <span className="rocker"><i/>{dark ? 'Ngt' : 'Day'}</span>
    </button>
    <a className="resume" href={profile.resumeFile} target="_blank" rel="noreferrer">Resume <DownloadIcon/></a>
  </header>
}

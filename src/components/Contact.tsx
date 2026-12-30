import { useState } from 'react'
import { profile, sections } from '../data/resume'

const commands: Record<string,string> = {
  help: 'Try whoami, projects, skills, email, github, linkedin, leetcode, resume or clear.',
  whoami: 'Kotha Sri Suhas · Software engineer · GITAM CSE 2027',
  email: profile.email,
  github: profile.github,
  linkedin: profile.linkedin,
  leetcode: profile.leetcode,
  resume: profile.resumeFile,
}
for (const name of sections) commands[name.toLowerCase()] = '#'+name.toLowerCase()

function Terminal() {
  const [history,setHistory] = useState<string[]>(['help'])
  function run(raw:string) {
    const command=raw.trim().toLowerCase()
    if (!command) return
    setHistory(previous => command==='clear' ? [] : [...previous.slice(-2),command])
  }
  return <div className="terminal panel" id="terminal">
    <div className="terminalbar">suhas@portfolio ~ <span>contact.sh</span></div>
    <div className="output" aria-live="polite">
      {history.map((cmd,i) => {
        const value=Object.hasOwn(commands,cmd) ? commands[cmd] : undefined
        const link=cmd==='email' ? 'mailto:'+value : value
        return <div key={i}>
          <strong>$ {cmd}</strong>
          <div>{!value ? 'Unknown command. Type help for options.' :
            cmd==='help' || cmd==='whoami' ? value :
            <a href={link}>{value.startsWith('#') ? 'Go to '+cmd : value}</a>}</div>
        </div>
      })}
    </div>
    <form onSubmit={e => {
      e.preventDefault()
      const input=e.currentTarget.elements.namedItem('command') as HTMLInputElement
      run(input.value)
      input.value=''
    }}>
      <label htmlFor="command">$</label>
      <input id="command" name="command" aria-label="Terminal command" autoComplete="off" spellCheck={false} maxLength={64} placeholder="Type a command"/>
      <button>Run</button>
    </form>
  </div>
}

export function Contact() {
  const [copyLabel,setLabel] = useState('Copy')
  return <section id="contact">
    <div className="tag"><b>KSS-600</b> Contact</div>
    <h2>Get in touch</h2>
    <p>I’m open to software engineering internships and 2027 graduate roles.</p>
    <div className="contact-grid">
      <div className="panel addresses">
        <div><a href={'mailto:'+profile.email}><b>Email</b>{profile.email}</a>
          <button onClick={async () => {
            try { await navigator.clipboard.writeText(profile.email);setLabel('Copied') }
            catch { setLabel('Select email') }
          }} onBlur={() => setLabel('Copy')} aria-live="polite">{copyLabel}</button>
        </div>
        <a href={profile.github}><b>GitHub</b>ksrisuhas</a>
        <a href={profile.linkedin}><b>LinkedIn</b>suhas-kotha</a>
        <a href={profile.leetcode}><b>LeetCode</b>GV2023000519</a>
      </div>
      <Terminal/>
    </div>
  </section>
}

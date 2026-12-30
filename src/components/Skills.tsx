import { skills, profile } from '../data/resume'

export function Skills() {
  return <section className="wrap block split" id="skills">
    <h2>Skills<span>.</span></h2>
    <div>
      {skills.map(([name, list]) => <div key={name} className="skill"><h4>{name}</h4><p>{list}</p></div>)}
      <p className="more">More backend work · <a href={profile.github+'/payment-api'} target="_blank" rel="noreferrer">Payment API in Java, Spring Boot and MySQL</a></p>
    </div>
  </section>
}

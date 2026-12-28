import Photo from '@/components/Photo';
import { areas, credentials, person, roles, skills } from '@/content/site';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{person.name}</h1>
            <p className="headline">{person.headline}</p>
            <p className="lead">{person.intro}</p>
            <p className="actions">
              <a className="button" href="#experience">View experience</a>
              <a rel="me" href={person.linkedin}>LinkedIn profile</a>
            </p>
          </div>
          <Photo />
        </div>
      </section>

      <section className="wrap areas" aria-label="Areas of work">
        {areas.map((a) => (
          <div key={a.title}>
            <h2>{a.title}</h2>
            <p>{a.text}</p>
          </div>
        ))}
      </section>

      <section className="wrap split" id="experience">
        <h2>Experience</h2>
        <ol className="roles">
          {roles.map((r) => (
            <li key={r.org}>
              <h3>{r.title}</h3>
              <p className="org">{r.org}{r.place && `, ${r.place}`}</p>
              {r.dates && <p className="quiet">{r.dates}</p>}
              <p className="summary">{r.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="band">
        <section className="wrap split" id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                {s.items.map((i) => <dd key={i}>{i}</dd>)}
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="wrap split">
        <h2>Education and certification</h2>
        <ul className="credentials">
          {credentials.map((c) => (
            <li key={c.title}><h3>{c.title}</h3><p className="quiet">{c.detail}</p></li>
          ))}
        </ul>
      </section>
    </>
  );
}

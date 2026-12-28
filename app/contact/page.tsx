import type { Metadata } from 'next';
import { person } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: `How to reach ${person.name}.` };

export default function Contact() {
  return (
    <section className="wrap page">
      <h1>Contact</h1>
      <p className="lead">Email is the best way to reach me.</p>
      <p className="email"><a href={`mailto:${person.email}`}>{person.email}</a></p>
      <p>You can also find me on <a href={person.linkedin}>LinkedIn</a> and <a href={person.github}>GitHub</a>.</p>
    </section>
  );
}

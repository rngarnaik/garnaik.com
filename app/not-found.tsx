import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap page">
      <h1>This page isn’t here</h1>
      <p className="lead">The address may be mistyped, or the page may have moved. <Link href="/">Go to the home page</Link></p>
    </section>
  );
}

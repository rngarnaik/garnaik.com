import type { Metadata } from 'next';
import { sections } from '@/content/site';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sections.map((s) => ({ section: s.slug }));

const find = async (params: Props['params']) => {
  const { section } = await params;
  return sections.find((s) => s.slug === section)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  // Search engines skip these pages until they have real content.
  return { title: s.title, description: s.text, robots: { index: false } };
}

export default async function Placeholder({ params }: Props) {
  const s = await find(params);
  return (
    <section className="wrap page">
      <h1>{s.title}</h1>
      <p className="lead">{s.text}</p>
      <p className="quiet">Nothing has been added yet.</p>
    </section>
  );
}

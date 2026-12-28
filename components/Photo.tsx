import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { person } from '@/content/site';

// Put your picture at public/photo.jpg (or .png, .webp). Until then, your initials show.
const file = ['photo.jpg', 'photo.jpeg', 'photo.png', 'photo.webp'].find((f) =>
  existsSync(join(process.cwd(), 'public', f)),
);

export default function Photo() {
  if (!file) return <div className="photo initials" aria-hidden="true">RG</div>;
  return <img className="photo" src={`/${file}`} alt={person.name} width={600} height={720} />;
}

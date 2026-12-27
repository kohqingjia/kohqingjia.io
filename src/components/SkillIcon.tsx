// Official Simple Icons, self-hosted individually; no icon-library runtime.
const available = new Set([
  'claude',
  'openrouter',
  'python',
  'typescript',
  'javascript',
  'php',
  'html5',
  'css',
  'nextdotjs',
  'react',
  'payloadcms',
  'fastapi',
  'streamlit',
  'vuedotjs',
  'tailwindcss',
  'bootstrap',
  'postgresql',
  'supabase',
  'mysql',
  'docker',
  'githubactions',
  'vercel',
  'apachesuperset',
  'github',
  'linear',
  'figma',
]);
/** Real brand logo only. Skills without one render as plain text (no fake monograms). */
export default function SkillIcon({ icon }: { icon?: string }) {
  if (!icon || !available.has(icon)) return null;
  const maskImage = `url(/icons/${icon}.svg)`;
  return <span className="skill-icon" aria-hidden="true" style={{ maskImage, WebkitMaskImage: maskImage }} />;
}

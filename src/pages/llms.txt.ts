import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profile, experience, education, skills } from '../data/profile';
import { stripBold } from '../utils/inline';

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const job = experience[0];
  const core = skills.flatMap((g) => g.items.filter(([, l]) => l !== 'working').map(([n]) => n));

  const body = `# ${profile.name}

> ${profile.summary}

${profile.name} is a ${profile.title} (${profile.level}) at ${profile.employer} in ${profile.location}. ${stripBold(job.groups[0].points[0])}

- Email: ${profile.email}
- LinkedIn: ${profile.links.linkedin}
- GitHub: ${profile.links.github}
- Resume (PDF): ${url(profile.resume)}
- Open to: ${profile.openTo}

## Pages

- [About](${url('/about')}): background, how I work, education
- [Experience](${url('/experience')}): roles at ${experience.map((e) => e.company).join(' and ')}
- [Projects](${url('/projects')}): case studies with measured results
- [Skills](${url('/skills')}): tech stack grouped by area and depth of use
- [Contact](${url('/contact')})

## Experience

${experience
  .map(
    (e) =>
      `### ${e.company} — ${e.period}\n${e.roles.map((r) => `- ${r.title} (${r.period})`).join('\n')}\n${e.groups
        .flatMap((g) => g.points)
        .map((pt) => `- ${stripBold(pt)}`)
        .join('\n')}`,
  )
  .join('\n\n')}

## Projects

${projects.map((p) => `- [${p.data.title}](${url(`/projects/${p.id}`)}): ${p.data.summary}`).join('\n')}

## Skills

${core.join(', ')}

## Education

${education.degree}, ${education.school} (${education.university}), ${education.period}, ${education.grade}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

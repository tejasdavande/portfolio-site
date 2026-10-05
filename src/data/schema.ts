import { profile, education } from './profile';

export function personId(site: URL) {
  return new URL('/#person', site).href;
}

export function personSchema(site: URL) {
  return {
    '@type': 'Person',
    '@id': personId(site),
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: `${profile.title} (${profile.level})`,
    description: profile.summary,
    url: site.href,
    image: new URL('/og-image.png', site).href,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    worksFor: { '@type': 'Organization', name: profile.employer },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.school.replace(', Andheri', ''),
    },
    knowsAbout: profile.knowsAbout,
    knowsLanguage: profile.languages,
    sameAs: [profile.links.linkedin, profile.links.github],
  };
}

export function websiteSchema(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    url: site.href,
    name: `${profile.name} — ${profile.title}`,
    inLanguage: 'en',
    publisher: { '@id': personId(site) },
  };
}

export function breadcrumbSchema(site: URL, crumbs: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).href,
    })),
  };
}

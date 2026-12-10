export const SITE_TITLE = 'Jan Riis Sørensen';
export const SITE_DESCRIPTION =
  'TODO: Jan\'s site description — personal website with talks, projects and a blog.';

// Profile links. `null` means "not provided yet": the Contact page then shows a
// TODO placeholder instead of a link. Set the real URL here once Jan has chosen it.
export const LINKS: {
  github: string;
  linkedin: string | null;
  x: string | null;
} = {
  github: 'https://github.com/janriis',
  linkedin: null, // TODO: Jan's LinkedIn profile URL
  x: null, // TODO: Jan's X (Twitter) profile URL
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/talks/', label: 'Talks' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
] as const;

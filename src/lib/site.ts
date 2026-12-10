export const SITE_TITLE = 'Jan Riis Sørensen';
export const SITE_DESCRIPTION =
  'TODO: Jan\'s site description — personal website with talks, projects and a blog.';

// TODO: confirm the real profile URLs before publishing.
export const LINKS = {
  github: 'https://github.com/janriis',
  linkedin: 'https://www.linkedin.com/in/TODO-linkedin-handle/',
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/talks/', label: 'Talks' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
] as const;

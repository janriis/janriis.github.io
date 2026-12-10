export const SITE_TITLE = 'Jan Riis Sørensen';
export const SITE_DESCRIPTION =
  'TODO: Jan\'s site description — personal website with talks, projects and a blog.';

// Public profile links, used on the Contact page.
export const LINKS = {
  github: 'https://github.com/janriis',
  linkedin: 'https://www.linkedin.com/in/janriis/',
  x: 'https://x.com/JanRiisSrensen1', // @JanRiisSrensen1
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/talks/', label: 'Talks' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/posts/', label: 'Posts' },
  { href: '/contact/', label: 'Contact' },
] as const;

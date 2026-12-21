import { useLang } from '../LanguageContext'

const profiles = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/equaappsplitpaydone/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M4 1.5h16A2.5 2.5 0 0 1 22.5 4v16a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 20V4A2.5 2.5 0 0 1 4 1.5Zm2.2 3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM4.65 9.4v10h3.1v-10Zm5.1 0v10h3.1v-5c0-1.4.28-2.6 1.94-2.6 1.63 0 1.68 1.5 1.68 2.7v4.9h3.1V14c0-2.75-.6-4.85-3.8-4.85a3.3 3.3 0 0 0-3.05 1.68V9.4Z"
        />
      </svg>
    ),
  },
  {
    name: 'Instagram @use.equa',
    href: 'https://www.instagram.com/use.equa/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.6" />
        <circle cx="12" cy="12" r="4.65" />
        <circle cx="18" cy="6.1" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

export function SocialLinks() {
  const de = useLang().lang === 'de'
  return (
    <nav className="social-links" aria-label={de ? 'Soziale Netzwerke' : 'Social media'}>
      {profiles.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={de ? 'Equa auf ' + name : 'Equa on ' + name}
          title={name}
        >
          {icon}
        </a>
      ))}
    </nav>
  )
}

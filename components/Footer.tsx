import { DISCORD_INVITE } from '@/lib/fill'
import { FooterLight } from './FooterLight'

const columns = {
  Learn: [
    ['Blueprint', 'https://www.youtube.com/playlist?list=PL033hJEN0tRsgTDmsylZus4BONq8zeHjN'],
    ['All programs', '#programs'],
    ['Assessment', '#assessment'],
    ['Free lessons', '#youtube'],
  ],
  Community: [
    ['The Republic', '#republic'],
    ['Live sessions', '#webinars'],
    ['Member stories', '#students'],
    ['Membership', '#membership'],
  ],
  Resources: [
    ['Video replays', 'https://www.youtube.com/@tradingrepubliczft/streams'],
    ['Yield Tracker', '/yield-tracker/'],
    ['Partners', '#trusted-partners'],
    ['FAQ', '#faq'],
  ],
  About: [
    ['Our story', 'https://www.youtube.com/watch?v=NL3rdANP2vg'],
    ['Founder', 'https://georgeasibal.com/'],
    ['How it works', '#how'],
    ['Get help', DISCORD_INVITE],
  ],
}

const socials = [
  [
    'Discord',
    DISCORD_INVITE,
    'M20.3 4.4a16 16 0 0 0-4.1-1.3l-.6 1.3a16 16 0 0 0-7.2 0l-.6-1.3a16 16 0 0 0-4.1 1.3C1 8.5.2 12.5.6 16.5a17 17 0 0 0 5 2.6l1.1-1.8-1.6-.8.4-.3a12 12 0 0 0 13 0l.4.3-1.6.8 1.1 1.8a17 17 0 0 0 5-2.6c.4-4-.4-8-3.1-12.1ZM8 14.5a1.95 2.3 0 1 1 0-4.6 1.95 2.3 0 1 1 0 4.6Zm8 0a1.95 2.3 0 1 1 0-4.6 1.95 2.3 0 1 1 0 4.6Z',
  ],
  [
    'YouTube',
    'https://www.youtube.com/@tradingrepubliczft',
    'M23.4 6.4a3 3 0 0 0-2.1-2.1C19.5 3.8 12 3.8 12 3.8s-7.5 0-9.3.5A3 3 0 0 0 .6 6.4C.1 8.2.1 12 .1 12s0 3.8.5 5.6a3 3 0 0 0 2.1 2.1c1.8.5 9.3.5 9.3.5s7.5 0 9.3-.5a3 3 0 0 0 2.1-2.1c.5-1.8.5-5.6.5-5.6s0-3.8-.5-5.6ZM9.6 15.5v-7l6.3 3.5Z',
  ],
  [
    'Facebook',
    'https://www.facebook.com/thetradingrepublic',
    'M24 12A12 12 0 1 0 10.1 23.85v-8.39H7.08V12h3.02V9.36c0-3 1.79-4.66 4.54-4.66 1.3 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.33l-.53 3.46h-2.8v8.39A12 12 0 0 0 24 12Z',
  ],
]

export function Footer() {
  return (
    <footer id="links" className="portal">
      <div className="portal-grid">
        <div className="signature">
          <a href="#home" className="lockup">
            <img src="/tr-logo.png" width="48" height="48" alt="" />
            Trading Republic
          </a>
          <p>Magic internet money.</p>
          <div className="socials">
            {socials.map(([label, href, path]) => (
              <a key={label} href={href} target="_blank" rel="noopener">
                <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" fillRule="evenodd" d={path} />
                </svg>
                {label}
              </a>
            ))}
          </div>
        </div>
        {Object.entries(columns).map(([title, links]) => (
          <div className="portal-col" key={title}>
            <h3>{title}</h3>
            {links.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="portal-note">
        <span>© {new Date().getFullYear()} Trading Republic by ZFT</span>
        <span>Education only. Trading involves risk.</span>
        <span>
          Created by <a href="https://zeefreaks.io">zeefreaks</a> &amp;{' '}
          <a href="https://x.com/jayowtrades">jayowtrades</a>
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
      <FooterLight />
    </footer>
  )
}

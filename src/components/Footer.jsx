import { Link } from 'react-router-dom'

const platform = [
  { label: 'Vocational Test', to: '/test' },
  { label: 'University Search', to: '/carreras' },
  { label: 'Comunidad', to: '/carreras' },
  { label: 'Career Insights' },
]
const company  = ['About Us', 'Contact', 'Partners', 'Careers']
const support  = ['Help Center', 'Privacy Policy', 'Terms of Service', 'Cookie Policy']

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">

      {/* Main grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <span className="text-primary font-black text-base tracking-[0.18em] uppercase block mb-4 select-none">
              Future Map
            </span>
            <p className="text-muted text-sm leading-relaxed">
              Empowering the next generation of professionals through scientific guidance
              and data-driven insights.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-primary font-bold text-xs uppercase tracking-widest mb-5">Platform</h4>
            <ul className="space-y-3">
              {platform.map(item => (
                <li key={item.label}>
                  {item.to ? (
                    <Link to={item.to} className="text-muted text-sm hover:text-primary transition-colors duration-150">
                      {item.label}
                    </Link>
                  ) : (
                    <a href="#" className="text-muted text-sm hover:text-primary transition-colors duration-150">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-primary font-bold text-xs uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-3">
              {company.map(item => (
                <li key={item}>
                  <a href="#" className="text-muted text-sm hover:text-primary transition-colors duration-150">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-primary font-bold text-xs uppercase tracking-widest mb-5">Support</h4>
            <ul className="space-y-3">
              {support.map(item => (
                <li key={item}>
                  <a href="#" className="text-muted text-sm hover:text-primary transition-colors duration-150">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-sm">
            © 2024 Future Map Vocational Guidance. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {/* Globe */}
            <button className="text-muted hover:text-primary transition-colors duration-150" aria-label="Language">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </button>
            {/* X / Twitter */}
            <button className="text-muted hover:text-primary transition-colors duration-150" aria-label="X (Twitter)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </button>
            {/* Email */}
            <button className="text-muted hover:text-primary transition-colors duration-150" aria-label="Email">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

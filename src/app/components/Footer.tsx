import { FlaskConical, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer 
      id="contact"
      className="border-t scroll-mt-20"
      style={{ 
        background: 'var(--navy)',
        borderTopColor: 'rgba(27,170,191,0.2)'
      }}
    >
      <div className="max-w-[1160px] mx-auto px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center border"
                style={{ 
                  background: 'rgba(15,138,157,0.1)',
                  borderColor: 'rgba(27,170,191,0.3)'
                }}
              >
                <FlaskConical className="w-6 h-6" style={{ color: 'var(--teal-light)' }} />
              </div>
              <div 
                className="font-['Outfit'] font-bold text-lg"
                style={{ color: 'var(--white)' }}
              >
                ATX Research
              </div>
            </div>
            <p 
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
              Premium U.S.-sourced research peptides with independent third-party testing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 
              className="font-['Outfit'] font-bold mb-4"
              style={{ color: 'var(--white)' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Products', 'Lab Reports', 'About Us', 'FAQ'].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={idx === 0 ? '#products' : idx === 1 ? '#quality' : '#'} 
                    className="text-sm transition-colors no-underline"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--teal-light)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 
              className="font-['Outfit'] font-bold mb-4"
              style={{ color: 'var(--white)' }}
            >
              Legal
            </h3>
            <ul className="space-y-2">
              {['Terms of Service', 'Privacy Policy', 'Shipping Policy', 'Refund Policy'].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href="#" 
                    className="text-sm transition-colors no-underline"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--teal-light)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 
              className="font-['Outfit'] font-bold mb-4"
              style={{ color: 'var(--white)' }}
            >
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--teal-light)' }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Austin, Texas, USA
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--teal-light)' }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  1-800-555-0123
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--teal-light)' }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  info@atxpeptides.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div 
          className="pt-8 border-t"
          style={{ borderTopColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p 
              className="text-sm text-center md:text-left"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              © {new Date().getFullYear()} ATX Research Peptides. All rights reserved.
            </p>
            <p 
              className="text-sm text-center md:text-right"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              For Research Use Only. Not for Human Consumption.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

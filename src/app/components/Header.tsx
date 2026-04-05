import { Phone } from 'lucide-react';
import logo from '../../../Public/Final.logo.ATX.jpg';

export function Header() {
  const navLinks = [
    { href: '#', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#products', label: 'Products' },
    { href: '#contact', label: 'Contact Us' },
  ];

  return (
    <header className="sticky top-0 z-[100] shadow-[0_2px_20px_rgba(0,0,0,0.3)]" style={{ background: 'var(--navy)' }}>
      <div className="py-[0.7rem] px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline">
          <img src={logo} alt="ATX Research Peptides" className="h-[40px] w-auto object-contain" />
        </a>

        <div className="flex items-center gap-8">
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-['Outfit'] text-sm font-semibold no-underline transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.65)' }}
                onMouseOver={(e) => e.currentTarget.style.color = 'var(--teal-light)'}
                onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <a
              href="tel:1-800-555-0123"
              className="hidden lg:flex items-center gap-2 font-['Outfit'] text-[0.78rem] font-semibold no-underline transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.65)' }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--teal-light)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
            >
              <Phone className="w-4 h-4" />
              1-800-555-0123
            </a>
            <a
              href="#products"
              className="font-['Outfit'] text-[0.72rem] font-bold uppercase tracking-[0.08em] py-2 px-5 rounded no-underline whitespace-nowrap transition-colors duration-200"
              style={{ background: 'var(--teal)', color: 'var(--white)' }}
              onMouseOver={(e) => e.currentTarget.style.background = 'var(--teal-light)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'var(--teal)'}
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

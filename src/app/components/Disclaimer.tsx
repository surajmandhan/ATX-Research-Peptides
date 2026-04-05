import { AlertTriangle } from 'lucide-react';

export function Disclaimer() {
  return (
    <section 
      className="py-16 px-8 border-t-4"
      style={{ 
        background: 'linear-gradient(to right, rgba(245, 158, 11, 0.08), rgba(249, 115, 22, 0.08))',
        borderTopColor: 'rgb(245, 158, 11)'
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div 
          className="rounded-2xl shadow-xl p-12 border-2"
          style={{ 
            background: 'var(--white)',
            borderColor: 'rgba(245, 158, 11, 0.3)'
          }}
        >
          <div className="flex items-start gap-4 mb-6">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgb(245, 158, 11)' }}
            >
              <AlertTriangle className="w-6 h-6" style={{ color: 'var(--white)' }} />
            </div>
            <div>
              <h2 
                className="font-['Outfit'] text-3xl font-bold mb-2"
                style={{ color: 'var(--dark-text)' }}
              >
                Important Disclaimer
              </h2>
              <div 
                className="w-16 h-1 rounded"
                style={{ background: 'rgb(245, 158, 11)' }}
              />
            </div>
          </div>

          <div 
            className="space-y-4"
            style={{ color: 'var(--body-text)' }}
          >
            <p className="text-lg leading-relaxed">
              <strong style={{ color: 'var(--dark-text)' }}>
                All products sold by ATX Research Peptides are intended strictly for laboratory and research purposes only.
              </strong>
            </p>

            <div 
              className="p-4 rounded border-l-4"
              style={{ 
                background: 'rgba(245, 158, 11, 0.08)',
                borderColor: 'rgb(245, 158, 11)'
              }}
            >
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    <strong>Not for human consumption.</strong> These products are designed exclusively for in vitro research.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    <strong>Not intended to diagnose, treat, cure, or prevent any disease.</strong> No medical claims are made.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    <strong>For qualified researchers only.</strong> Purchase indicates agreement to use products for research purposes only.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    <strong>Compliance required.</strong> Buyers are responsible for compliance with all applicable federal, state, and local regulations.
                  </span>
                </li>
              </ul>
            </div>

            <p 
              className="text-sm italic pt-4"
              style={{ color: 'var(--mid-gray)' }}
            >
              By purchasing from ATX Research Peptides, you acknowledge that you have read and understood this disclaimer 
              and agree to use all products in accordance with applicable laws and regulations governing research materials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

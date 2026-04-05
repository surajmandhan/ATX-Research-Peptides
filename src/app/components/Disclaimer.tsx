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
                IMPORTANT LEGAL NOTICE – RESEARCH USE ONLY – NOT FOR HUMAN USE
              </strong>
            </p>

            <div 
              className="p-6 rounded border-l-4"
              style={{ 
                background: 'rgba(245, 158, 11, 0.08)',
                borderColor: 'rgb(245, 158, 11)'
              }}
            >
              <p className="text-base leading-relaxed mb-4">
                All compounds sold by ATX Research are intended <strong style={{ color: 'var(--dark-text)' }}>SOLELY for laboratory, scientific, and in-vitro research purposes</strong> by qualified professionals.
              </p>
              
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    These products are <strong>NOT drugs, medications, supplements, nutraceuticals, or food products.</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    They have <strong>NOT been evaluated or approved by the FDA.</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    <strong>NOT intended for use in humans or animals.</strong> Must NOT be used for self-administration.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold mt-0.5" style={{ color: 'rgb(245, 158, 11)' }}>•</span>
                  <span>
                    By purchasing you confirm you are a qualified researcher operating in full compliance with all applicable laws. ATX Research assumes no liability for misuse.
                  </span>
                </li>
              </ul>

              <p className="mt-4 font-bold text-sm" style={{ color: 'rgb(245, 158, 11)' }}>
                KEEP OUT OF REACH OF CHILDREN.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

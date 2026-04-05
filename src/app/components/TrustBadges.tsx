export function TrustBadges() {
  const badges = [
    '✓ U.S. Sourced',
    '✓ 99%+ Purity Guaranteed',
    '✓ Third-Party Lab Tested',
    '✓ Secure Checkout',
    '✓ Fast Shipping'
  ];

  return (
    <section 
      className="py-6 px-8"
      style={{ 
        background: 'var(--cream)',
        borderBottom: '2px solid rgba(61,122,138,0.2)'
      }}
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="flex items-center justify-center gap-12 flex-wrap">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3">
              {idx > 0 && (
                <div 
                  className="hidden md:block w-px h-5"
                  style={{ background: 'rgba(61,122,138,0.25)' }}
                />
              )}
              <div className="flex items-center gap-2">
                <span 
                  className="text-base"
                  style={{ color: 'var(--teal)' }}
                >
                  ✓
                </span>
                <span 
                  className="font-['Outfit'] text-[0.78rem] font-semibold"
                  style={{ color: 'var(--navy)' }}
                >
                  {badge.replace('✓ ', '')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

export function Hero() {
  return (
    <section 
      className="relative overflow-hidden px-8 py-20 min-h-[92vh] flex items-center"
      style={{ 
        background: 'linear-gradient(155deg, var(--navy) 0%, #112233 45%, #0e2a3a 100%)'
      }}
    >
      {/* Geometric accent circles */}
      <div 
        className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(78,195,212,0.14) 0%, transparent 65%)'
        }}
      />
      <div 
        className="absolute bottom-[-15%] left-[-8%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,249,212,0.06) 0%, transparent 60%)'
        }}
      />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(78,195,212,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(78,195,212,0.05) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 75% 30%, black 0%, transparent 70%)'
        }}
      />

      <div className="max-w-[1280px] mx-auto w-full grid lg:grid-cols-[1fr_540px] gap-16 items-center relative z-[2]">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 rounded-[30px] px-[1.1rem] py-[0.35rem] mb-6"
            style={{
              background: 'rgba(15,138,157,0.15)',
              border: '1px solid rgba(27,170,191,0.3)'
            }}
          >
            <div 
              className="w-[6px] h-[6px] rounded-full animate-pulse"
              style={{ background: 'var(--teal-light)' }}
            />
            <span 
              className="font-['Outfit'] text-[0.64rem] font-bold uppercase tracking-[0.12em]"
              style={{ color: 'var(--teal-light)' }}
            >
              Austin, Texas Based · U.S. Sourced · Independently Tested
            </span>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-['Outfit'] font-extrabold leading-[1.05] mb-6 tracking-[-0.03em]"
            style={{ 
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              color: 'var(--white)'
            }}
          >
            Premium U.S.-Sourced{' '}
            <em className="not-italic relative" style={{ color: 'var(--teal-light)' }}>
              Research Peptides
              <span 
                className="absolute bottom-1 left-0 right-0 h-[3px] rounded opacity-60"
                style={{ background: 'var(--cream)' }}
              />
            </em>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="text-base leading-[1.75] mb-8 font-light max-w-[520px]"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            ATX Research Peptides provides high-quality, U.S.-sourced research peptides that are independently tested by accredited laboratories for identity and purity.
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-col gap-[0.65rem] mb-10"
          >
            {[
              '✓ 99%+ Purity',
              '✓ Third-Party Tested',
              '✓ Fast U.S. Shipping',
              '✓ Research Use Only'
            ].map((text, idx) => (
              null
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex gap-4 flex-wrap mb-10"
          >
            <a 
              href="#products"
              className="font-['Outfit'] text-[0.8rem] font-bold uppercase tracking-[0.08em] py-[0.9rem] px-8 rounded inline-flex items-center gap-2 no-underline transition-all duration-200"
              style={{ 
                background: 'var(--teal)', 
                color: 'var(--white)',
                border: '2px solid var(--teal)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--teal-light)';
                e.currentTarget.style.borderColor = 'var(--teal-light)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(15,138,157,0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'var(--teal)';
                e.currentTarget.style.borderColor = 'var(--teal)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Browse Products
            </a>
            <a 
              href="#quality"
              className="font-['Outfit'] text-[0.8rem] font-semibold uppercase tracking-[0.06em] py-[0.9rem] px-8 rounded no-underline transition-all duration-200"
              style={{ 
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'rgba(255,255,255,0.65)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--teal-light)';
                e.currentTarget.style.color = 'var(--teal-light)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.65)';
              }}
            >
              View Lab Reports
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="flex gap-8 pt-8 flex-wrap"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {[
              { val: '99%+', label: 'Purity Standards' },
              { val: '100%', label: 'U.S. Sourced' },
              { val: '3rd Party', label: 'Lab Tested' }
            ].map((item, idx) => (
              <div key={idx}>
                <div 
                  className="font-['Outfit'] text-[1.9rem] font-extrabold leading-none mb-1"
                  style={{ color: 'var(--teal-light)' }}
                >
                  {item.val}
                </div>
                <div 
                  className="text-[0.7rem] leading-[1.45]"
                  style={{ color: 'rgba(255,255,255,0.33)' }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="hidden lg:block relative rounded-xl overflow-hidden"
          style={{ 
            border: '1px solid rgba(27,170,191,0.2)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
          }}
        >
          <img 
            src="/banner-image.jpg"
            alt="Laboratory Research"
            className="w-full h-[600px] object-cover"
          />
          <div 
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, var(--navy) 0%, transparent 50%)' }}
          />
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { FlaskConical, ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section 
      className="py-24 px-8 relative overflow-hidden"
      style={{ 
        background: 'linear-gradient(155deg, var(--navy) 0%, #112233 45%, #0e2a3a 100%)'
      }}
    >
      {/* Background elements */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(78,195,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(78,195,212,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'rgba(78,195,212,0.1)' }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          

          {/* Heading */}
          <h2 
            className="font-['Outfit'] font-bold leading-tight mb-6"
            style={{ 
              fontSize: 'clamp(2rem, 3vw, 3.2rem)',
              color: 'var(--white)'
            }}
          >
            Start Your Research <span style={{ color: 'var(--teal-light)' }}>Today</span>
          </h2>

          {/* Description */}
          <p 
            className="text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Explore our premium peptide collection and experience trusted quality, reliability, and transparency.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#products"
              className="group font-['Outfit'] text-[0.8rem] font-bold uppercase tracking-[0.08em] px-10 py-5 rounded-lg transition-all duration-200 flex items-center gap-3 no-underline"
              style={{ 
                background: 'var(--teal)', 
                color: 'var(--white)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--teal-light)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(15,138,157,0.5)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'var(--teal)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Browse Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#quality"
              className="font-['Outfit'] text-[0.8rem] font-semibold uppercase tracking-[0.08em] px-10 py-5 rounded-lg transition-all duration-200 no-underline border-2"
              style={{ 
                background: 'transparent',
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'var(--white)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--teal-light)';
                e.currentTarget.style.color = 'var(--teal-light)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                e.currentTarget.style.color = 'var(--white)';
              }}
            >
              View Lab Reports
            </a>
          </div>

          {/* Trust indicators */}
          
        </motion.div>
      </div>
    </section>
  );
}

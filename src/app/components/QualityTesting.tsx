import { motion } from 'motion/react';
import { FlaskConical, Shield, Award, FileCheck } from 'lucide-react';

export function QualityTesting() {
  const features = [
    {
      icon: FlaskConical,
      title: '99%+ Purity Standards',
      description: 'Every batch exceeds industry purity requirements through rigorous testing protocols'
    },
    {
      icon: Shield,
      title: 'Verified Composition',
      description: 'Mass spectrometry and HPLC analysis confirm peptide identity and sequence accuracy'
    },
    {
      icon: Award,
      title: 'Reliable Research-Grade Quality',
      description: 'Consistent results you can trust for critical research applications'
    }
  ];

  return (
    <section 
      id="quality" 
      className="py-[5.5rem] px-8 relative overflow-hidden"
      style={{ 
        background: 'linear-gradient(155deg, var(--navy) 0%, #112233 45%, #0e2a3a 100%)'
      }}
    >
      {/* Background elements */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'rgba(78,195,212,0.05)' }}
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'rgba(59,130,246,0.05)' }}
      />

      <div className="max-w-[1160px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal-light)' }} />
            <span 
              className="font-['Outfit'] text-[0.65rem] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--teal-light)' }}
            >
              Quality Assurance
            </span>
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal-light)' }} />
          </div>
          <h2 
            className="font-['Outfit'] font-extrabold leading-[1.2] mb-6 tracking-[-0.02em]"
            style={{ 
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              color: 'var(--white)'
            }}
          >
            Independently Tested for <span style={{ color: 'var(--teal-light)' }}>Purity & Identity</span>
          </h2>
          <p 
            className="text-[0.95rem] leading-[1.8] font-light max-w-[580px] mx-auto"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Each batch is verified by accredited U.S. laboratories to ensure the highest standards
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl p-8 transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(27,170,191,0.2)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.borderColor = 'rgba(27,170,191,0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'rgba(27,170,191,0.2)';
              }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(15,138,157,0.1)' }}
              >
                <feature.icon className="w-7 h-7" style={{ color: 'var(--teal-light)' }} />
              </div>
              <h3 
                className="font-['Outfit'] text-xl font-bold mb-3"
                style={{ color: 'var(--white)' }}
              >
                {feature.title}
              </h3>
              <p 
                className="leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-12 text-center shadow-2xl"
          style={{
            background: 'linear-gradient(to right, var(--teal), var(--teal-light))',
            boxShadow: '0 25px 50px rgba(15,138,157,0.2)'
          }}
        >
          <FileCheck className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--white)' }} />
          <h3 
            className="font-['Outfit'] font-bold mb-4"
            style={{ 
              fontSize: 'clamp(1.4rem, 2vw, 1.8rem)',
              color: 'var(--white)'
            }}
          >
            View Our Lab Reports
          </h3>
          <p 
            className="mb-6 max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            Access detailed certificates of analysis (COA) for every product batch. Complete transparency for your research.
          </p>
          <button 
            className="font-['Outfit'] text-[0.8rem] font-bold uppercase tracking-[0.08em] px-8 py-4 rounded-lg shadow-lg transition-colors duration-200"
            style={{ background: 'var(--white)', color: 'var(--teal)' }}
            onMouseOver={(e) => e.currentTarget.style.background = 'var(--off-white)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'var(--white)'}
          >
            Access Lab Reports
          </button>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { MapPin, FlaskConical, FileCheck } from 'lucide-react';

export function About() {
  return (
    <section 
      id="about"
      className="py-[5.5rem] px-8 scroll-mt-20"
      style={{ background: 'var(--white)' }}
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1760960067586-3999b9aae844?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGVxdWlwbWVudCUyMGNsZWFufGVufDF8fHx8MTc3NTM5Njk5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Laboratory Equipment"
                className="w-full h-[500px] object-cover"
              />
              
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
              <span 
                className="font-['Outfit'] text-[0.65rem] font-bold uppercase tracking-[0.18em]"
                style={{ color: 'var(--teal)' }}
              >
                About Us
              </span>
            </div>

            <h2 
              className="font-['Outfit'] font-extrabold leading-[1.2] mb-4 tracking-[-0.02em]"
              style={{ 
                fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                color: 'var(--dark-text)'
              }}
            >
              About ATX <span style={{ color: 'var(--teal)' }}>Research Peptides</span>
            </h2>

            <p 
              className="text-[0.95rem] leading-[1.8] mb-6 font-light"
              style={{ color: 'var(--body-text)' }}
            >
              Based in Austin, Texas, ATX Research Peptides is committed to providing high-quality research peptides sourced within the United States.
            </p>

            <p 
              className="text-[0.95rem] leading-[1.8] mb-6 font-light"
              style={{ color: 'var(--body-text)' }}
            >
              All products are independently tested by certified third-party laboratories to ensure purity, identity, and consistency.
            </p>

            <p 
              className="text-[0.95rem] leading-[1.8] mb-8 font-light"
              style={{ color: 'var(--body-text)' }}
            >
              We focus on transparency, reliability, and supporting scientific research.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div 
                className="flex items-start gap-3 p-4 rounded-lg"
                style={{ background: 'var(--off-white)' }}
              >
                <FlaskConical className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--teal)' }} />
                <div>
                  <h3 
                    className="font-bold mb-1"
                    style={{ color: 'var(--dark-text)' }}
                  >
                    U.S. Sourced
                  </h3>
                  <p 
                    className="text-sm"
                    style={{ color: 'var(--body-text)' }}
                  >
                    Premium quality from trusted American suppliers
                  </p>
                </div>
              </div>
              <div 
                className="flex items-start gap-3 p-4 rounded-lg"
                style={{ background: 'var(--off-white)' }}
              >
                <FileCheck className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: 'var(--teal)' }} />
                <div>
                  <h3 
                    className="font-bold mb-1"
                    style={{ color: 'var(--dark-text)' }}
                  >
                    Lab Certified
                  </h3>
                  <p 
                    className="text-sm"
                    style={{ color: 'var(--body-text)' }}
                  >
                    Independently verified for purity and identity
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div 
              className="p-4 rounded border-l-4"
              style={{ 
                background: 'rgba(245, 158, 11, 0.1)',
                borderColor: 'rgb(245, 158, 11)'
              }}
            >
              <p 
                className="text-sm font-medium"
                style={{ color: 'rgb(146, 64, 14)' }}
              >
                ⚠ For Research Use Only. Not for human consumption.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

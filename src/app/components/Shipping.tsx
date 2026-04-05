import { motion } from 'motion/react';
import { Truck, Package, MapPin, Clock } from 'lucide-react';

export function Shipping() {
  const features = [
    {
      icon: Package,
      title: 'Discreet Packaging',
      description: 'All orders shipped in unmarked packages for your privacy'
    },
    {
      icon: Clock,
      title: 'Fast Dispatch',
      description: 'Most orders processed and shipped within 24-48 hours'
    },
    {
      icon: MapPin,
      title: 'Order Tracking Available',
      description: 'Track your shipment every step of the way'
    },
    {
      icon: Truck,
      title: 'U.S. Shipping Only',
      description: 'Domestic shipping across all 50 states'
    }
  ];

  return (
    <section 
      className="py-[5.5rem] px-8"
      style={{ background: 'var(--off-white)' }}
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
            <span 
              className="font-['Outfit'] text-[0.65rem] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--teal)' }}
            >
              Shipping & Delivery
            </span>
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
          </div>
          <h2 
            className="font-['Outfit'] font-extrabold leading-[1.2] mb-6 tracking-[-0.02em]"
            style={{ 
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              color: 'var(--dark-text)'
            }}
          >
            Fast & Reliable <span style={{ color: 'var(--teal)' }}>U.S. Shipping</span>
          </h2>
          <p 
            className="text-[0.95rem] leading-[1.8] font-light max-w-[580px] mx-auto"
            style={{ color: 'var(--body-text)' }}
          >
            We provide quick processing and secure delivery across the United States
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-xl p-6 shadow-md transition-all duration-300"
              style={{ 
                background: 'var(--white)',
                border: '1px solid var(--light-gray)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = 'var(--teal-pale)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = 'var(--light-gray)';
              }}
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ background: 'var(--teal-pale)' }}
              >
                <feature.icon className="w-6 h-6" style={{ color: 'var(--teal)' }} />
              </div>
              <h3 
                className="font-['Outfit'] text-lg font-bold mb-2"
                style={{ color: 'var(--dark-text)' }}
              >
                {feature.title}
              </h3>
              <p 
                className="text-sm leading-relaxed"
                style={{ color: 'var(--body-text)' }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(to right, var(--teal), #3b82f6)'
          }}
        >
          <div className="max-w-3xl mx-auto">
            <h3 
              className="font-['Outfit'] text-2xl font-bold mb-3"
              style={{ color: 'var(--white)' }}
            >
              Quality Guarantee
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>
              Every product is backed by our commitment to quality. If you're not satisfied with your order, 
              contact our team within 30 days for a full refund.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

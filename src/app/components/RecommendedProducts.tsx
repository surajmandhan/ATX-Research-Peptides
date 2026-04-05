import { ProductCard } from './ProductCard';

export function RecommendedProducts() {
  const products = [
    {
      name: 'CJC-1295 No DAC / Ipamorelin',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$50',
      image: '',
      purity: '99%+'
    },
    {
      name: 'CJC-1295 With DAC',
      description: 'Size: 5mg - Premium research compound. Independently tested and verified.',
      price: '$35',
      image: '',
      purity: '99%+'
    },
    {
      name: 'CJC-1295 Without DAC',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$50',
      image: '',
      purity: '99%+'
    },
    {
      name: 'Epithalon',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$45',
      image: '',
      purity: '99%+'
    },
    {
      name: 'Ipamorelin',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$35',
      image: '',
      purity: '99%+'
    },
    {
      name: 'Sermorelin',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$45',
      image: '',
      purity: '99%+'
    },
    {
      name: 'SS-31',
      description: 'Size: 10mg - Premium research compound. Independently tested and verified.',
      price: '$49',
      image: '',
      purity: '99%+'
    }
  ];

  return (
    <section 
      className="py-[5.5rem] px-8"
      style={{ background: 'var(--white)' }}
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
            <span 
              className="font-['Outfit'] text-[0.65rem] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--teal)' }}
            >
              Recommended
            </span>
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
          </div>
          <h2 
            className="font-['Outfit'] font-extrabold leading-[1.2] mb-4 tracking-[-0.02em]"
            style={{ 
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              color: 'var(--dark-text)'
            }}
          >
            Recommended For <span style={{ color: 'var(--teal)' }}>Research</span>
          </h2>
          <p 
            className="text-[0.95rem] leading-[1.8] font-light max-w-[580px] mx-auto"
            style={{ color: 'var(--body-text)' }}
          >
            Carefully selected peptides for advanced and ongoing research applications
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <ProductCard key={idx} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

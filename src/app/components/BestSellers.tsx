import { ProductCard } from './ProductCard';

export function BestSellers() {
  const products = [
    {
      name: '5 Amino-1-MQ',
      description: 'Size: 5mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$30',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'MOTS-C',
      description: 'Size: 10mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$30',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'MOTS-C',
      description: 'Size: 40mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$75',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'Retatrutide',
      description: 'Size: 10mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$60',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'Retatrutide',
      description: 'Size: 20mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$100',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'Retatrutide',
      description: 'Size: 40mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$150',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'Tesamorelin',
      description: 'Size: 5mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$35',
      image: '',
      purity: '99%+',
      featured: true
    },
    {
      name: 'Tesamorelin',
      description: 'Size: 10mg - Premium peptide for advanced research applications. Independently tested and verified.',
      price: '$65',
      image: '',
      purity: '99%+',
      featured: true
    }
  ];

  return (
    <section 
      id="products" 
      className="py-[5.5rem] px-8"
      style={{ background: 'var(--off-white)' }}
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
              Best Sellers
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
            Best Selling <span style={{ color: 'var(--teal)' }}>Products</span>
          </h2>
          <p 
            className="text-[0.95rem] leading-[1.8] font-light max-w-[580px] mx-auto"
            style={{ color: 'var(--body-text)' }}
          >
            Discover our most popular and trusted research peptides
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ProductCard key={idx} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

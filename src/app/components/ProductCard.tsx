import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  purity?: string;
  featured?: boolean;
}

export function ProductCard({ name, description, price, image, purity = '99%+', featured = false }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl`}
      style={{ 
        background: 'var(--white)',
        border: featured ? '1px solid var(--teal)' : '1px solid var(--light-gray)',
        borderTop: featured ? '4px solid var(--teal)' : '4px solid var(--teal)'
      }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden" style={{ background: 'var(--off-white)' }}>
        {image ? (
          <img 
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span>Image Coming Soon</span>
          </div>
        )}
        {featured && (
          <div 
            className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase"
            style={{ background: 'var(--teal)', color: 'var(--white)' }}
          >
            Bestseller
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 
          className="font-['Outfit'] text-xl font-bold mb-2"
          style={{ color: 'var(--dark-text)' }}
        >
          {name}
        </h3>
        <p 
          className="text-sm mb-4 line-clamp-2"
          style={{ color: 'var(--body-text)' }}
        >
          {description}
        </p>

        {/* Price and CTA */}
        <div 
          className="flex items-center justify-between pt-4"
          style={{ borderTop: '1px solid var(--light-gray)' }}
        >
          <div>
            <div 
              className="text-2xl font-bold"
              style={{ color: 'var(--teal)' }}
            >
              {price}
            </div>
            <div 
              className="text-xs"
              style={{ color: 'var(--mid-gray)' }}
            >
              Per vial
            </div>
          </div>
          <button 
            className="px-5 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 flex items-center gap-2 group"
            style={{ background: 'var(--teal)', color: 'var(--white)' }}
            onMouseOver={(e) => e.currentTarget.style.background = 'var(--teal-light)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'var(--teal)'}
          >
            <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

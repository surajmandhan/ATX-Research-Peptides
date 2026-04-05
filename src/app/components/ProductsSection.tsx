import { ProductCard } from './ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const productCategories = [
  {
    name: "Metabolic & Weight Management",
    id: "metabolic",
    products: [
      { name: '5 Amino-1-MQ', size: '5mg', price: '$30', image: '' },
      { name: 'MOTS-C', size: '10mg', price: '$30', image: '/ATX.products/MOTS-C10mg.webp' },
      { name: 'MOTS-C', size: '40mg', price: '$75', image: '/ATX.products/MOTS-C10mg.webp' },
      { name: 'Retatrutide', size: '10mg', price: '$60', image: '/ATX.products/GLP-3R.webp' },
      { name: 'Retatrutide', size: '20mg', price: '$100', image: '/ATX.products/GLP-3R.webp' },
      { name: 'Retatrutide', size: '40mg', price: '$150', image: '/ATX.products/GLP-3R.webp' },
      { name: 'Tesamorelin', size: '5mg', price: '$35', image: '/ATX.products/Tesa10mg.webp' },
      { name: 'Tesamorelin', size: '10mg', price: '$65', image: '/ATX.products/Tesa10mg.webp' },
    ]
  },
  {
    name: "Growth Hormone Peptides",
    id: "growth-hormone",
    products: [
      { name: 'CJC-1295 No DAC / Ipamorelin', size: '10mg', price: '$50', image: '/ATX.products/CJC-1295pIpamorelin.webp' },
      { name: 'CJC-1295 With DAC', size: '5mg', price: '$35', image: '' },
      { name: 'CJC-1295 Without DAC', size: '10mg', price: '$50', image: '' },
      { name: 'Epithalon', size: '10mg', price: '$45', image: '' },
      { name: 'Ipamorelin', size: '10mg', price: '$35', image: '' },
      { name: 'Sermorelin', size: '10mg', price: '$45', image: '/ATX.products/Serma5mg.webp' },
      { name: 'SS-31', size: '10mg', price: '$49', image: '' },
    ]
  },
  {
    name: "Healing & Recovery",
    id: "healing",
    products: [
      { name: 'BPC-157', size: '10mg', price: '$35', image: '/ATX.products/BPC-157.webp' },
      { name: 'GHK-Cu', size: '50mg', price: '$25', image: '/ATX.products/GHK-Cu50mg.webp' },
      { name: 'GHK-Cu', size: '100mg', price: '$35', image: '/ATX.products/GHK-Cu50mg.webp' },
      { name: 'KPV', size: '10mg', price: '$35', image: '' },
      { name: 'TB-500', size: '5mg', price: '$20', image: '' },
      { name: 'TB-500', size: '10mg', price: '$35', image: '' },
    ]
  },
  {
    name: "Cognitive & Nootropic",
    id: "cognitive",
    products: [
      { name: 'Cerebrolysin', size: '60mg', price: '$40', image: '' },
      { name: 'Kisspeptin', size: '10mg', price: '$40', image: '' },
      { name: 'Selank', size: '10mg', price: '$35', image: '' },
      { name: 'Semax', size: '10mg', price: '$35', image: '/ATX.products/Semx10mg.webp' },
    ]
  },
  {
    name: "Wellness & Longevity",
    id: "wellness",
    products: [
      { name: 'Glutathione', size: '750mg', price: '$30', image: '/ATX.products/Glutathione200mg.webp' },
      { name: 'Glutathione', size: '1500mg', price: '$50', image: '/ATX.products/Glutathione200mg.webp' },
      { name: 'NAD+', size: '500mg', price: '$50', image: '/ATX.products/NADp.webp' },
      { name: 'NAD+', size: '1000mg', price: '$75', image: '/ATX.products/NADp.webp' },
    ]
  },
  {
    name: "Proprietary Blends",
    id: "blends",
    products: [
      { name: 'Glow', size: '70mg', price: '$75', image: '/ATX.products/GLOWBlend70mg.webp' },
      { name: 'Klow', size: '80mg', price: '$80', image: '/ATX.products/KLOWBlend80mg.webp' },
      { name: 'Super Human Blend', size: '10ml', price: '$50', image: '' },
      { name: 'Wolverine', size: '20mg', price: '$70', image: '/ATX.products/WolverineBlend5:5.webp' },
    ]
  },
  {
    name: "Supplies",
    id: "supplies",
    products: [
      { name: 'BAC Water', size: '3ml / 10ml', price: '$3 / $10', image: '/ATX.products/BACWater10ml.webp' },
    ]
  }
];

export function ProductsSection() {
  return (
    <section 
      id="products" 
      className="py-[5.5rem] px-4 md:px-8"
      style={{ background: 'var(--off-white)' }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-6 h-[2px]" style={{ background: 'var(--teal)' }} />
            <span 
              className="font-['Outfit'] text-[0.65rem] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--teal)' }}
            >
              Our Catalog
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
            Research <span style={{ color: 'var(--teal)' }}>Products</span>
          </h2>
          <p 
            className="text-[0.95rem] leading-[1.8] font-light max-w-[580px] mx-auto"
            style={{ color: 'var(--body-text)' }}
          >
            Explore our comprehensive range of high-purity research peptides, nootropics, and longevity compounds.
          </p>
        </div>

        <Tabs defaultValue={productCategories[0].id} className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-2 justify-center mb-10 bg-transparent">
            {productCategories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="data-[state=active]:bg-[var(--teal)] data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:text-[var(--dark-text)] px-4 py-2 rounded-full border border-gray-200 shadow-sm transition-all"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="focus-visible:outline-none focus-visible:ring-0">
              <Carousel 
                opts={{ align: "start", loop: false }}
                className="w-full"
              >
                <CarouselContent className="-ml-4 pb-4">
                  {category.products.map((product, idx) => (
                    <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                      <div className="p-1 h-full h-full flex">
                        <div className="w-full">
                          <ProductCard 
                            name={product.name}
                            description={`Size: ${product.size}`}
                            price={product.price}
                            image={product.image}
                            featured={false}
                            purity="99%+"
                          />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="hidden md:flex justify-end gap-2 mt-4">
                  <CarouselPrevious className="static translate-y-0 translate-x-0" />
                  <CarouselNext className="static translate-y-0 translate-x-0" />
                </div>
              </Carousel>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

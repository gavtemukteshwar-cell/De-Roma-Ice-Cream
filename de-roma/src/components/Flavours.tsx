import React from 'react';
import { motion } from 'framer-motion';

const flavours = [
  { name: 'Wild Sitaphal', color: 'bg-white', img: '/images/scoop-sitaphal.png', desc: 'Hand-picked wild custard apples, creamy and fragrant.', ingredients: 'Real Sitaphal pulp, Milk, Sugar' },
  { name: 'Alphonso Mango', color: 'bg-[#FFD166]', img: '/images/scoop-mango.png', desc: 'The king of fruits, pureed fresh in-house.', ingredients: 'Alphonso Mangoes, Milk, Cream' },
  { name: 'Pistachio', color: 'bg-[#B2F2BB]', img: '/images/scoop-pistachio.png', desc: 'Earthy, rich, and nutty with roasted pistachios.', ingredients: 'Roasted Pistachios, Milk, Hint of Sea Salt' },
  { name: 'Strawberry', color: 'bg-[#FFADAD]', img: '/images/scoop-strawberry.png', desc: 'Highland strawberries blended into a sweet-tart perfection.', ingredients: 'Fresh Strawberries, Cream, Sugar' },
];

export function Flavours() {
  return (
    <section id="flavours" className="py-32 bg-deroma-chocolate text-deroma-bg relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-serif mb-6 text-deroma-vanilla">Signature Flavours</h2>
          <p className="text-lg md:text-xl font-accent max-w-2xl mx-auto text-white/70">
            Each flavour is a crafted masterpiece, balancing rich Italian textures with vibrant natural ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {flavours.map((flavour, i) => (
            <motion.div
              key={flavour.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className={`absolute inset-0 opacity-10 group-hover:opacity-100 transition-opacity duration-700 ${flavour.color}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-deroma-chocolate via-transparent to-transparent z-10" />
              
              <div className="relative z-20 p-8 h-[400px] flex flex-col justify-end">
                <motion.img 
                  src={flavour.img} 
                  alt={flavour.name} 
                  className="w-48 h-48 object-cover absolute top-8 left-1/2 -translate-x-1/2 drop-shadow-2xl"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                
                <h3 className="text-3xl font-serif mb-2 group-hover:-translate-y-4 transition-transform duration-500">{flavour.name}</h3>
                
                <div className="overflow-hidden h-0 group-hover:h-auto group-hover:mt-4 transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <p className="font-sans text-sm text-white/80 mb-2">{flavour.desc}</p>
                  <p className="font-accent text-xs uppercase tracking-wider text-deroma-vanilla">
                    {flavour.ingredients}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

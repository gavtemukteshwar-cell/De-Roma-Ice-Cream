import React from 'react';
import { motion } from 'framer-motion';

export function Sections() {
  return (
    <>
      {/* Social Proof */}
      <section className="py-24 bg-deroma-bg">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-8 py-4 bg-deroma-chocolate rounded-full text-deroma-vanilla font-serif text-3xl md:text-5xl mb-12 shadow-2xl"
          >
            4.9★ <span className="font-sans text-xl md:text-2xl font-light">rating</span> · 274+ <span className="font-sans text-xl md:text-2xl font-light">reviews</span>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Best ice cream I've ever eaten. The Sitaphal feels like eating the real fruit.", "Authentic Italian Gelato in Pune! Much better than store bought.", "Rich natural flavours. You can taste the quality in every bite."].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 text-left"
              >
                <div className="text-deroma-strawberry text-2xl mb-4">★★★★★</div>
                <p className="font-accent text-lg text-deroma-chocolate mb-4">"{review}"</p>
                <span className="font-sans text-sm font-medium text-black/40 uppercase tracking-wider">— Happy Customer</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why De Roma */}
      <section id="why-us" className="py-32 bg-deroma-vanilla text-deroma-chocolate">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-serif text-center mb-20">Why De Roma?</h2>
          
          <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl overflow-hidden">
            <div className="flex bg-deroma-chocolate text-white p-6 md:p-8 font-serif text-xl md:text-2xl">
              <div className="w-1/2 pr-4 border-r border-white/20">Regular Ice Cream</div>
              <div className="w-1/2 pl-8 text-deroma-vanilla">De Roma Gelato</div>
            </div>
            
            {[
              ['Artificial Flavours', '100% Real Fruits & Ingredients'],
              ['High Sugar Content', 'Balanced Sweetness'],
              ['Airy & Light (Overrun)', 'Dense & Rich Texture'],
              ['Mass Produced', 'Authentic Italian Craftsmanship'],
              ['Synthetics & Preservatives', 'Farm Fresh Process']
            ].map(([bad, good], i) => (
              <div key={i} className="flex p-6 md:p-8 border-b border-black/5 last:border-0 hover:bg-black/5 transition-colors">
                <div className="w-1/2 pr-4 font-sans text-black/50 line-through">{bad}</div>
                <div className="w-1/2 pl-8 font-sans font-medium text-deroma-chocolate flex items-center">
                  <span className="w-2 h-2 rounded-full bg-deroma-pistachio mr-3"></span>
                  {good}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="py-32 bg-deroma-chocolate text-deroma-bg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-serif text-deroma-vanilla mb-6">Visit Our Gelateria</h2>
            <p className="font-sans text-lg text-white/70 max-w-2xl mx-auto">Step into our stores for the ultimate authentic Italian gelato experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-white/30 transition-colors">
              <h3 className="text-2xl font-serif text-deroma-vanilla mb-4">FC Road Store</h3>
              <p className="font-sans text-white/80 leading-relaxed mb-6">
                Shop No 6, West Side Mall, Good Luck Chowk,<br/>
                Deccan Gymkhana, FC Road,<br/>
                Pune 411004
              </p>
              <div className="flex gap-4">
                <a href="#" className="px-6 py-2 bg-deroma-vanilla text-deroma-chocolate rounded-full font-medium text-sm hover:bg-white transition-colors">Get Directions</a>
                <a href="tel:7498351454" className="px-6 py-2 border border-white/30 rounded-full font-medium text-sm hover:bg-white/10 transition-colors">Call Store</a>
              </div>
            </div>
            
            <div className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-white/30 transition-colors">
              <h3 className="text-2xl font-serif text-deroma-vanilla mb-4">Ambegaon Head Office</h3>
              <p className="font-sans text-white/80 leading-relaxed mb-6">
                Shop No. 9, Lower Ground Floor, Windsor County (Wing H),<br/>
                Datta Nagar Road, Phase IV, Ambegaon Budruk,<br/>
                Pune 411046
              </p>
              <div className="flex gap-4">
                <a href="#" className="px-6 py-2 bg-deroma-vanilla text-deroma-chocolate rounded-full font-medium text-sm hover:bg-white transition-colors">Get Directions</a>
                <a href="tel:7498351454" className="px-6 py-2 border border-white/30 rounded-full font-medium text-sm hover:bg-white/10 transition-colors">Call Store</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Online */}
      <section id="order" className="py-24 bg-deroma-bg overflow-hidden relative">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-6xl md:text-8xl font-serif text-deroma-chocolate mb-12">Bring Italy Home.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="px-10 py-5 bg-[#FC8019] text-white text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-xl">Order on Swiggy</a>
            <a href="#" className="px-10 py-5 bg-[#E23744] text-white text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-xl">Order on Zomato</a>
            <a href="#" className="px-10 py-5 bg-[#25D366] text-white text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-xl">Order via WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

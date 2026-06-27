import React from 'react';
import { motion } from 'framer-motion';

export function FranchiseAndEvents() {
  return (
    <>
      <section className="py-24 bg-deroma-vanilla text-deroma-chocolate" id="franchise">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-5xl md:text-6xl font-serif leading-tight">Bring De Roma To Your City</h2>
              <p className="font-accent text-xl text-deroma-chocolate/80">
                Join us in our mission to serve the finest Italian gelato crafted with fresh Indian ingredients. We offer comprehensive support, training, and a proven supply chain.
              </p>
              
              <ul className="space-y-4 font-sans text-deroma-chocolate/90 font-medium">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-deroma-pistachio"></span>
                  High ROI Potential
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-deroma-pistachio"></span>
                  End-to-End Training
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-deroma-pistachio"></span>
                  Seamless Supply Chain
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-black/5"
            >
              <h3 className="text-2xl font-serif mb-6">Franchise Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate transition-colors font-sans" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate transition-colors font-sans" />
                <input type="text" placeholder="City of Interest" className="w-full bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate transition-colors font-sans" />
                <button type="submit" className="w-full py-4 mt-6 bg-deroma-chocolate text-deroma-vanilla rounded-full font-medium hover:bg-black transition-colors">Submit Inquiry</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-deroma-chocolate text-deroma-vanilla" id="events">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-5xl md:text-6xl font-serif mb-8">Corporate & Events</h2>
          <p className="font-accent text-xl text-white/80 mb-12">
            Elevate your special occasions with our luxury gelato carts. Perfect for corporate events, college festivals, weddings, and bulk orders.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 font-sans font-medium uppercase tracking-wider text-sm text-white/60">
            <div>Corporate</div>
            <div>Weddings</div>
            <div>Festivals</div>
            <div>Bulk Orders</div>
          </div>
          <button className="px-10 py-4 border border-deroma-vanilla text-deroma-vanilla rounded-full hover:bg-deroma-vanilla hover:text-deroma-chocolate transition-all duration-300">
            Request Event Quote
          </button>
        </div>
      </section>
    </>
  );
}

const galleryImages = [
  '/images/store-interior.png',
  '/images/scoop-sitaphal.png',
  '/images/enjoyment.png',
  '/images/hero-gelato.png',
  '/images/story-process.png',
  '/images/story-fruits.png',
];

export function Gallery() {
  return (
    <section className="py-24 bg-deroma-bg" id="gallery">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-serif text-center text-deroma-chocolate mb-16">The Gelateria</h2>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="break-inside-avoid overflow-hidden rounded-2xl cursor-pointer group"
            >
              <img 
                src={src} 
                alt="Gallery" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="py-32 bg-deroma-bg relative overflow-hidden" id="contact">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-black/5">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-deroma-chocolate mb-4">Let's Serve Happiness Together</h2>
          <p className="font-sans text-black/50">Reach out to us for any inquiries.</p>
        </div>
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Name" className="bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate font-sans" />
          <input type="tel" placeholder="Phone" className="bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate font-sans" />
          <input type="email" placeholder="Email" className="bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate font-sans md:col-span-2" />
          <select className="bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate font-sans md:col-span-2 text-black/50">
            <option>General Inquiry</option>
            <option>Franchise</option>
            <option>Events</option>
            <option>Feedback</option>
          </select>
          <textarea placeholder="Message" rows={4} className="bg-transparent border-b border-black/20 pb-2 focus:outline-none focus:border-deroma-chocolate font-sans md:col-span-2 resize-none"></textarea>
          
          <div className="md:col-span-2 text-center mt-6">
            <button type="submit" className="px-12 py-4 bg-deroma-chocolate text-deroma-vanilla rounded-full font-medium hover:scale-105 transition-transform duration-300">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

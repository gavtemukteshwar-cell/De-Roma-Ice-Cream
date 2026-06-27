import React from 'react';
import { Hero } from '../components/Hero';
import { Navigation } from '../components/Navigation';
import { Story } from '../components/Story';
import { Flavours } from '../components/Flavours';
import { FlavourUniverse } from '../components/FlavourUniverse';
import { Sections } from '../components/Sections';
import { FranchiseAndEvents, Gallery, Contact } from '../components/MoreSections';

export function Home() {
  return (
    <main className="w-full bg-deroma-bg min-h-[100dvh] font-sans selection:bg-deroma-strawberry selection:text-white">
      <Navigation />
      <Hero />
      <Story />
      <Flavours />
      <FlavourUniverse />
      <Sections />
      <FranchiseAndEvents />
      <Gallery />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-deroma-chocolate text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-3xl font-serif text-deroma-vanilla mb-6">De Roma Ice Cream</h2>
              <p className="text-white/60 max-w-sm mb-6 font-accent text-lg">
                Italy's Gelato Craft. Made Fresh In Pune. From farm to spoon.
              </p>
              <p className="text-white/60 font-sans">Contact: 7498351454</p>
            </div>
            
            <div>
              <h3 className="text-lg font-sans font-medium mb-4 uppercase tracking-wider text-white/50">Explore</h3>
              <ul className="space-y-3 font-sans">
                <li><a href="#story" className="hover:text-deroma-vanilla transition-colors">Our Story</a></li>
                <li><a href="#flavours" className="hover:text-deroma-vanilla transition-colors">Flavours</a></li>
                <li><a href="#locations" className="hover:text-deroma-vanilla transition-colors">Locations</a></li>
                <li><a href="#order" className="hover:text-deroma-vanilla transition-colors">Order Online</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-sans font-medium mb-4 uppercase tracking-wider text-white/50">Legal</h3>
              <ul className="space-y-3 font-sans">
                <li><a href="#" className="hover:text-deroma-vanilla transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-deroma-vanilla transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-white/40 font-sans text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} De Roma Ice Cream. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Premium Artisan Gelato in Pune</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-deroma-chocolate/95 backdrop-blur-lg border-t border-white/10 md:hidden z-50 flex justify-between gap-2 shadow-2xl">
        <a href="tel:7498351454" className="flex-1 text-center py-3 bg-white/10 text-white rounded-lg font-medium text-sm">Call</a>
        <a href="#" className="flex-1 text-center py-3 bg-[#25D366] text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          WhatsApp
        </a>
        <a href="#order" className="flex-1 text-center py-3 bg-deroma-vanilla text-deroma-chocolate rounded-lg font-medium text-sm">Order</a>
      </div>
    </main>
  );
}

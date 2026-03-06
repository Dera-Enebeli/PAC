'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-pac-dark py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="relative w-20 h-20 mb-4">
              <Image
                src="/images/PAC-logo.jpeg"
                alt="PAC - Pentecost Art Club"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-pac-gray max-w-md">
              Pentecost Art Club - A modern creative art collective that communicates 
              culture, humor, and social commentary through digital art.
            </p>
          </div>
          
          <div>
            <h4 className="text-pac-gold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Gallery', 'Events', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-pac-gray hover:text-pac-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-pac-gold text-sm tracking-wider uppercase mb-4">Connect</h4>
            <ul className="space-y-2">
              {['Instagram', 'Twitter', 'TikTok', 'YouTube'].map((social) => (
                <li key={social}>
                  <a href="#" className="text-pac-gray hover:text-pac-white transition-colors">
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-pac-purple-lighter/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-pac-gray text-sm">
            © 2024 PAC — Pentecost Art Club. All rights reserved.
          </p>
          <p className="text-pac-gray text-sm">
            Made with 💡 by PAC Team
          </p>
        </div>
      </div>
    </footer>
  );
}

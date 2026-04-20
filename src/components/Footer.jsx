// Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-pink-500/30 shadow-[0_-10px_30px_-15px_rgba(255,77,204,0.15)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
                ⚡
              </span>
              <span className="text-2xl font-black bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
                GetHyped
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Fuel your ambition. Stay ahead of the hype.<br />
              Premium streetwear & limited drops.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline badge-pink-500/20 text-pink-400 text-xs border-pink-500/30">
                🔥 100% authentic
              </span>
              <span className="badge badge-outline badge-pink-500/20 text-pink-400 text-xs border-pink-500/30">
                🚚 worldwide shipping
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-pink-500">
              Explore
            </h3>
            <ul className="space-y-2">
              {['New arrivals', 'Men', 'Women', 'Accessories', 'Sale'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-pink-500">
              Support
            </h3>
            <ul className="space-y-2">
              {['Help center', 'Returns & exchanges', 'Size guide', 'Track order', 'Contact us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-5">
            <h3 className="text-white font-semibold text-lg mb-1 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-pink-500">
              Connect
            </h3>
            <div className="flex gap-4">
              {['📷', '🐦', '🎵', '💬'].map((icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="btn btn-circle btn-outline border-white/20 bg-white/5 hover:bg-pink-500 hover:border-pink-500 text-white text-xl transition-all duration-200"
                  aria-label={`Social icon ${idx}`}
                >
                  {icon}
                </a>
              ))}
            </div>
            <div className="pt-2">
              <p className="text-gray-400 text-sm mb-2">Drop your email for early access</p>
              <div className="join w-full">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="input input-bordered join-item w-full bg-gray-900/50 border-gray-700 text-white focus:border-pink-500 focus:outline-none"
                />
                <button className="btn join-item bg-pink-500 hover:bg-pink-600 border-none text-black font-bold">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-gray-500 text-xs">
          <p>© 2026 GetHyped. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-pink-400 transition">Privacy</a>
            <a href="#" className="hover:text-pink-400 transition">Terms</a>
            <a href="#" className="hover:text-pink-400 transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
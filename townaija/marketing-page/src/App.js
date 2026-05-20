import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-midnight text-white font-sans">
      {/* Header */}
      <nav className="fixed top-0 w-full z-50 bg-midnight/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-vibrantYellow font-bold text-2xl tracking-tighter">TowNaija</div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#how-it-works" className="hover:text-vibrantYellow transition">How It Works</a>
          <a href="#why-us" className="hover:text-vibrantYellow transition">Why Us</a>
          <a href="#testimonials" className="hover:text-vibrantYellow transition">Testimonials</a>
        </div>
        <button className="bg-vibrantYellow text-midnight px-5 py-2 rounded-full font-bold text-sm hover:scale-105 transition">Get the App</button>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Your Roadside <span className="text-vibrantYellow">Rescue</span> Partner
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto md:mx-0">
            Professional towing and roadside assistance across Nigeria. Fast, reliable, and just a tap away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-white text-black px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-200 transition">
              <span className="font-bold">App Store</span>
            </button>
            <button className="bg-white text-black px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-200 transition">
              <span className="font-bold">Google Play</span>
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative flex justify-center">
          <div className="w-64 h-[500px] bg-gradient-to-br from-vibrantYellow to-orange-500 rounded-[3rem] shadow-2xl border-8 border-gray-800 relative overflow-hidden">
             <div className="absolute top-0 w-full h-full bg-midnight/20 p-4">
                <div className="w-full h-8 bg-white/10 rounded-full mb-4"></div>
                <div className="w-3/4 h-8 bg-white/10 rounded-full mb-8"></div>
                <div className="w-full aspect-square bg-midnight/40 rounded-2xl mb-4"></div>
                <div className="w-full h-12 bg-vibrantYellow rounded-xl"></div>
             </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-vibrantYellow/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      </header>

      {/* Features Section */}
      <section id="how-it-works" className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400">Requesting help is simple and fast.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            { step: "01", title: "Request", desc: "Open the app and select the type of assistance you need." },
            { step: "02", title: "Match", desc: "We match you with the closest verified service provider." },
            { step: "03", title: "Get Towed", desc: "Track your provider in real-time until they arrive." }
          ].map((f, i) => (
            <div key={i} className="group p-8 rounded-2xl border border-white/10 hover:border-vibrantYellow/50 transition bg-midnight">
              <div className="text-vibrantYellow text-5xl font-black opacity-20 mb-6 group-hover:opacity-100 transition">{f.step}</div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="bg-vibrantYellow rounded-3xl p-12 text-midnight flex flex-col md:flex-row items-center gap-12 shadow-2xl">
              <div className="md:w-1/3">
                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" alt="User" className="w-48 h-48 rounded-2xl object-cover shadow-xl rotate-3" />
              </div>
              <div className="md:w-2/3">
                 <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(s => <span key={s} className="text-2xl">★</span>)}
                 </div>
                 <p className="text-2xl font-medium mb-8">
                   "TowNaija saved me when my car broke down on the Third Mainland Bridge at night. The driver was there in 15 minutes. Truly life-saving service!"
                 </p>
                 <div>
                    <p className="font-bold text-xl text-midnight">Chidi Okoro</p>
                    <p className="opacity-70">Lagos, Nigeria</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="py-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto border-t border-white/10 pt-20 flex flex-col items-center text-center">
           <h2 className="text-4xl md:text-5xl font-bold mb-8">Become a Towing Partner</h2>
           <p className="text-gray-400 mb-12 max-w-xl">Join Nigeria's fastest growing roadside network and start earning more today.</p>
           <button className="bg-white text-midnight px-10 py-4 rounded-full font-extrabold text-lg hover:bg-vibrantYellow transition duration-300">Register as a Driver</button>

           <div className="mt-32 grid md:grid-cols-4 gap-12 w-full text-left">
              <div>
                 <div className="text-vibrantYellow font-bold text-2xl mb-6">TowNaija</div>
                 <p className="text-sm text-gray-500 leading-relaxed">Redefining roadside assistance for the modern era.</p>
              </div>
              <div>
                 <h4 className="font-bold mb-6">Product</h4>
                 <ul className="text-sm text-gray-500 space-y-4">
                    <li><a href="#" className="hover:text-white">Mobile App</a></li>
                    <li><a href="#" className="hover:text-white">Pricing</a></li>
                    <li><a href="#" className="hover:text-white">Services</a></li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-bold mb-6">Company</h4>
                 <ul className="text-sm text-gray-500 space-y-4">
                    <li><a href="#" className="hover:text-white">About Us</a></li>
                    <li><a href="#" className="hover:text-white">Careers</a></li>
                    <li><a href="#" className="hover:text-white">Contact</a></li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-bold mb-6">Newsletter</h4>
                 <div className="flex">
                    <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-vibrantYellow transition" />
                    <button className="bg-vibrantYellow text-midnight px-4 py-2 rounded-r-lg font-bold hover:bg-white transition">Join</button>
                 </div>
              </div>
           </div>
           <div className="mt-20 text-xs text-gray-600">
              © 2024 TowNaija. All rights reserved. Built with love in Nigeria.
           </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import {
  Menu,
  Search,
  MapPin,
  Navigation,
  Home,
  History,
  Wallet,
  User,
  Emergency,
  Star,
  Phone,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [step, setStep] = useState('home'); // home, matching, tracking, feedback
  const [destination, setDestination] = useState('');

  const services = [
    { id: 'standard', name: 'Standard Tow', price: '₦12,500', eta: '12 min', icon: '🛻' },
    { id: 'flatbed', name: 'Flatbed', price: '₦28,000', eta: '18 min', icon: '🚛' },
    { id: 'battery', name: 'Battery Jump', price: '₦5,000', eta: '8 min', icon: '🔋' },
    { id: 'fuel', name: 'Fuel Delivery', price: '₦4,500', eta: '15 min', icon: '⛽' },
  ];

  return (
    <div className="h-screen bg-midnight text-white font-sans overflow-hidden flex flex-col relative">

      {/* Top Header */}
      <header className="absolute top-0 w-full z-20 p-6 flex justify-between items-center pointer-events-none">
        <button className="w-12 h-12 bg-midnight/60 backdrop-blur-md rounded-full flex items-center justify-center pointer-events-auto shadow-lg">
          <Menu size={24} />
        </button>
        <div className="w-12 h-12 bg-vibrantYellow rounded-full border-2 border-midnight pointer-events-auto overflow-hidden shadow-lg">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="Profile" />
        </div>
      </header>

      {/* Map Canvas Placeholder */}
      <div className="flex-1 bg-[#051424] relative">
         <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-vibrantYellow/20 via-transparent to-transparent"></div>
         </div>
         {/* Simple Path Simulation */}
         {step === 'tracking' && (
            <svg className="absolute inset-0 w-full h-full">
               <path d="M 100 100 Q 200 300 300 500" stroke="#FFCC00" strokeWidth="4" fill="transparent" strokeDasharray="8 8" />
            </svg>
         )}

         {/* User Location Marker */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-2xl animate-pulse"></div>
         </div>

         {/* Driver Location Marker */}
         {step === 'tracking' && (
            <motion.div
               initial={{ top: '20%', left: '20%' }}
               animate={{ top: '45%', left: '45%' }}
               transition={{ duration: 10, repeat: Infinity }}
               className="absolute"
            >
               <div className="bg-vibrantYellow p-2 rounded-lg shadow-2xl rotate-45">
                  <Navigation size={20} className="text-midnight" />
               </div>
            </motion.div>
         )}
      </div>

      {/* UI Panels */}
      <AnimatePresence>
        {step === 'home' && (
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            className="bg-midnight p-6 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] z-30"
          >
            <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold mb-6">Where to?</h2>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-vibrantYellow" size={20} />
              <input
                type="text"
                placeholder="Enter destination"
                className="w-full bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-vibrantYellow transition"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition cursor-pointer">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-vibrantYellow">
                  <Home size={20} />
                </div>
                <div>
                  <div className="font-bold">Home</div>
                  <div className="text-xs text-gray-400">12 Lekki Phase 1, Lagos</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {services.map(s => (
                <button
                  key={s.id}
                  onClick={() => setStep('matching')}
                  className="bg-white/5 border border-white/10 p-4 rounded-2xl text-left hover:border-vibrantYellow transition group"
                >
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="font-bold text-sm">{s.name}</div>
                  <div className="text-[10px] text-gray-500">{s.eta} • {s.price}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'matching' && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="absolute inset-0 bg-midnight/90 z-40 flex flex-col items-center justify-center p-8 text-center"
           >
              <div className="relative mb-12">
                 <div className="w-48 h-48 border-4 border-vibrantYellow/20 rounded-full animate-ping"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 border-4 border-vibrantYellow rounded-full border-t-transparent animate-spin"></div>
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl">🛻</div>
                 </div>
              </div>
              <h2 className="text-3xl font-black mb-4">Finding your <span className="text-vibrantYellow">Rescue</span></h2>
              <p className="text-gray-400 mb-12">Connecting you with the best nearby provider...</p>
              <button
                onClick={() => setStep('tracking')}
                className="bg-white/10 px-8 py-4 rounded-2xl font-bold text-gray-400 hover:text-white transition"
              >
                Cancel Request
              </button>
           </motion.div>
        )}

        {step === 'tracking' && (
           <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }}
            className="bg-midnight p-6 rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] z-30"
           >
              <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6"></div>
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-vibrantYellow p-0.5">
                       <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="Driver" className="w-full h-full rounded-2xl object-cover" />
                    </div>
                    <div>
                       <div className="text-xs text-vibrantYellow font-bold uppercase tracking-widest">En Route</div>
                       <div className="text-xl font-black">Emeka Obi</div>
                       <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Star size={12} className="fill-vibrantYellow stroke-vibrantYellow" />
                          <span className="font-bold text-white">4.9</span>
                          <span>• Toyota Hilux (LA-542-KM)</span>
                       </div>
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button className="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center"><Phone size={20} /></button>
                    <button className="w-12 h-12 bg-blue-500/20 text-blue-500 rounded-full flex items-center justify-center"><MessageSquare size={20} /></button>
                 </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 flex justify-between items-center mb-8">
                 <div>
                    <div className="text-xs text-gray-500 font-bold uppercase">ETA</div>
                    <div className="text-2xl font-black">8 Minutes</div>
                 </div>
                 <div className="h-10 w-px bg-white/10"></div>
                 <div>
                    <div className="text-xs text-gray-500 font-bold uppercase">Distance</div>
                    <div className="text-2xl font-black">2.4 km</div>
                 </div>
              </div>

              <button
                onClick={() => setStep('feedback')}
                className="w-full bg-vibrantYellow text-midnight py-5 rounded-2xl font-black text-lg shadow-xl shadow-vibrantYellow/20"
              >
                End Trip (Demo)
              </button>
           </motion.div>
        )}

        {step === 'feedback' && (
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-midnight z-50 flex flex-col items-center justify-center p-8 text-center"
           >
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8">
                 <Truck size={48} className="text-midnight" />
              </div>
              <h2 className="text-3xl font-black mb-2">Trip Completed!</h2>
              <p className="text-gray-400 mb-12">Your vehicle has been successfully delivered.</p>

              <div className="bg-white/5 w-full rounded-3xl p-8 mb-8">
                 <p className="font-bold mb-6">Rate your experience</p>
                 <div className="flex justify-center gap-2 mb-8">
                    {[1,2,3,4,5].map(s => <Star key={s} size={32} className="text-vibrantYellow hover:fill-vibrantYellow transition cursor-pointer" />)}
                 </div>
                 <textarea
                  placeholder="Tell us what went well..."
                  className="w-full bg-midnight rounded-2xl border-none p-4 text-sm focus:ring-vibrantYellow"
                 ></textarea>
              </div>

              <button
                onClick={() => setStep('home')}
                className="w-full bg-vibrantYellow text-midnight py-5 rounded-2xl font-black text-lg"
              >
                Submit Feedback
              </button>
           </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation (Only on Home) */}
      {step === 'home' && (
        <nav className="bg-midnight/80 backdrop-blur-md border-t border-white/10 px-6 pb-8 pt-4 flex justify-between items-center z-30 shrink-0">
          {[
            { icon: Home, label: 'Home', active: true },
            { icon: History, label: 'Activity' },
            { icon: Wallet, label: 'Wallet' },
            { icon: User, label: 'Profile' },
          ].map((item, i) => (
            <button key={i} className={`flex flex-col items-center gap-1 ${item.active ? 'text-vibrantYellow' : 'text-gray-500'}`}>
              <item.icon size={24} />
              <span className="text-[10px] font-bold">{item.label}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Emergency FAB (Only on Home) */}
      {step === 'home' && (
        <button className="absolute bottom-32 right-6 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-600/40 z-30 border-4 border-midnight active:scale-90 transition">
          <Emergency size={32} className="text-white" />
        </button>
      )}

    </div>
  );
}

export default App;

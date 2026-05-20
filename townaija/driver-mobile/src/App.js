import React, { useState } from 'react';
import {
  Power,
  MapPin,
  Navigation,
  DollarSign,
  User,
  LayoutDashboard,
  Bell,
  ArrowRight,
  CheckCircle,
  Truck,
  Clock,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const earningsData = [
  { day: 'Mon', amount: 12000 },
  { day: 'Tue', amount: 15000 },
  { day: 'Wed', amount: 8000 },
  { day: 'Thu', amount: 22000 },
  { day: 'Fri', amount: 30000 },
  { day: 'Sat', amount: 25000 },
  { day: 'Sun', amount: 18000 },
];

function App() {
  const [isOnline, setIsOnline] = useState(false);
  const [jobPing, setJobPing] = useState(false);
  const [currentTrip, setCurrentTrip] = useState(null); // 'pickup', 'delivery'
  const [step, setStep] = useState('status'); // status, earnings, profile

  const simulatePing = () => {
    if (isOnline) {
      setTimeout(() => setJobPing(true), 2000);
    }
  };

  return (
    <div className="h-screen bg-midnight text-white font-sans overflow-hidden flex flex-col relative">

      {/* Driver Header */}
      <header className="p-6 flex justify-between items-center z-20 shrink-0">
        <div className="flex items-center gap-3">
           <div className="w-12 h-12 rounded-full border-2 border-vibrantYellow overflow-hidden">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="Driver" />
           </div>
           <div>
              <div className="text-sm font-bold">Emeka Obi</div>
              <div className="flex items-center gap-1 text-[10px] text-vibrantYellow">
                 <span className="font-bold">★ 4.9</span>
                 <span className="text-gray-500">• Hilux (LA-542-KM)</span>
              </div>
           </div>
        </div>
        <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center relative">
          <Bell size={20} />
          <div className="absolute top-0 right-0 w-2 h-2 bg-vibrantYellow rounded-full"></div>
        </button>
      </header>

      {/* Main View Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <AnimatePresence mode='wait'>
          {step === 'status' && (
            <motion.div
              key="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              {/* Map/Radar Area */}
              <div className="flex-1 relative bg-[#051424]">
                {!isOnline ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                      <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-6">
                        <Power size={48} className="text-gray-600" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">You're Offline</h2>
                      <p className="text-gray-500 text-sm">Switch to online to start receiving towing requests in your area.</p>
                   </div>
                ) : (
                   <div className="absolute inset-0">
                      {/* Radar Animation */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className="w-64 h-64 border border-vibrantYellow/20 rounded-full animate-ping"></div>
                         <div className="absolute inset-0 w-64 h-64 border border-vibrantYellow/10 rounded-full animate-[ping_3s_infinite]"></div>
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-vibrantYellow rounded-full shadow-[0_0_20px_#FFCC00]"></div>
                      </div>
                      <div className="absolute bottom-10 w-full text-center">
                         <div className="bg-vibrantYellow/10 text-vibrantYellow px-6 py-2 rounded-full inline-block font-bold text-xs border border-vibrantYellow/20 animate-pulse">
                            SCANNING FOR REQUESTS...
                         </div>
                      </div>
                   </div>
                )}
              </div>

              {/* Bottom Control */}
              <div className="p-8 bg-midnight border-t border-white/5">
                <button
                  onClick={() => {
                    setIsOnline(!isOnline);
                    if (!isOnline) simulatePing();
                  }}
                  className={`w-full py-5 rounded-3xl font-black text-xl transition flex items-center justify-center gap-4 ${
                    isOnline ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-vibrantYellow text-midnight shadow-lg shadow-vibrantYellow/20'
                  }`}
                >
                  <Power size={24} />
                  {isOnline ? 'GO OFFLINE' : 'GO ONLINE'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'earnings' && (
             <motion.div
               key="earnings" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
               className="flex-1 p-6 overflow-y-auto"
             >
                <div className="bg-white/5 rounded-3xl p-8 mb-6 border border-white/10">
                   <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Today's Earnings</div>
                   <div className="text-5xl font-black text-vibrantYellow mb-6">₦42,500</div>
                   <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2 text-green-500">
                         <CheckCircle size={16} />
                         <span>8 Trips Completed</span>
                      </div>
                      <button className="text-vibrantYellow font-bold flex items-center gap-1">Details <ChevronRight size={16} /></button>
                   </div>
                </div>

                <div className="h-48 mb-8">
                   <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={earningsData}>
                        <defs>
                          <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FFCC00" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#FFCC00" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="amount" stroke="#FFCC00" fillOpacity={1} fill="url(#colorAmt)" strokeWidth={3} />
                      </AreaChart>
                   </ResponsiveContainer>
                </div>

                <h3 className="font-bold mb-4">Recent History</h3>
                <div className="space-y-4">
                   {[1,2,3].map(i => (
                      <div key={i} className="bg-white/5 p-5 rounded-2xl flex justify-between items-center">
                         <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 bg-midnight rounded-full flex items-center justify-center text-vibrantYellow">
                               <Truck size={20} />
                            </div>
                            <div>
                               <div className="font-bold text-sm">Standard Tow</div>
                               <div className="text-[10px] text-gray-500 uppercase">Oct 12 • 4:30 PM</div>
                            </div>
                         </div>
                         <div className="text-right">
                            <div className="font-bold text-vibrantYellow">+₦12,500</div>
                         </div>
                      </div>
                   ))}
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-midnight border-t border-white/5 px-8 pb-8 pt-4 flex justify-between items-center z-30 shrink-0">
        {[
          { id: 'status', icon: LayoutDashboard, label: 'Hub' },
          { id: 'earnings', icon: DollarSign, label: 'Wallet' },
          { id: 'profile', icon: User, label: 'Profile' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setStep(item.id)}
            className={`flex flex-col items-center gap-1 transition ${step === item.id ? 'text-vibrantYellow' : 'text-gray-500'}`}
          >
            <item.icon size={24} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Job Ping Modal */}
      <AnimatePresence>
        {jobPing && (
           <motion.div
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            className="absolute inset-0 z-50 bg-midnight/95 p-6 flex flex-col"
           >
              <div className="flex-1 flex flex-col justify-center items-center text-center">
                 <div className="relative mb-8">
                    <div className="w-32 h-32 border-8 border-vibrantYellow rounded-full border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-4xl font-black">15s</div>
                 </div>
                 <div className="text-xs text-vibrantYellow font-bold uppercase tracking-widest mb-2">New Towing Request</div>
                 <h2 className="text-4xl font-black mb-12">₦12,500</h2>

                 <div className="w-full space-y-6 text-left mb-12">
                    <div className="flex gap-4">
                       <div className="flex flex-col items-center gap-1">
                          <div className="w-3 h-3 bg-vibrantYellow rounded-full"></div>
                          <div className="w-0.5 flex-1 bg-white/10"></div>
                          <MapPin size={16} className="text-red-500" />
                       </div>
                       <div className="flex-1">
                          <div className="text-[10px] text-gray-500 font-bold uppercase">Pickup</div>
                          <div className="font-bold">12 Lekki Phase 1, Lagos</div>
                          <div className="text-xs text-gray-400">2.4 km away (8 min)</div>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-3 h-3 border-2 border-white/50 rounded-full ml-1"></div>
                       <div className="flex-1">
                          <div className="text-[10px] text-gray-500 font-bold uppercase">Drop-off</div>
                          <div className="font-bold">Ikeja Auto Plaza</div>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="flex gap-4 pb-8">
                 <button onClick={() => setJobPing(false)} className="flex-1 py-5 bg-white/5 rounded-2xl font-bold text-gray-400">DECLINE</button>
                 <button onClick={() => { setJobPing(false); setCurrentTrip('pickup'); setStep('status'); }} className="flex-1 py-5 bg-vibrantYellow rounded-2xl font-bold text-midnight shadow-xl shadow-vibrantYellow/20">ACCEPT</button>
              </div>
           </motion.div>
        )}
      </AnimatePresence>

      {/* Active Trip Navigation Simulation */}
      <AnimatePresence>
         {currentTrip && (
            <motion.div
               initial={{ y: '100%' }} animate={{ y: 0 }}
               className="absolute inset-0 bg-midnight z-40 flex flex-col"
            >
               <div className="flex-1 bg-[#051424] relative">
                   {/* Mock Navigation UI */}
                   <div className="absolute top-10 left-6 right-6 bg-vibrantYellow text-midnight p-6 rounded-3xl flex items-center gap-6 shadow-2xl">
                      <div className="bg-midnight/10 p-3 rounded-2xl">
                         <Navigation size={32} />
                      </div>
                      <div>
                         <div className="text-4xl font-black">200m</div>
                         <div className="font-bold">Turn right onto Admiralty Way</div>
                      </div>
                   </div>
               </div>
               <div className="p-8 bg-midnight border-t border-white/5">
                  <div className="flex items-center justify-between mb-8">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                           <User className="text-vibrantYellow" />
                        </div>
                        <div>
                           <div className="font-bold text-lg">Chidi Okoro</div>
                           <div className="text-xs text-gray-500">Pickup Location</div>
                        </div>
                     </div>
                     <button className="w-12 h-12 bg-vibrantYellow rounded-2xl flex items-center justify-center text-midnight">
                        <Power size={20} />
                     </button>
                  </div>
                  <button
                    onClick={() => setCurrentTrip(null)}
                    className="w-full py-5 bg-green-500 text-midnight rounded-3xl font-black text-xl shadow-lg shadow-green-500/20"
                  >
                    {currentTrip === 'pickup' ? 'ARRIVED AT PICKUP' : 'COMPLETE DELIVERY'}
                  </button>
               </div>
            </motion.div>
         )}
      </AnimatePresence>

    </div>
  );
}

export default App;

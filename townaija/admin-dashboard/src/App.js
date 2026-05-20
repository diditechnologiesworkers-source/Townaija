import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Truck,
  FileCheck,
  Settings,
  Search,
  Bell,
  TrendingUp,
  ArrowUpRight,
  MapPin,
  Clock,
  MoreVertical
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Jan', revenue: 1200 },
  { name: 'Feb', revenue: 1800 },
  { name: 'Mar', revenue: 1600 },
  { name: 'Apr', revenue: 2200 },
  { name: 'May', revenue: 2800 },
  { name: 'Jun', revenue: 2500 },
  { name: 'Jul', revenue: 3100 },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-midnight text-white flex flex-col">
        <div className="p-6">
          <div className="text-vibrantYellow font-bold text-2xl">TowNaija</div>
          <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">Admin Console</div>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'trips', icon: Truck, label: 'Live Operations' },
            { id: 'drivers', icon: FileCheck, label: 'Driver KYC' },
            { id: 'customers', icon: Users, label: 'Customers' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                activeTab === item.id
                  ? 'bg-vibrantYellow text-midnight font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-vibrantYellow/20 flex items-center justify-center text-vibrantYellow font-bold">JD</div>
          <div>
            <div className="text-sm font-bold">John Doe</div>
            <div className="text-xs text-gray-400">Super Admin</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search transactions, drivers..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-vibrantYellow/20 transition outline-none"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              SYSTEM LIVE
            </div>
            <button className="text-gray-400 hover:text-midnight transition relative">
              <Bell size={20} />
              <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-2xl font-bold text-midnight">Operations Overview</h1>
                <p className="text-gray-500 text-sm">Real-time metrics for TowNaija fleet</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold hover:bg-gray-50 transition">Export PDF</button>
                <button className="px-4 py-2 bg-midnight text-white rounded-lg text-sm font-bold hover:opacity-90 transition">New Broadcast</button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Today\'s Revenue', value: '₦425,000', change: '+12.5%', color: 'vibrantYellow' },
                { label: 'Active Trips', value: '42', change: '+8.2%', color: 'blue-500' },
                { label: 'Available Drivers', value: '158', change: '-2.4%', color: 'green-500' },
                { label: 'Pending KYC', value: '12', change: 'Alert', color: 'red-500' },
              ].map((kpi, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-${kpi.color}/10 flex items-center justify-center text-${kpi.color}`}>
                       <TrendingUp size={20} />
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${kpi.change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {kpi.change}
                    </span>
                  </div>
                  <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">{kpi.label}</div>
                  <div className="text-2xl font-black text-midnight mt-1">{kpi.value}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-12 gap-6 mb-8">
              <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-midnight">Revenue Trends</h3>
                  <select className="bg-gray-50 border-none text-xs font-bold rounded-lg px-3 py-2 outline-none">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      />
                      <Line type="monotone" dataKey="revenue" stroke="#FFCC00" strokeWidth={4} dot={{ r: 4, fill: '#FFCC00', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                 <h3 className="font-bold text-midnight mb-6">Recent Activity</h3>
                 <div className="space-y-6">
                    {[1, 2, 3, 4].map((item) => (
                      <div key={item} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                          <Truck size={18} className="text-gray-500" />
                        </div>
                        <div className="flex-1 border-b border-gray-100 pb-4">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-bold text-midnight">Trip #84021 Accepted</span>
                            <span className="text-[10px] text-gray-400 font-bold">2m ago</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Driver Emeka is en route to pickup at Lekki Phase 1.</p>
                        </div>
                      </div>
                    ))}
                 </div>
                 <button className="w-full mt-4 py-2 text-sm font-bold text-midnight hover:bg-gray-50 rounded-lg transition">View All Activity</button>
              </div>
            </div>

            {/* Drivers Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
               <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-midnight">Driver Management</h3>
                  <button className="text-sm text-midnight font-bold hover:underline">View Directory</button>
               </div>
               <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Driver</th>
                      <th className="px-6 py-4">Vehicle</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Rating</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-gray-100">
                    {[
                      { name: 'Emeka Obi', email: 'emeka@townaija.com', type: 'Flatbed', status: 'Online', rating: '4.9' },
                      { name: 'Sani Yusuf', email: 'sani@townaija.com', type: 'Standard', status: 'On Trip', rating: '4.8' },
                      { name: 'Ade Wale', email: 'ade@townaija.com', type: 'Fuel Delivery', status: 'Offline', rating: '4.7' },
                    ].map((driver, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                            <div>
                              <div className="font-bold text-midnight">{driver.name}</div>
                              <div className="text-xs text-gray-400">{driver.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{driver.type}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${driver.status === 'Online' ? 'bg-green-500' : driver.status === 'On Trip' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                             <span className="text-xs font-medium">{driver.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-midnight">★ {driver.rating}</td>
                        <td className="px-6 py-4 text-gray-400"><MoreVertical size={18} /></td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

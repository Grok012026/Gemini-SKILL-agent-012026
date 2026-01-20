
import React from 'react';
import { AppState, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Cpu, Zap, Database } from 'lucide-react';

interface DashboardProps {
  state: AppState;
}

const Dashboard: React.FC<DashboardProps> = ({ state }) => {
  const t = TRANSLATIONS[state.language];

  // Mock data for performance visualization
  const data = [
    { name: '10:00', tokens: 400, latency: 1.2 },
    { name: '10:05', tokens: 1200, latency: 2.1 },
    { name: '10:10', tokens: 800, latency: 1.5 },
    { name: '10:15', tokens: 2400, latency: 3.4 },
    { name: '10:20', tokens: 1600, latency: 1.8 },
    { name: '10:25', tokens: 3200, latency: 4.2 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border bg-white/10 backdrop-blur-md flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-lg text-blue-500"><Cpu size={24} /></div>
          <div>
            <div className="text-sm opacity-70">{t.agentsActive}</div>
            <div className="text-2xl font-bold">{state.agents.length}</div>
          </div>
        </div>
        <div className="p-4 rounded-xl border bg-white/10 backdrop-blur-md flex items-center gap-4">
          <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-500"><Zap size={24} /></div>
          <div>
            <div className="text-sm opacity-70">{t.usage} (Tokens)</div>
            <div className="text-2xl font-bold">{state.tokenUsage.toLocaleString()}</div>
          </div>
        </div>
        <div className="p-4 rounded-xl border bg-white/10 backdrop-blur-md flex items-center gap-4">
          <div className="p-3 bg-green-500/20 rounded-lg text-green-500"><Activity size={24} /></div>
          <div>
            <div className="text-sm opacity-70">Uptime</div>
            <div className="text-2xl font-bold">99.9%</div>
          </div>
        </div>
        <div className="p-4 rounded-xl border bg-white/10 backdrop-blur-md flex items-center gap-4">
          <div className="p-3 bg-purple-500/20 rounded-lg text-purple-500"><Database size={24} /></div>
          <div>
            <div className="text-sm opacity-70">Storage</div>
            <div className="text-2xl font-bold">1.2 GB</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border bg-white/5 backdrop-blur-sm">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Activity size={20} /> Token Consumption Over Time
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="tokens" stroke="#3b82f6" fill="#3b82f644" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-xl border bg-white/5 backdrop-blur-sm">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Zap size={20} /> Latency (Seconds)
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="latency" stroke="#fbbf24" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

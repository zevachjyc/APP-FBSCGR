import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, AlertTriangle, FileCheck, Wallet } from 'lucide-react';

const MISIONAL_DATA = [
  { name: 'Vivienda', value: 450, trend: '+12%' },
  { name: 'Vehículo', value: 300, trend: '-5%' },
  { name: 'Bienestar', value: 800, trend: '+20%' },
  { name: 'Calamidad', value: 120, trend: '+2%' },
];

const COLORS = ['#0f172a', '#334155', '#64748b', '#94a3b8'];

const PROGRESS_DATA = [
  { month: 'Ene', digital: 10, manual: 90 },
  { month: 'Feb', digital: 25, manual: 75 },
  { month: 'Mar', digital: 45, manual: 55 },
  { month: 'Abr', digital: 70, manual: 30 },
  { month: 'May', digital: 85, manual: 15 },
  { month: 'Jun', digital: 94, manual: 6 },
];

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
    <div className={cn("p-4 rounded-xl", color)}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  </div>
);

import { cn } from '../lib/utils';

export default function BIDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
      id="bi-dashboard-container"
    >
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Analítica Misional FBS</h2>
          <p className="text-slate-500">Monitoreo en tiempo real de servicios y metas financieras.</p>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase">
            Sistema Activo
          </div>
          <div className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full uppercase">
            IA Verificada
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Créditos Procesados" 
          value="1,670" 
          sub="+14% vs mes anterior" 
          icon={Wallet} 
          color="bg-slate-100 text-slate-900" 
        />
        <StatCard 
          title="Cero Papel" 
          value="89.4%" 
          sub="Expedientes digitalizados" 
          icon={FileCheck} 
          color="bg-green-100 text-green-700" 
        />
        <StatCard 
          title="Consultas IA" 
          value="4,231" 
          sub="Tasa resolución 92%" 
          icon={TrendingUp} 
          color="bg-blue-100 text-blue-700" 
        />
        <StatCard 
          title="Alertas Globales" 
          value="0" 
          sub="Sin desviaciones críticas" 
          icon={AlertTriangle} 
          color="bg-slate-100 text-slate-400" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900">Distribución de Servicios Misionales</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MISIONAL_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                />
                <Bar dataKey="value" fill="#0f172a" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900">Evolución Estrategia Cero Papel (%)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PROGRESS_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                />
                <Line type="monotone" dataKey="digital" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="manual" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

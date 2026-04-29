import { motion } from 'motion/react';
import { PROJECT_DOC } from '../constants';
import { UserCircle, Briefcase, Info } from 'lucide-react';

export default function StakeholdersView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
      id="stakeholders-view"
    >
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Stakeholders & Gobernanza</h2>
        <p className="text-slate-500">Actores clave y responsabilidades en la ejecución del proyecto.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECT_DOC.stakeholders.map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-start"
          >
            <div className="p-3 bg-slate-100 rounded-xl text-slate-600">
              <UserCircle size={28} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900">{s.name}</h3>
                <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-500 rounded uppercase tracking-wider">
                  {s.role}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>Responsabilidad:</strong> {s.responsibility}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-100 p-8 rounded-[2.5rem] space-y-6">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
                <Briefcase size={24} />
            </div>
            <h3 className="text-xl font-bold text-amber-900">Análisis de Viabilidad</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
                <h4 className="text-xs font-bold text-amber-800 uppercase">Técnica</h4>
                <p className="text-sm text-amber-900/80">{PROJECT_DOC.feasibility.technical}</p>
            </div>
            <div className="space-y-2">
                <h4 className="text-xs font-bold text-amber-800 uppercase">Operativa</h4>
                <p className="text-sm text-amber-900/80">{PROJECT_DOC.feasibility.operational}</p>
            </div>
            <div className="space-y-2">
                <h4 className="text-xs font-bold text-amber-800 uppercase">Económica</h4>
                <p className="text-sm text-amber-900/80">{PROJECT_DOC.feasibility.economic}</p>
            </div>
        </div>
      </div>
    </motion.div>
  );
}

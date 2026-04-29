import { motion } from 'motion/react';
import { PROJECT_DOC } from '../constants';
import { ShieldCheck, AlertCircle, Eye, Scale } from 'lucide-react';

export default function GovernanceView() {
  const gov = PROJECT_DOC.aiGovernance;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
      id="governance-view"
    >
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Gobernanza de IA</h2>
        <p className="text-slate-500">Lineamientos éticos y uso responsable de modelos generativos.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                <AlertCircle size={24} />
             </div>
             <h3 className="text-xl font-bold">Riesgos Éticos</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {gov.ethicalRisks}
          </p>
          <div className="p-4 bg-slate-50 rounded-xl">
             <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Protocolo de Mitigación</h4>
             <p className="text-sm text-slate-700">Validación humana en segunda instancia para procesos de alta sensibilidad financiera.</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <ShieldCheck size={24} />
             </div>
             <h3 className="text-xl font-bold">Uso Responsable de Datos</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {gov.responsibleUse}
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full">GDPR Compliance</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full">Ley 1581 de 2012</span>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-slate-100 text-slate-900 rounded-2xl">
                <Eye size={24} />
             </div>
             <h3 className="text-xl font-bold">Transparencia del Modelo</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {gov.transparency}
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                <Scale size={24} />
             </div>
             <h3 className="text-xl font-bold">Posibles Sesgos</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {gov.biasPrevention}
          </p>
        </div>
      </div>

      <div className="p-12 bg-slate-900 border-8 border-slate-800 rounded-[3rem] text-center space-y-8">
        <h3 className="text-4xl font-bold text-white tracking-tight">Comité de Ética IA - FBS</h3>
        <p className="text-slate-400 max-w-2xl mx-auto">
          El proyecto contempla la creación de un comité interdisciplinario que supervisará semanalmente los logs de inferencia y ajustará los prompts del sistema para garantizar neutralidad y justicia.
        </p>
        <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform">
          Ver Estatutos de Gobernanza
        </button>
      </div>
    </motion.div>
  );
}

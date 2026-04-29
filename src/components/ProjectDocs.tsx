import { motion } from 'motion/react';
import { PROJECT_DOC } from '../constants';
import { CheckCircle2, Target, Eye, Shield, BarChart3, Clock, TreePine, Users } from 'lucide-react';

export default function ProjectDocs() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-8 space-y-12"
      id="project-docs-view"
    >
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
          <Shield size={14} className="text-slate-500" />
          Documento Institucional para Aprobación
        </div>
        <h1 className="text-4xl font-bold text-slate-900 leading-tight">{PROJECT_DOC.title}</h1>
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
          {PROJECT_DOC.summary}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4"
        >
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
            <BarChart3 size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">1. Definición del Problema</h2>
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p><strong>Contexto:</strong> {PROJECT_DOC.problemDefinition.context}</p>
            <p><strong>Necesidad:</strong> {PROJECT_DOC.problemDefinition.specificNeed}</p>
            <p className="p-3 bg-blue-50 text-blue-800 rounded-lg border border-blue-100">
              <strong>Impacto Esperado:</strong> {PROJECT_DOC.problemDefinition.impactExpected}
            </p>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4"
        >
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
            <Target size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">2. Objetivos del Proyecto</h2>
          <p className="text-sm text-slate-600 italic">"{PROJECT_DOC.objectives.general}"</p>
          <ul className="space-y-2">
            {PROJECT_DOC.objectives.specifics.map((obj, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-600">
                <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                {obj}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Eye className="text-slate-400" /> Alcance del Proyecto
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Qué Incluye
            </h3>
            <ul className="space-y-3">
              {PROJECT_DOC.scope.included.map((item, i) => (
                <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                   <div className="w-1 h-1 bg-slate-300 rounded-full mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400"></span>
              Qué NO Incluye
            </h3>
            <ul className="space-y-3">
              {PROJECT_DOC.scope.notIncluded.map((item, i) => (
                <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                  <div className="w-1 h-1 bg-slate-300 rounded-full mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white p-10 rounded-[2.5rem] space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <TreePine size={48} className="text-green-400" />
          <h2 className="text-3xl font-bold">Plan de Trabajo & KPIs</h2>
          <p className="text-slate-400 max-w-xl">Ruta de ejecución estratégica alineada con la eficiencia y sostenibilidad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-slate-400 uppercase text-xs font-bold tracking-widest">Fases Críticas</h3>
            <div className="space-y-4">
              {PROJECT_DOC.workPlan.map((phase, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-slate-500 font-mono text-xs pt-1">0{i+1}</div>
                  <div>
                    <h4 className="font-bold text-white">{phase.phase}</h4>
                    <p className="text-slate-400 text-xs">{phase.deliverables.join(", ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-slate-400 uppercase text-xs font-bold tracking-widest">Indicadores de Éxito</h3>
            <div className="grid grid-cols-1 gap-3">
              {PROJECT_DOC.kpis.map((kpi, i) => (
                <div key={i} className="bg-slate-800/50 p-4 rounded-xl flex justify-between items-center">
                  <span className="text-sm">{kpi.name}</span>
                  <span className="text-green-400 font-bold font-mono">{kpi.target}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border border-slate-100 rounded-2xl flex flex-col items-center text-center gap-4">
          <Clock className="text-slate-400" size={32} />
          <h3 className="font-bold">Viabilidad</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Evaluación técnica, operativa y económica con resultados positivos para la implementación inmediata.
          </p>
        </div>
        <div className="p-6 border border-slate-100 rounded-2xl flex flex-col items-center text-center gap-4">
          <Shield className="text-slate-400" size={32} />
          <h3 className="font-bold">Gobernanza IA</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Protocolos éticos de transparencia y mitigación de sesgos integrados en el núcleo del procesamiento.
          </p>
        </div>
        <div className="p-6 border border-slate-100 rounded-2xl flex flex-col items-center text-center gap-4">
          <Users className="text-slate-400" size={32} />
          <h3 className="font-bold">Recomendación</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Se recomienda proceder con la Fase 1 para consolidar el mapa de procesos digitalizados.
          </p>
        </div>
      </section>
    </motion.div>
  );
}

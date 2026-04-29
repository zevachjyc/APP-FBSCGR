import { motion } from 'motion/react';
import { FileText, Search, Plus, Filter, MoreVertical, Download, ExternalLink, Leaf } from 'lucide-react';

const DOCUMENTS = [
  { id: '1', name: 'Solicitud_Credito_Vivienda-1240.pdf', type: 'Crédito', user: 'Carlos Ruiz', status: 'Verificado', date: '2026-04-28' },
  { id: '2', name: 'Certificado_Laboral-Contraloria.pdf', type: 'Soporte', user: 'Ana Marina', status: 'Pendiente', date: '2026-04-27' },
  { id: '3', name: 'Plan_Bienestar_2026-Nacional.pdf', type: 'Institucional', user: 'Directiva FBS', status: 'Firmado', date: '2026-04-20' },
  { id: '4', name: 'Estudio_Credito_Vehiculo-882.pdf', type: 'Crédito', user: 'Jorge Pena', status: 'Verificado', date: '2026-04-25' },
  { id: '5', name: 'Factura_Medica_Interna-Calamidad.pdf', type: 'Salud', user: 'Lucia Diaz', status: 'Revisión IA', date: '2026-04-28' },
];

export default function ZeroPaperDrive() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8"
      id="zero-paper-drive"
    >
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            Gestión Cero Papel <Leaf className="text-green-600" size={24} />
          </h2>
          <p className="text-slate-500">Expediente digital único y digitalización de procesos misionales.</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold hover:shadow-lg transition-all">
          <Plus size={20} /> Nuevo Trámite Digital
        </button>
      </header>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            placeholder="Buscar por funcionario, id o tipo de documento..."
            className="w-full bg-white border border-slate-200 rounded-xl px-12 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900/5"
          />
        </div>
        <button className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 border-bottom border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Documento</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Proceso</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Funcionario</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Estado IA</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Fecha</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {DOCUMENTS.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                      <FileText size={18} />
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{doc.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                    {doc.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                  {doc.user}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      doc.status === 'Verificado' || doc.status === 'Firmado' ? 'bg-green-500' : 
                      doc.status === 'Revisión IA' ? 'bg-blue-500 animate-pulse' : 'bg-amber-500'
                    }`} />
                    <span className="text-xs font-bold text-slate-700">{doc.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-slate-400 font-mono">
                  {doc.date}
                </td>
                <td className="px-6 py-4">
                   <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                        <Download size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                        <ExternalLink size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                        <MoreVertical size={16} />
                      </button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-900 text-white p-8 rounded-[2.5rem] flex items-center justify-between">
        <div className="space-y-2">
            <h3 className="text-xl font-bold">Respaldo Ecológico SIA</h3>
            <p className="text-blue-200 text-sm max-w-lg">
                La digitalización de estos 1,240 documentos este mes ha salvado aproximadamente 2 árboles y ahorrado 10,000 litros de agua en procesos de producción de papel.
            </p>
        </div>
        <div className="text-right">
            <div className="text-4xl font-bold font-mono">1.2M</div>
            <div className="text-[10px] uppercase font-bold text-blue-300">Páginas digitalizadas YTD</div>
        </div>
      </div>
    </motion.div>
  );
}

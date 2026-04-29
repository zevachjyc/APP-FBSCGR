/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProjectDocs from './components/ProjectDocs';
import BIDashboard from './components/BIDashboard';
import AssistantIA from './components/AssistantIA';
import ZeroPaperDrive from './components/ZeroPaperDrive';
import StakeholdersView from './components/StakeholdersView';
import GovernanceView from './components/GovernanceView';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('docs');

  const renderContent = () => {
    switch (activeTab) {
      case 'docs': return <ProjectDocs />;
      case 'dashboard': return <BIDashboard />;
      case 'ai': return <AssistantIA />;
      case 'zeropaper': return <ZeroPaperDrive />;
      case 'stakeholders': return <StakeholdersView />;
      case 'governance': return <GovernanceView />;
      default: return <ProjectDocs />;
    }
  };

  return (
    <div id="app-root" className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main id="main-content" className="flex-1 overflow-y-auto bg-slate-50">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">
              IA
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">SIA - FBS</h2>
              <p className="text-[10px] text-slate-500 font-medium">Contraloría General de la República</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Estado de Conexión</p>
              <p className="text-xs font-bold text-green-600">Servidor Digital Activo</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
               ?
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}


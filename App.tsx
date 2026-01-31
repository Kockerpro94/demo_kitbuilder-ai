
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardView from './views/DashboardView';
import ComparisonView from './views/ComparisonView';
import ExportView from './views/ExportView';
import RefineView from './views/RefineView';
import LoginView from './views/LoginView';
import SignupView from './views/SignupView';
import PricingView from './views/PricingView';
import SystemMonitorView from './views/SystemMonitorView';
import SettingsView from './views/SettingsView';
import OrchestrationView from './views/OrchestrationView';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  if (!isAuthenticated) {
    return (
      <HashRouter>
        <Routes>
          <Route path="/login" element={<LoginView onLogin={() => setIsAuthenticated(true)} />} />
          <Route path="/signup" element={<SignupView />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </HashRouter>
    );
  }

  return (
    <HashRouter>
      <div className="flex h-screen w-full overflow-hidden bg-background-dark text-white font-display">
        {/* Navigation Sidebar */}
        <Sidebar onLogout={() => setIsAuthenticated(false)} />

        {/* Main Content Scroll Area */}
        <main className="flex-1 flex flex-col relative overflow-hidden">
          {/* Ambient Background Blur */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none z-0"></div>
          
          <div className="relative flex-1 overflow-y-auto scroll-smooth z-10">
            <Routes>
              <Route path="/" element={<DashboardView />} />
              <Route path="/comparison" element={<ComparisonView />} />
              <Route path="/export" element={<ExportView />} />
              <Route path="/refine" element={<RefineView />} />
              <Route path="/pricing" element={<PricingView />} />
              <Route path="/monitor" element={<SystemMonitorView />} />
              <Route path="/settings" element={<SettingsView />} />
              <Route path="/orchestration" element={<OrchestrationView />} />
              <Route path="/login" element={<Navigate to="/" />} />
              <Route path="/signup" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;

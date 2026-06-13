import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastProvider } from './components/Toast';
import { AppProvider, useApp } from './context/AppContext';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import Mission from './pages/Mission';
import DonorPortal from './pages/DonorPortal';
import ShelterPortal from './pages/ShelterPortal';
import MapPage from './pages/MapPage';
import ImpactDashboard from './pages/ImpactDashboard';

function Shell() {
  const { user } = useApp();

  if (!user) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-[#f4f8f5] text-stone-900">
      <Navbar />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/donor" element={<DonorPortal />} />
          <Route path="/shelter" element={<ShelterPortal />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
      </ErrorBoundary>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ToastProvider>
          <Shell />
        </ToastProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

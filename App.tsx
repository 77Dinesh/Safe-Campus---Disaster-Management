/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { HomeV2 } from './pages/HomeV2';
import { HomeV3 } from './pages/HomeV3';
import { LiveMap } from './pages/LiveMap';
import { Alerts } from './pages/Alerts';
import { IntelligenceDashboard } from './pages/IntelligenceDashboard';
import { InstitutionDashboard } from './pages/InstitutionDashboard';
import { GovernmentDashboard } from './pages/GovernmentDashboard';
import { EducationPortal } from './pages/EducationPortal';
import { ChatSystem } from './pages/ChatSystem';
import { EmergencyContact } from './pages/EmergencyContact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home-v2" element={<HomeV2 />} />
          <Route path="home-v3" element={<HomeV3 />} />
          <Route path="map" element={<LiveMap />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="intelligence" element={<IntelligenceDashboard />} />
          <Route path="institution" element={<InstitutionDashboard />} />
          <Route path="government" element={<GovernmentDashboard />} />
          <Route path="education" element={<EducationPortal />} />
          <Route path="chat" element={<ChatSystem />} />
          <Route path="emergency" element={<EmergencyContact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

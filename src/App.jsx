import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RouteSeo } from './hooks/usePageSeo.js';
import { JellyProvider } from './context/JellyContext.jsx';
import { JellyToastProvider } from './components/jelly/JellyToast.jsx';
import { JellyGooFilter } from './components/JellyGooFilter.jsx';
import { JellyBackground } from './components/JellyBackground.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { DocsLayout } from './components/layout/DocsLayout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { IntroductionPage } from './pages/IntroductionPage.jsx';
import { InstallationPage } from './pages/InstallationPage.jsx';
import { MaterialPhysicsPage } from './pages/MaterialPhysicsPage.jsx';
import { EffectsLabPage } from './pages/EffectsLabPage.jsx';
import { FlavorCustomizerPage } from './pages/FlavorCustomizerPage.jsx';
import { ComponentsIndexPage } from './pages/ComponentsIndexPage.jsx';
import { ComponentDocPage } from './pages/ComponentDocPage.jsx';

export function App() {
  return (
    <JellyProvider>
      <JellyToastProvider>
        <BrowserRouter>
          <RouteSeo />
          <JellyGooFilter />
          <JellyBackground />
          <div className="relative z-10 min-h-screen">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/docs" element={<DocsLayout><IntroductionPage /></DocsLayout>} />
              <Route path="/docs/installation" element={<DocsLayout><InstallationPage /></DocsLayout>} />
              <Route path="/docs/material-physics" element={<DocsLayout><MaterialPhysicsPage /></DocsLayout>} />
              <Route path="/docs/effects" element={<DocsLayout><EffectsLabPage /></DocsLayout>} />
              <Route path="/docs/flavors" element={<DocsLayout><FlavorCustomizerPage /></DocsLayout>} />
              <Route path="/docs/components" element={<DocsLayout><ComponentsIndexPage /></DocsLayout>} />
              <Route path="/docs/components/:slug" element={<DocsLayout><ComponentDocPage /></DocsLayout>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </JellyToastProvider>
    </JellyProvider>
  );
}

export default App;

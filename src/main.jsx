import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import SalesTracker from './pages/SalesTracker.jsx'
import PlatformLayout from './components/PlatformLayout.jsx'
import PlatformSection from './pages/PlatformSection.jsx'
import ConnectPage from './pages/ConnectPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />

        <Route path="/platform" element={<PlatformLayout />}>
          <Route index element={<Navigate to="tools" replace />} />
          <Route path="tools" element={<PlatformSection section="tools" />} />
          <Route path="connect" element={<ConnectPage />} />
          <Route path="events" element={<PlatformSection section="events" />} />
          <Route path="learning" element={<PlatformSection section="learning" />} />
          <Route path="account" element={<PlatformSection section="account" />} />
          <Route path="admin" element={<PlatformSection section="admin" />} />
        </Route>

        <Route
          path="/sales-tracker"
          element={
            <SalesTracker
              toolTitle="Sales Tracker"
              onBack={() => window.location.href = '/platform/tools'}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)


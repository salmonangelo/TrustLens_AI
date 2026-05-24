import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import { ScanProvider } from './state/ScanContext'
import {
  LandingPage,
  LiveScanPage,
  ResultsPage,
  ManifestPage,
  VerifyPage,
  ArchitecturePage,
} from './pages'

export default function App() {
  return (
    <BrowserRouter>
      <ScanProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/scan" element={<LiveScanPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/manifest" element={<ManifestPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
          </Routes>
        </AppLayout>
      </ScanProvider>
    </BrowserRouter>
  )
}

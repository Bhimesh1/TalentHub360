import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RecruiterLayout from './components/layout/RecruiterLayout';
import AdminLayout from './components/layout/AdminLayout';
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import Marketplace from './pages/recruiter/Marketplace';
import CandidateProfile from './pages/recruiter/CandidateProfile';
import RecruitersList from './pages/admin/RecruitersList';
import Verifications from './pages/admin/Verifications';
import Jobs from './pages/recruiter/Jobs';
import Interviews from './pages/recruiter/Interviews';
import Candidates from './pages/Candidates';
import ComingSoon from './pages/ComingSoon';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to recruiter view */}
        <Route path="/" element={<Navigate to="/recruiter" replace />} />

        {/* Recruiter Routes */}
        <Route path="/recruiter" element={<RecruiterLayout />}>
          <Route index element={<RecruiterDashboard />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="candidate/:id" element={<CandidateProfile />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="interviews" element={<Interviews />} />
          <Route path="billing" element={<ComingSoon title="Billing & Invoices" />} />
          <Route path="settings" element={<ComingSoon title="Settings" />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="verifications" element={<Verifications />} />
          <Route path="recruiters" element={<RecruitersList />} />
          <Route path="candidates" element={<Candidates />} /> {/* Reusing candidates for demo */}
          <Route path="audit" element={<ComingSoon title="Audit Logs" />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;

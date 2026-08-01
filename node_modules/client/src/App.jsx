import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { 
  ResearchUpload, 
  Publications, 
  Conferences, 
  Books, 
  Patents, 
  ConsultancyProjects, 
  FundedProjects, 
  ResearchScholars, 
  ResearchSupervisors, 
  ResearchAwards 
} from './pages/ModulePlaceholders.jsx';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Global Toast notifications overlay */}
        <Toaster position="top-right" reverseOrder={false} />
        
        <Routes>
          {/* Public Authentication Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Secured Portal Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<ResearchUpload />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/conferences" element={<Conferences />} />
            <Route path="/books" element={<Books />} />
            <Route path="/patents" element={<Patents />} />
            <Route path="/consultancy" element={<ConsultancyProjects />} />
            <Route path="/funded-projects" element={<FundedProjects />} />
            <Route path="/scholars" element={<ResearchScholars />} />
            <Route path="/supervisors" element={<ResearchSupervisors />} />
            <Route path="/awards" element={<ResearchAwards />} />
          </Route>
          
          {/* Fallback Redirection to Home/Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

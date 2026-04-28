import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Login from './components/Pages/login.jsx';
import HomePage from './components/Pages/homepage.jsx';
import SignUp from './components/Pages/signup.jsx';
import './App.css';

const API_BASE = 'http://localhost:5001/api';

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

function App() {
  const [currentOrg, setCurrentOrg] = useState(() => {
    const saved = localStorage.getItem('sd_org');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (currentOrg) {
      localStorage.setItem('sd_org', JSON.stringify(currentOrg));
      return;
    }

    localStorage.removeItem('sd_org');
  }, [currentOrg]);

  const isAuthenticated = useMemo(() => Boolean(currentOrg?.organizationId), [currentOrg]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>SuperDog Carbon Tracker</h1>
        <nav>
          <Link to="/">Home</Link>
          {!isAuthenticated && <Link to="/signup">Sign Up</Link>}
          {!isAuthenticated && <Link to="/signin">Sign In</Link>}
          {isAuthenticated && (
            <button type="button" onClick={() => setCurrentOrg(null)}>
              Sign Out
            </button>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={(
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <HomePage currentOrg={currentOrg} apiBase={API_BASE} />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/signin"
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <Login onSignIn={setCurrentOrg} apiBase={API_BASE} />
            }
          />
          <Route
            path="/signup"
            element={isAuthenticated ? <Navigate to="/" replace /> : <SignUp apiBase={API_BASE} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
